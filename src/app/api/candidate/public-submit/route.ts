import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';
import { Resend } from 'resend';
import { extractResumeProfile } from '@/lib/ai/extractResume';

import mammoth from 'mammoth';

const resend = new Resend(process.env.RESEND_API_KEY);
const MAX_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

function isAllowedFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
}

async function extractText(file: File): Promise<string> {
  const nameLower = file.name.toLowerCase();
  const buffer = Buffer.from(await file.arrayBuffer());

  if (nameLower.endsWith('.pdf')) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const pdfParse = require('pdf-parse');
      const data = await pdfParse(buffer);
      return data.text || '';
    } catch (err) {
      console.error('PDF parse error:', err);
      return '';
    }
  }

  if (nameLower.endsWith('.docx') || nameLower.endsWith('.doc')) {
    try {
      const result = await mammoth.extractRawText({ buffer });
      return result.value || '';
    } catch (err) {
      console.error('DOCX parse error:', err);
      return '';
    }
  }

  return '';
}

export async function POST(req: NextRequest) {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data.' }, { status: 400 });
  }

  const firstName = (formData.get('firstName') as string)?.trim();
  const lastName = (formData.get('lastName') as string)?.trim();
  const email = (formData.get('email') as string)?.trim().toLowerCase();
  const location = (formData.get('location') as string)?.trim() ?? '';
  const linkedin = (formData.get('linkedin') as string)?.trim() ?? '';
  const notes = (formData.get('notes') as string)?.trim() ?? '';
  const file = formData.get('resume') as File | null;

  if (!firstName || !lastName || !email) {
    return NextResponse.json({ error: 'First name, last name and email are required.' }, { status: 400 });
  }

  if (!file || file.size === 0) {
    return NextResponse.json({ error: 'Please attach your resume.' }, { status: 400 });
  }

  if (!isAllowedFile(file)) {
    return NextResponse.json({ error: 'Only PDF and Word documents are accepted.' }, { status: 400 });
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json({ error: 'File must be under 10MB.' }, { status: 400 });
  }

  const service = createServiceClient();

  // Upload resume to storage
  const nameLower = file.name.toLowerCase();
  const ext = nameLower.endsWith('.pdf') ? 'pdf' : nameLower.endsWith('.doc') ? 'doc' : 'docx';
  const filePath = `public-submissions/${email.replace(/[^a-z0-9]/g, '_')}_${Date.now()}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);

  const { error: uploadError } = await service.storage
    .from('resumes')
    .upload(filePath, buffer, {
      contentType: file.type || 'application/octet-stream',
      upsert: false,
    });

  if (uploadError) {
    console.error('Public resume upload error:', uploadError);
    return NextResponse.json(
      { error: 'Resume upload failed. Please email your resume to candidates@evjobs.ai' },
      { status: 500 }
    );
  }

  const { data: { publicUrl } } = service.storage.from('resumes').getPublicUrl(filePath);

  // Extract text from PDF for AI processing
  const resumeText = await extractText(file);

  // AI profile extraction — runs in parallel with DB save
  const fullName = `${firstName} ${lastName}`;
  const aiProfile = await extractResumeProfile(resumeText, fullName, email, location);

  // Check if candidate already exists by email
  const { data: existing } = await service
    .from('candidates')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  let candidateId: string | null = null;

  if (existing) {
    // Update existing profile
    await service.from('candidates').update({
      full_name: aiProfile.full_name,
      location: aiProfile.location ?? location,
      bio: aiProfile.bio,
      skills: aiProfile.skills,
      experience_years: aiProfile.experience_years,
      resume_url: publicUrl,
      linkedin_url: linkedin || null,
      profile_visible: true,
      open_to_contact: true,
      updated_at: new Date().toISOString(),
    }).eq('id', existing.id);
    candidateId = existing.id;
  } else {
    // Create new candidate profile (no auth account needed — user_id is nullable)
    const { data: newCandidate } = await service.from('candidates').insert({
      full_name: aiProfile.full_name,
      email,
      location: aiProfile.location ?? location,
      bio: aiProfile.bio,
      skills: aiProfile.skills,
      experience_years: aiProfile.experience_years,
      resume_url: publicUrl,
      linkedin_url: linkedin || null,
      profile_visible: true,
      open_to_contact: true,
    }).select('id').single();
    candidateId = newCandidate?.id ?? null;
  }

  // Save raw submission record
  await service.from('public_resume_submissions').insert({
    first_name: firstName,
    last_name: lastName,
    email,
    location,
    linkedin_url: linkedin || null,
    notes: notes || null,
    resume_url: publicUrl,
    status: 'reviewed', // AI already processed it
  });

  // Send confirmation — profile is LIVE now
  await resend.emails.send({
    from: 'EVjobs.ai <mason@evjobs.ai>',
    to: email,
    subject: '⚡ Your EVjobs.ai profile is live!',
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #1e293b;">
        <div style="background: linear-gradient(135deg, #0f172a, #1e293b); padding: 32px; border-radius: 12px 12px 0 0; text-align: center;">
          <h1 style="color: #34d399; margin: 0; font-size: 24px;">Your Profile Is Live ⚡</h1>
        </div>
        <div style="background: #f8fafc; padding: 32px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
          <p>Hi ${firstName},</p>
          <p>Your EV candidate profile is now live on evjobs.ai. EV employers can already find you.</p>
          
          ${aiProfile.skills.length > 0 ? `
          <div style="background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin: 20px 0;">
            <p style="font-weight: 600; margin: 0 0 8px 0; color: #2563eb;">Skills we tagged on your profile:</p>
            <p style="color: #475569; margin: 0;">${aiProfile.skills.join(' · ')}</p>
          </div>
          ` : ''}

          <p><strong>How it works:</strong></p>
          <ul style="color: #475569; line-height: 1.8;">
            <li>Your contact info stays completely private</li>
            <li>Employers pay to unlock your info when they're interested</li>
            <li>You'll get an email notification when someone views your profile</li>
          </ul>

          <p>Want to update your profile or remove it? Email us at <a href="mailto:candidates@evjobs.ai" style="color: #2563eb;">candidates@evjobs.ai</a></p>

          <p style="color: #6b7280; font-size: 12px; margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
            evjobs.ai — The EV Industry Job Board<br>
            Founded by EV industry veterans.
          </p>
        </div>
      </div>
    `,
  });

  // Notify admin
  await resend.emails.send({
    from: 'EVjobs.ai <mason@evjobs.ai>',
    to: 'mason@evjobs.ai',
    subject: `⚡ New candidate profile created: ${aiProfile.full_name}`,
    html: `
      <p><strong>New AI-generated candidate profile</strong></p>
      <p><strong>Name:</strong> ${aiProfile.full_name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Location:</strong> ${aiProfile.location ?? location ?? 'Not found'}</p>
      <p><strong>Experience:</strong> ${aiProfile.experience_years ?? 'Unknown'} years</p>
      <p><strong>Skills:</strong> ${aiProfile.skills.join(', ') || 'None extracted'}</p>
      <p><strong>Bio:</strong> ${aiProfile.bio || 'None generated'}</p>
      <p><strong>LinkedIn:</strong> ${linkedin || 'Not provided'}</p>
      <p><strong>Notes:</strong> ${notes || 'None'}</p>
      <p><strong>Resume:</strong> <a href="${publicUrl}">View file</a></p>
      <p><strong>Candidate ID:</strong> ${candidateId}</p>
    `,
  });

  return NextResponse.json({ success: true });
}
