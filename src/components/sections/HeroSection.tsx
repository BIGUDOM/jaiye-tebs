import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';
import TextReveal from '../animations/TextReveal';
import ImageReveal from '../animations/ImageReveal';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
  }
};

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        
        {/* Text Content */}
        <motion.div 
          className="lg:col-span-7 space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <TextReveal 
  text={siteConfig.name} 
  as="h1" 
  className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight uppercase leading-[0.9]" 
/>

<TextReveal 
  text={siteConfig.introduction.title} 
  as="p" 
  className="mt-6 text-xl md:text-2xl text-muted font-light" 
  delay={0.2}
/>
            
            <p className="mt-2 text-sm uppercase tracking-widest text-muted/70">
              {siteConfig.introduction.subtitle}
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4 max-w-xl">
            {siteConfig.introduction.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-muted leading-relaxed text-sm md:text-base">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div variants={itemVariants}>
            <a 
              href={siteConfig.resumeUrl} 
              download
              className="inline-flex items-center gap-2 px-6 py-3 border border-foreground text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-all duration-300"
            >
              Download Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Image */}
        <motion.div 
          className="lg:col-span-5 relative aspect-[4/5] overflow-hidden"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
        >
            <ImageReveal 
  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop" 
  alt="Architectural Visualization Hero" 
  aspectRatio="aspect-[4/5]"
  delay={0.4}
/>
          <div className="absolute inset-0 bg-background/10" />
        </motion.div>

      </div>
    </section>
  );
}