import { motion } from 'framer-motion';
import ParallaxImage from '../animations/ParallaxImage';
export default function BlackWhiteFeature() {
  return (
    <section className="py-24 md:py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <p className="text-xs uppercase tracking-[0.25em] text-muted mb-6">[PLACEHOLDER: FEATURE TITLE]</p>
          <ParallaxImage src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2000" alt="Black and white architecture" aspectRatio="aspect-[16/10]" className="grayscale" />
        </motion.div>
      </div>
    </section>
  );
}