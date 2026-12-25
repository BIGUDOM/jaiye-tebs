import { motion } from 'framer-motion';
import type { ElementType } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface TextRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  splitBy?: 'lines' | 'words';
}

export default function TextReveal({ 
  text, 
  as: Component = 'p', 
  className = '', 
  delay = 0,
  splitBy = 'lines' 
}: TextRevealProps) {
  const isReducedMotion = useReducedMotion();

  if (isReducedMotion) {
    return <Component className={className}>{text}</Component>;
  }

  const items = splitBy === 'lines' 
    ? text.split('\n') 
    : text.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay }
    }
  };

  const childVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: { 
      y: '0%', 
      opacity: 1, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <Component className={`overflow-hidden ${className}`}>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        className={splitBy === 'lines' ? 'flex flex-col' : 'flex flex-wrap gap-x-[0.3em]'}
      >
        {items.map((item, index) => (
          <motion.span key={index} variants={childVariants} className="inline-block">
            {item}
          </motion.span>
        ))}
      </motion.div>
    </Component>
  );
}