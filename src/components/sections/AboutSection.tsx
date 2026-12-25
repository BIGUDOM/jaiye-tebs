import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';
import ScrollTextHighlight from '../animations/ScrollTextHighlight';
import ProjectFilm from '../media/ProjectFilm';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto space-y-28">
        <div className="grid lg:grid-cols-12 gap-12">
          <h2 className="lg:col-span-4 text-3xl md:text-4xl font-light uppercase tracking-tight lg:sticky lg:top-32 self-start">About Jaiye</h2>
          <div className="lg:col-span-8">
            <ScrollTextHighlight text={siteConfig.about.bio} className="text-xl md:text-3xl font-light leading-relaxed" />
          </div>
        </div>

        {/* About video */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8"><ProjectFilm src="/assets/videos/mock-about-reel.mp4" poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600" /></div>
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-muted">When I'm not creating images</h3>
            <p className="text-sm text-muted leading-relaxed">Photography, architecture, travel, design and art — the things I return to, and that feed the work.</p>
          </div>
        </div>

        {/* Why work with me + resume */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted mb-12">Why Work With Me</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.about.whyWorkWithMe.map((it, i) => (
              <motion.div key={it.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }} className="p-6 border border-border hover:border-foreground/30 transition-colors">
                <h4 className="text-sm font-medium uppercase tracking-wide mb-3">{it.title}</h4>
                <p className="text-sm text-muted leading-relaxed">{it.desc}</p>
              </motion.div>
            ))}
          </div>
          <a href={siteConfig.resumeUrl} download className="inline-flex items-center gap-2 mt-12 px-8 py-4 border border-foreground text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-background transition-colors">
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}