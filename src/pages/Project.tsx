import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../data/project';
import ParallaxImage from '../components/animations/ParallaxImage';

export default function Project() {
  const { slug } = useParams();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Project not found.</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="pt-32 pb-24 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Back Navigation */}
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-12 group">
          <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span> Back to Projects
        </Link>

        {/* Project Header */}
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-8">
            <h1 className="text-4xl md:text-6xl font-light uppercase tracking-tight mb-6">
              {project.title}
            </h1>
            <p className="text-lg text-muted leading-relaxed max-w-3xl">
              {project.description}
            </p>
          </div>
          
          <div className="md:col-span-4 space-y-6">
            {project.location && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-muted mb-2">Location</h3>
                <p className="text-sm">{project.location}</p>
              </div>
            )}
            {project.credits && (
              <>
                {project.credits.architecture && (
                  <div>
                    <h3 className="text-xs uppercase tracking-widest text-muted mb-2">Architecture</h3>
                    <p className="text-sm">{project.credits.architecture}</p>
                  </div>
                )}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-muted mb-2">CGI</h3>
                  <p className="text-sm">{project.credits.cgi}</p>
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-muted mb-2">Software</h3>
                  <p className="text-sm">{project.credits.software}</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Media Gallery with Parallax & Staggered Reveals */}
        <div className="space-y-8 md:space-y-12">
          {project.media.map((media, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {media.type === 'image' ? (
                <ParallaxImage 
                  src={media.src} 
                  alt={media.alt || project.title} 
                  aspectRatio={index % 2 === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'} 
                />
              ) : (
                <div className="relative aspect-[16/9] overflow-hidden bg-border/20">
                  <video 
                    src={media.src} 
                    poster={media.poster}
                    autoPlay 
                    muted 
                    loop 
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-24 pt-12 border-t border-border flex justify-between items-center">
          <Link to="/#work" className="text-sm text-muted hover:text-foreground transition-colors duration-300">
            View All Projects
          </Link>
        </div>
      </div>
    </motion.div>
  );
}