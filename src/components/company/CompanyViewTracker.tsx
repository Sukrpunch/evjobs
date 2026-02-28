'use client';

import { useEffect } from 'react';

interface Props {
  slug: string;
}

export function CompanyViewTracker({ slug }: Props) {
  useEffect(() => {
    // Generate or retrieve anonymous session ID
    let sessionId = sessionStorage.getItem('bj_session');
    if (!sessionId) {
      sessionId = Math.random().toString(36).slice(2);
      sessionStorage.setItem('bj_session', sessionId);
    }

    fetch('/api/company/track-view', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug, sessionId }),
    }).catch(() => {
      // Silently fail — tracking is best-effort
    });
  }, [slug]);

  return null; // renders nothing
}
