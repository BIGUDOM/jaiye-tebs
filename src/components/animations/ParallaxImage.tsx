import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  intensity?: number; // Default 0.15 (15% movement)
}

export default function ParallaxImage({ 
  src, 
  alt, 
  className = '', 
  aspectRatio = 'aspect-[4/3]',
  intensity = 0.15
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Image moves up slightly as it scrolls into view
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  if (isReducedMotion) {
    return (
      <div ref={ref} className={cn('relative overflow-hidden', aspectRatio, className)}>
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div ref={ref} className={cn('relative overflow-hidden', aspectRatio, className)}>
      <motion.div style={{ y }} className="w-full h-[120%] absolute top-[-10%]">
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </motion.div>
    </div>
  );
}