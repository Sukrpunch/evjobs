import { NextRequest, NextResponse } from 'next/server';
import { createClient, createServiceClient } from '@/lib/supabase/server';

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const file = formData.get('resume') as File | null;
  if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json({ error: 'Only PDF and Word documents are accepted' }, { status: 400 });
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json({ error: 'File must be under 5MB' }, { status: 400 });
  }

  // Extension from mime type
  const ext = file.type === 'application/pdf' ? 'pdf'
    : file.type === 'application/msword' ? 'doc'
    : 'docx';

  const filePath = `resumes/${user.id}/resume.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);

  // Use service client for storage — private bucket requires service role
  const service = createServiceClient();

  const { error: uploadError } = await service.storage
    .from('resumes')
    .upload(filePath, buffer, {
      contentType: file.type,
      upsert: true,
    });

  if (uploadError) {
    console.error('Storage upload error:', uploadError);
    return NextResponse.json(
      { error: 'Upload failed. Please try again or email your resume to hello@bessjobs.com' },
      { status: 500 }
    );
  }

  const { data: { publicUrl } } = service.storage
    .from('resumes')
    .getPublicUrl(filePath);

  // Update candidate record with resume URL
  await service
    .from('candidates')
    .update({ resume_url: publicUrl })
    .eq('user_id', user.id);

  return NextResponse.json({ url: publicUrl });
}
