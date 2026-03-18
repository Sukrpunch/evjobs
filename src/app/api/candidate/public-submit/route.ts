import { NextRequest, NextResponse } from 'next/server';
import { createServiceClient } from '@/lib/supabase/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const MAX_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

function isAllowedFile(file: File): boolean {
  const name = file.name.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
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

  // Determine extension
  const nameLower = file.name.toLowerCase();
  const ext = nameLower.endsWith('.pdf') ? 'pdf' : nameLower.endsWith('.doc') ? 'doc' : 'docx';
  const filePath = `public-submissions/${email.replace(/[^a-z0-9]/g, '_')}_${Date.now()}.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);

  // Upload to Supabase storage
  const { error: uploadError } = await service.storage
    .from('resumes')
    .upload(filePath, buffer, {
      contentType: file.type || 'application/octet-stream',
      upsert: false,
    });

  if (uploadError) {
    console.error('Public resume upload error:', uploadError);
    return NextResponse.json(
      { error: 'Resume upload failed. Please email your resume to candidates@bessjobs.com' },
      { status: 500 }
    );
  }

  const { data: { publicUrl } } = service.storage.from('resumes').getPublicUrl(filePath);

  // Save submission to DB
  await service.from('public_resume_submissions').insert({
    first_name: firstName,
    last_name: lastName,
    email,
    location,
    linkedin_url: linkedin || null,
    notes: notes || null,
    resume_url: publicUrl,
    status: 'pending',
  }).select().maybeSingle();
  // (Ignore DB error — resume is uploaded, don't block the user)

  // Send confirmation email to candidate
  await resend.emails.send({
    from: 'BESSjobs <mason@bessjobs.com>',
    to: email,
    subject: 'We received your resume — BESSjobs.com',
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto;">
        <h2 style="color: #059669;">Resume Received ✅</h2>
        <p>Hi ${firstName},</p>
        <p>Thanks for submitting your resume to BESSjobs.com. We'll build your candidate profile and have it live within 1 business day.</p>
        <p>Here's what happens next:</p>
        <ul>
          <li>We review your resume and tag your BESS-specific skills</li>
          <li>Your profile goes live — contact info stays private</li>
          <li>BESS employers can find you and pay to unlock your info</li>
          <li>You'll be notified when someone is interested</li>
        </ul>
        <p>Questions? Reply to this email or reach us at <a href="mailto:candidates@bessjobs.com">candidates@bessjobs.com</a></p>
        <p style="color: #6b7280; font-size: 12px; margin-top: 32px;">BESSjobs.com — The BESS Industry Job Board</p>
      </div>
    `,
  });

  // Notify Mason/admin
  await resend.emails.send({
    from: 'BESSjobs <mason@bessjobs.com>',
    to: 'mason@bessjobs.com',
    subject: `New resume submission: ${firstName} ${lastName}`,
    html: `
      <p><strong>New public resume submission</strong></p>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Location:</strong> ${location || 'Not provided'}</p>
      <p><strong>LinkedIn:</strong> ${linkedin || 'Not provided'}</p>
      <p><strong>Notes:</strong> ${notes || 'None'}</p>
      <p><strong>Resume:</strong> <a href="${publicUrl}">View file</a></p>
    `,
  });

  return NextResponse.json({ success: true });
}
