import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export interface ExtractedProfile {
  full_name: string;
  location: string | null;
  bio: string;
  skills: string[];
  experience_years: number | null;
}

const EV_SKILLS = [
  'Battery Pack Design', 'Cell Chemistry', 'BMS', 'Thermal Management', 'Electrification',
  'CAN bus', 'LIN bus', 'Autosar', 'MATLAB', 'Simulink', 'dSPACE',
  'DC Fast Charging', 'EVSE', 'SAE J1772', 'CHAdeMO', 'CCS', 'ISO 15118',
  'Motor Control', 'Inverter Design', 'SiC', 'GaN', 'Power Electronics',
  'ADAS', 'Sensor Fusion', 'LiDAR', 'Computer Vision', 'ROS',
  'Manufacturing Engineering', 'NPI', 'PFMEA', 'APQP', 'IATF 16949',
  'Vehicle Integration', 'Homologation', 'Type Approval',
  'CATL', 'Panasonic', 'LG Energy', 'Rivian', 'Tesla', 'GM Ultium',
  'NHTSA', 'FMVSS', 'UN ECE', 'CARB', 'Project Management', 'Supply Chain',
  'Procurement', 'Testing', 'Commissioning', 'Field Service', 'O&M',
];

export async function extractResumeProfile(
  resumeText: string,
  fallbackName: string,
  fallbackEmail: string,
  fallbackLocation: string,
): Promise<ExtractedProfile> {
  const prompt = `You are an expert Electric Vehicle (EV) industry recruiter. 
Extract structured profile data from the following resume text.

Resume text:
---
${resumeText.slice(0, 8000)}
---

Known EV-relevant skills to look for: ${EV_SKILLS.slice(0, 30).join(', ')}

Return ONLY valid JSON with these exact fields:
{
  "full_name": "extracted full name or use fallback",
  "location": "city, state if found, else null",
  "bio": "2-3 sentence professional summary focused on EV industry experience",
  "skills": ["array", "of", "relevant", "EV", "skills", "found"],
  "experience_years": number or null
}

Rules:
- full_name: use the name from the resume. Fallback: "${fallbackName}"
- location: city and state only (e.g. "Austin, TX"). null if not found
- bio: professional, third-person summary highlighting EV/automotive background
- skills: extract only relevant technical and domain skills, max 15 items
- experience_years: total years of professional experience as integer, null if unclear
- Return ONLY the JSON object, no markdown, no explanation`;

  try {
    const message = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].type === 'text' ? message.content[0].text : '';
    const cleaned = text.trim().replace(/^```json\n?/, '').replace(/\n?```$/, '');
    const parsed = JSON.parse(cleaned);

    return {
      full_name: parsed.full_name || fallbackName,
      location: parsed.location || fallbackLocation || null,
      bio: parsed.bio || '',
      skills: Array.isArray(parsed.skills) ? parsed.skills.slice(0, 15) : [],
      experience_years: typeof parsed.experience_years === 'number' ? parsed.experience_years : null,
    };
  } catch (err) {
    console.error('AI extraction failed, using fallback:', err);
    return {
      full_name: fallbackName,
      location: fallbackLocation || null,
      bio: '',
      skills: [],
      experience_years: null,
    };
  }
}
