import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export interface ExtractedProfile {
  full_name: string;
  location: string | null;
  bio: string;
  skills: string[];
  experience_years: number | null;
}

const BESS_SKILLS = [
  'Battery Management Systems', 'BMS', 'SCADA', 'EMS', 'PCS', 'BESS', 'Battery Storage',
  'Energy Storage', 'Li-ion', 'LFP', 'NMC', 'Lithium', 'Grid Storage', 'Grid-Scale',
  'Commissioning', 'Testing', 'O&M', 'Field Service', 'Inverter', 'DC/AC', 'Interconnection',
  'NFPA 855', 'IFC', 'IEEE', 'ERCOT', 'CAISO', 'PJM', 'MISO', 'ISO-NE',
  'Project Development', 'Project Management', 'Finance', 'Thermal Management',
  'Cell Chemistry', 'SOC', 'SOH', 'Modbus', 'CAN bus', 'DNP3', 'IEC 61850',
  'Arc Flash', 'LOTO', 'OSHA', 'SunSpec', 'Renewable Energy', 'Solar', 'Wind',
  'Microgrid', 'VPP', 'Virtual Power Plant', 'Demand Response', 'Frequency Regulation',
  'Site Assessment', 'Construction Management', 'Procurement', 'FAT', 'SAT',
];

export async function extractResumeProfile(
  resumeText: string,
  fallbackName: string,
  fallbackEmail: string,
  fallbackLocation: string,
): Promise<ExtractedProfile> {
  const prompt = `You are an expert BESS (Battery Energy Storage System) industry recruiter. 
Extract structured profile data from the following resume text.

Resume text:
---
${resumeText.slice(0, 8000)}
---

Known BESS-relevant skills to look for: ${BESS_SKILLS.slice(0, 30).join(', ')}

Return ONLY valid JSON with these exact fields:
{
  "full_name": "extracted full name or use fallback",
  "location": "city, state if found, else null",
  "bio": "2-3 sentence professional summary focused on BESS/energy storage experience",
  "skills": ["array", "of", "relevant", "BESS", "skills", "found"],
  "experience_years": number or null
}

Rules:
- full_name: use the name from the resume. Fallback: "${fallbackName}"
- location: city and state only (e.g. "Austin, TX"). null if not found
- bio: professional, third-person summary highlighting BESS/energy storage background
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
