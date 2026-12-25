import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const DIM = '#5a5a5a';   // readable dark grey start
const LIT = '#ffffff';   // pure white end

function Word({ text, progress, start, end }: { text: string; progress: any; start: number; end: number }) {
  const color = useTransform(progress, [start, end], [DIM, LIT]);
  return <motion.span style={{ color }} className="inline-block">{text}&nbsp;</motion.span>;
}

export default function ScrollTextHighlight({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const words = text.split(' ');
  if (reduced) return <div ref={ref} className={className}>{text}</div>;
  return (
    <div ref={ref} className={className}>
      {words.map((w, i) => {
        const s = (i / words.length) * 0.65;
        return <Word key={i} text={w} progress={scrollYProgress} start={s} end={s + 0.3} />;
      })}
    </div>
  );
}