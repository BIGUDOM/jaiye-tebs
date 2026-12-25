import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';
import ImageReveal from '../animations/ImageReveal';

const ease = [0.16, 1, 0.3, 1] as const;
export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-28 md:pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}
            className="text-6xl md:text-8xl lg:text-9xl font-light uppercase tracking-tight leading-[0.9]">
            {siteConfig.name}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.15 }}
            className="text-xl md:text-2xl text-muted font-light">{siteConfig.introduction.title}</motion.p>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.28 }}
            className="text-xs uppercase tracking-[0.25em] text-muted/70">{siteConfig.introduction.subtitle}</motion.p>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="lg:col-span-5">
          <ImageReveal src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600" alt="Architectural visualization" aspectRatio="aspect-[4/5]" />
        </motion.div>
      </div>
    </section>
  );
}