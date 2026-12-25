import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projects } from '../../data/project';
import ImageReveal from '../animations/ImageReveal';

export default function PortfolioSection() {
  const commissioned = projects.filter(p => p.category === 'commissioned');
  const personal = projects.filter(p => p.category === 'personal');

  const ProjectCard = ({ project }: { project: typeof projects[0] }) => (
    <Link to={`/project/${project.slug}`} className="group block">
      <div className="relative mb-4 bg-border/20">
        {/* Premium Mask Reveal Animation */}
        <ImageReveal 
          src={project.coverImage} 
          alt={project.title}
          aspectRatio="aspect-[4/3]"
        />
        
        {/* Hover Overlay */}
        <motion.div 
          className="absolute inset-0 bg-background/40 z-20 pointer-events-none"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
      
      <div className="space-y-1">
        <h3 className="text-lg font-medium group-hover:text-muted transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-xs uppercase tracking-widest text-muted">
          {project.subcategory}
        </p>
        {project.location && (
          <p className="text-xs text-muted/60">
            {project.location}
          </p>
        )}
      </div>
    </Link>
  );

  return (
    <section id="work" className="py-24 md:py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto space-y-24">
        
        {/* Commissioned Projects */}
        <div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight">
              Commissioned Projects
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {commissioned.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Personal Projects & Creative Studies */}
        <div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight">
              Personal Projects & Creative Studies
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {personal.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}