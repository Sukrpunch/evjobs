'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient, createServiceClient } from '@/lib/supabase/server';
import { sendWelcomeEmployerEmail, sendWelcomeCandidateEmail } from '@/lib/email/send';
import { subscribeToNewsletter } from '@/lib/newsletter/beehiiv';

// ── Sign Up ────────────────────────────────────────────────────────
export async function signUp(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const role = (formData.get('role') as string) || 'employer'; // 'employer' | 'candidate'
  const name = formData.get('name') as string;
  const newsletterOptIn = formData.get('newsletter_opt_in') === 'on';

  const { data: signUpData, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { role, name },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  // Use user directly from signUp response — getUser() may not reflect
  // the new session within the same server action request cycle.
  // Use service client to bypass RLS for record creation.
  const user = signUpData.user;
  const service = createServiceClient();

  if (user && role === 'employer') {
    const companyName = (formData.get('company_name') as string) || name;
    const slug = companyName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    await service.from('employers').insert({
      user_id: user.id,
      company_name: companyName,
      company_slug: `${slug}-${user.id.slice(0, 6)}`,
    });

    // Welcome email — fire and forget (don't block redirect on email failure)
    sendWelcomeEmployerEmail({ to: email, companyName }).catch(console.error);

    // Newsletter opt-in — fire and forget
    if (newsletterOptIn) {
      subscribeToNewsletter({ email, name, role: 'employer' }).catch(console.error);
    }
  }

  if (user && role === 'candidate') {
    await service.from('candidates').insert({
      user_id: user.id,
      full_name: name,
      email: user.email ?? email,
      profile_visible: false,
    });

    // Welcome email — fire and forget
    sendWelcomeCandidateEmail({ to: email, name: name || email.split('@')[0] }).catch(console.error);

    // Newsletter opt-in — fire and forget
    if (newsletterOptIn) {
      subscribeToNewsletter({ email, name, role: 'candidate' }).catch(console.error);
    }
  }

  revalidatePath('/', 'layout');
  const dest = role === 'candidate' ? '/dashboard/candidate?welcome=1' : '/dashboard/employer?welcome=1';
  redirect(dest);
}

// ── Sign In ────────────────────────────────────────────────────────
export async function signIn(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: error.message };
  }

  // Role-aware redirect
  const { data: { user: signedInUser } } = await supabase.auth.getUser();
  const role = (signedInUser?.user_metadata?.role as string) ?? 'employer';
  const defaultRedirect = role === 'candidate' ? '/dashboard/candidate' : '/dashboard/employer';
  const redirectTo = (formData.get('redirect') as string) || defaultRedirect;
  revalidatePath('/', 'layout');
  redirect(redirectTo);
}

// ── Sign Out ───────────────────────────────────────────────────────
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/');
}

// ── Magic Link (passwordless) ──────────────────────────────────────
export async function sendMagicLink(formData: FormData) {
  const supabase = await createClient();
  const email = formData.get('email') as string;

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}
