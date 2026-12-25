import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../../data/project';
import ImageReveal from '../animations/ImageReveal';

export default function PhotographySection() {
  const photo = projects.filter(p => p.category === 'photography');
  return (
    <section id="photography" className="py-24 md:py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-4xl font-light uppercase tracking-tight mb-12">Photography</motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {photo.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
              <Link to={`/photography/${p.slug}`} className="group block">
                <div className="relative mb-4"><ImageReveal src={p.coverImage} alt={p.title} aspectRatio="aspect-[3/4]" /></div>
                <h3 className="text-lg font-medium group-hover:text-muted transition-colors">{p.title}</h3>
                <p className="text-xs uppercase tracking-widest text-muted">{p.location}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}