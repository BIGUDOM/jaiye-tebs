
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';

const ease = [0.16, 1, 0.3, 1] as const;

export default function HeroSection() {
  return (
    <section className="min-h-[75vh] flex flex-col justify-center pt-20 md:pt-24 pb-8 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="space-y-3 md:space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="text-6xl md:text-8xl lg:text-9xl font-light uppercase tracking-tight leading-[0.88]"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="text-lg md:text-2xl text-muted font-light"
          >
            {siteConfig.introduction.title}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.22 }}
            className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-muted/70"
          >
            {siteConfig.introduction.subtitle}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
