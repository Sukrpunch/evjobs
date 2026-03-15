'use client';

import { useEffect } from 'react';

// Prevents browser from navigating to a dropped file when user misses the drop zone
export function DragDropGuard() {
  useEffect(() => {
    const prevent = (e: DragEvent) => {
      if (!(e.target instanceof HTMLInputElement && e.target.type === 'file')) {
        e.preventDefault();
        e.dataTransfer!.effectAllowed = 'none';
        e.dataTransfer!.dropEffect = 'none';
      }
    };
    document.addEventListener('dragover', prevent);
    document.addEventListener('drop', prevent);
    return () => {
      document.removeEventListener('dragover', prevent);
      document.removeEventListener('drop', prevent);
    };
  }, []);
  return null;
}
