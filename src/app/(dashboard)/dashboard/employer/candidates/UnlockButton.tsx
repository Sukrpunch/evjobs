'use client';

import { useState } from 'react';
import { Unlock, Loader2 } from 'lucide-react';
import { unlockCandidate } from './actions';

interface Props {
  candidateId: string;
  employerId: string;
}

export function UnlockButton({ candidateId, employerId }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUnlock = async () => {
    setLoading(true);
    setError(null);
    const result = await unlockCandidate(candidateId, employerId);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
    // On success, revalidatePath refreshes the page data automatically
  };

  return (
    <div className="space-y-1">
      <button
        onClick={handleUnlock}
        disabled={loading}
        className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? <Loader2 size={12} className="animate-spin" /> : <Unlock size={12} />}
        {loading ? 'Unlocking...' : 'Unlock Profile'}
      </button>
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}
