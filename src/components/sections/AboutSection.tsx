import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* Bio */}
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight sticky top-32">About Jaiye</h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xl md:text-2xl font-light leading-relaxed text-foreground">
              {siteConfig.about.bio}
            </p>
          </div>
        </div>

        {/* Why Work With Me */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted mb-12">Why Work With Me</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteConfig.about.whyWorkWithMe.map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 border border-border hover:border-foreground/30 transition-colors duration-300"
              >
                <h4 className="text-sm font-medium uppercase tracking-wide mb-3">{item.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted mb-8">Software & Technical Skills</h3>
          <div className="flex flex-wrap gap-3">
            {siteConfig.skills.map((skill, i) => (
              <span 
                key={skill} 
                className="px-4 py-2 text-xs uppercase tracking-wider border border-border text-muted"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Process */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted mb-12">Creative Process</h3>
          <div className="space-y-0 border-t border-border">
            {siteConfig.process.map((step, i) => (
              <motion.div 
                key={step.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="grid md:grid-cols-12 gap-4 py-8 border-b border-border group hover:bg-white/[0.02] transition-colors px-4 -mx-4"
              >
                <div className="md:col-span-2">
                  <span className="text-2xl font-light text-muted/30 group-hover:text-foreground transition-colors">{step.step}</span>
                </div>
                <div className="md:col-span-10">
                  <h4 className="text-lg font-medium uppercase tracking-wide mb-2">{step.title}</h4>
                  <p className="text-sm text-muted leading-relaxed max-w-2xl">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}