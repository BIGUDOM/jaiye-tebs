import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  delay?: number;
}

export default function ImageReveal({ 
  src, 
  alt, 
  className = '', 
  aspectRatio = 'aspect-[4/3]',
  delay = 0 
}: ImageRevealProps) {
  const isReducedMotion = useReducedMotion();

  if (isReducedMotion) {
    return (
      <div className={cn('relative overflow-hidden', aspectRatio, className)}>
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden', aspectRatio, className)}>
      {/* Mask Overlay */}
      <motion.div
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
        className="absolute inset-0 z-10 bg-background origin-bottom"
      />
      
      {/* Image with subtle scale reveal */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: delay + 0.1 }}
        className="w-full h-full"
      >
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