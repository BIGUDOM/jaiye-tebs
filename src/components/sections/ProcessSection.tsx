import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 md:py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-4xl font-light uppercase tracking-tight mb-16"
        >
          Creative Process
        </motion.h2>

        <div className="space-y-0 border-t border-border">
          {siteConfig.process.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="grid md:grid-cols-12 gap-4 py-8 border-b border-border group hover:bg-white/[0.02] transition-colors px-4 -mx-4"
            >
              <div className="md:col-span-2">
                <span className="text-2xl font-light text-muted/40 group-hover:text-foreground transition-colors duration-500">
                  {step.step}
                </span>
              </div>
              <div className="md:col-span-10">
                <h3 className="text-sm font-medium uppercase tracking-[0.15em] mb-3">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-2xl">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}