'use client';

import { useEffect } from 'react';

/**
 * Prevents the browser from navigating away when a file is dropped outside a dropzone.
 * Elements with data-dropzone attribute are excluded so they can still receive drops.
 */
export function DragDropGuard() {
  useEffect(() => {
    const onDragOver = (e: DragEvent) => {
      const target = e.target as Element | null;
      // Allow drag over elements inside a designated drop zone
      if (target?.closest('[data-dropzone]')) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'none';
    };

    const onDrop = (e: DragEvent) => {
      const target = e.target as Element | null;
      // Allow drops on designated drop zones
      if (target?.closest('[data-dropzone]')) return;
      e.preventDefault();
    };

    document.addEventListener('dragover', onDragOver);
    document.addEventListener('drop', onDrop);
    return () => {
      document.removeEventListener('dragover', onDragOver);
      document.removeEventListener('drop', onDrop);
    };
  }, []);

  return null;
}
