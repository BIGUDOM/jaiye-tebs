import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MediaType } from '../../data/project';

export default function Lightbox({ items, index, onClose, onNav }: {
  items: MediaType[]; index: number | null; onClose: () => void; onNav: (d: number) => void;
}) {
  const open = index !== null;
  const next = useCallback(() => onNav(1), [onNav]);
  const prev = useCallback(() => onNav(-1), [onNav]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); };
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open, onClose, next, prev]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center" onClick={onClose}>
          <button onClick={onClose} aria-label="Close" className="absolute top-6 right-6 text-2xl text-muted hover:text-foreground">✕</button>
          <button onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous" className="absolute left-4 md:left-10 text-4xl text-muted hover:text-foreground">‹</button>
          <button onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next" className="absolute right-4 md:right-10 text-4xl text-muted hover:text-foreground">›</button>
          <motion.img key={index} src={items[index!].src} alt={items[index!].alt || ''}
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => e.stopPropagation()} className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg" />
          <span className="absolute bottom-6 text-xs tracking-widest text-muted">{(index ?? 0) + 1} / {items.length}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}