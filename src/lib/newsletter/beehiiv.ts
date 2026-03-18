/**
 * Beehiiv newsletter integration for EVjobs.ai
 *
 * To activate: add these to your Vercel environment variables
 *   BEEHIIV_API_KEY=your_api_key_here
 *   BEEHIIV_PUBLICATION_ID=your_publication_id_here
 *
 * Find these at: app.beehiiv.com → Settings → API
 */

interface SubscribeOptions {
  email: string;
  name?: string;
  role?: 'employer' | 'candidate';
}

export async function subscribeToNewsletter({ email, name, role }: SubscribeOptions): Promise<void> {
  const apiKey = process.env.BEEHIIV_API_KEY;
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID;

  // Silently skip if not configured — no errors thrown, no build failures
  if (!apiKey || !publicationId) {
    console.log('[Beehiiv] Not configured — skipping newsletter subscription for', email);
    return;
  }

  try {
    const res = await fetch(
      `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          email,
          utm_source: 'bessjobs',
          utm_medium: 'registration',
          utm_campaign: role === 'employer' ? 'employer-signup' : 'candidate-signup',
          custom_fields: name ? [{ name: 'name', value: name }] : [],
          // double_opt_override: 'on' — skips confirmation email, user already opted in on form
          double_opt_override: 'on',
          send_welcome_email: true,
        }),
      }
    );

    if (!res.ok) {
      const body = await res.text();
      console.error('[Beehiiv] Subscription failed:', res.status, body);
    } else {
      console.log('[Beehiiv] Subscribed:', email);
    }
  } catch (err) {
    // Fire and forget — never block registration on newsletter failure
    console.error('[Beehiiv] Error:', err);
  }
}
