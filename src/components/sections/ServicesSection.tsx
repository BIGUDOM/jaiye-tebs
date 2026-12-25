import { motion } from 'framer-motion';
import { services } from '../../data/service';

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 px-6 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight">Services</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="space-y-6"
            >
              <h3 className="text-lg font-medium uppercase tracking-wide">{service.title}</h3>
              <ul className="space-y-3">
                {service.items.map((item, i) => (
                  <li key={i} className="text-sm text-muted leading-relaxed flex items-start gap-3">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-muted/50 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}