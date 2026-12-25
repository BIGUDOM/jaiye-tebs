import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/project';
// import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import ImageReveal from '../components/animations/ImageReveal';
import ProjectFilm from '../components/media/ProjectFilm';
import Lightbox from '../components/media/Lightbox';

export default function ProjectDetail({ type = 'project' }: { type?: 'project' | 'photography' }) {
  const { slug } = useParams();
  const pool = projects.filter(p => (type === 'photography' ? p.category === 'photography' : p.category !== 'photography'));
  const project = pool.find(p => p.slug === slug);
//   useDocumentTitle(project ? project.title : 'Not Found');
  const [lb, setLb] = useState<number | null>(null);

  if (!project) return <div className="min-h-screen flex items-center justify-center text-muted">Project not found.</div>;

  const meta = [
    project.location && ['Location', project.location],
    project.credits?.architecture && ['Architecture', project.credits.architecture],
    project.credits?.interiorDesign && ['Interior Design', project.credits.interiorDesign],
    project.credits?.cgi && ['CGI', project.credits.cgi],
    project.credits?.photography && ['Photography', project.credits.photography],
    project.credits?.setup && ['Setup', project.credits.setup],
    project.credits?.software && ['Software', project.credits.software],
  ].filter(Boolean) as [string, string][];

  const seeMore = pool.filter(p => p.slug !== slug).slice(0, 3);
  const base = type === 'photography' ? '/photography' : '/project';
  const rounded = project.rounded ? 'rounded-2xl' : '';

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pb-24">
      {/* Dimmed cover background behind header */}
      <div className="relative pt-28 md:pt-36 pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={project.coverImage} alt="" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>
        <div className="max-w-7xl mx-auto">
          <Link to={type === 'photography' ? '/#photography' : '/#work'} className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-muted hover:text-foreground transition-colors mb-8 group">
            <span className="group-hover:-translate-x-1 transition-transform">←</span> Back
          </Link>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-8">{project.title}</h1>
          <div className="space-y-1 mb-10">
            {meta.map(([k, v]) => (
              <p key={k} className="text-sm"><span className="text-foreground">{k}</span><span className="text-muted"> | {v}</span></p>
            ))}
          </div>
          <div className="max-w-2xl space-y-5">
            {project.description.map((p, i) => <p key={i} className="text-muted leading-relaxed">{p}</p>)}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-8">
        {project.film && <ProjectFilm src={project.film.src} poster={project.film.poster} />}
        {project.media.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="group relative">
            {m.type === 'image' ? (
              <div className={`relative overflow-hidden ${rounded} ${i % 2 ? 'aspect-[4/3]' : 'aspect-[16/9]'}`} onClick={() => setLb(i)} role="button" tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setLb(i)}>
                <ImageReveal src={m.src} alt={m.alt || project.title} aspectRatio="w-full h-full" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-xs tracking-[0.2em] uppercase text-white">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg> View ›
                  </span>
                </div>
              </div>
            ) : (
              <video src={m.src} poster={m.poster} controls muted loop playsInline className={`w-full ${rounded}`} />
            )}
          </motion.div>
        ))}
      </div>

      {/* SEE MORE */}
      <div className="max-w-7xl mx-auto px-6 mt-24 pt-12 border-t border-border">
        <h3 className="text-xs uppercase tracking-widest text-muted mb-10">More Projects</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {seeMore.map(p => (
            <Link key={p.id} to={`${base === '/photography' ? '/photography' : '/project'}/${p.slug}`} className="group block">
              <div className="relative mb-3"><ImageReveal src={p.coverImage} alt={p.title} aspectRatio="aspect-[4/3]" /></div>
              <h4 className="text-sm font-medium group-hover:text-muted transition-colors">{p.title}</h4>
              <p className="text-xs text-muted uppercase tracking-widest">{p.subcategory}</p>
            </Link>
          ))}
        </div>
      </div>

      <Lightbox items={project.media} index={lb} onClose={() => setLb(null)} onNav={(d) => setLb(v => v === null ? v : (v + d + project.media.length) % project.media.length)} />
    </motion.div>
  );
}