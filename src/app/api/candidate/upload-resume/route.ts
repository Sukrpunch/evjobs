import { NextRequest, NextResponse } from 'next/server';
import { createClient, createServiceClient } from '@/lib/supabase/server';

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/x-pdf',
  'application/octet-stream',
];
const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];

function isAllowedFile(file: File): boolean {
  if (ALLOWED_TYPES.includes(file.type)) return true;
  const name = file.name.toLowerCase();
  return ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
}

export async function POST(req: NextRequest) {
  // Parse form data FIRST before any auth check
  // (Reading req.formData() after an await can fail on some platforms)
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const file = formData.get('resume') as File | null;
  if (!file || file.size === 0) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  if (!isAllowedFile(file)) {
    return NextResponse.json({ error: 'Only PDF and Word documents are accepted' }, { status: 400 });
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json({ error: 'File must be under 5MB' }, { status: 400 });
  }

  // Auth check — use cookie client
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    console.error('Auth error in upload-resume:', authError?.message ?? 'No user');
    return NextResponse.json(
      { error: 'Session expired — please refresh the page and try again.' },
      { status: 401 }
    );
  }

  // Extension from filename (more reliable than MIME on Windows)
  const nameLower = file.name.toLowerCase();
  const ext = nameLower.endsWith('.pdf') ? 'pdf'
    : nameLower.endsWith('.doc') ? 'doc'
    : 'docx';

  const filePath = `resumes/${user.id}/resume.${ext}`;

  const arrayBuffer = await file.arrayBuffer();
  const buffer = new Uint8Array(arrayBuffer);

  const service = createServiceClient();

  const { error: uploadError } = await service.storage
    .from('resumes')
    .upload(filePath, buffer, {
      contentType: file.type || 'application/octet-stream',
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

  // Update candidate record
  await service
    .from('candidates')
    .update({ resume_url: publicUrl })
    .eq('user_id', user.id);

  return NextResponse.json({ url: publicUrl });
}
