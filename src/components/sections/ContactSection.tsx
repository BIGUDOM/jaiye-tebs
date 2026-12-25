import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';
import { submitContactForm } from '../../services/contact';
import { useState } from 'react';

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  projectType: z.string().min(1, "Please select a project type"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setStatus(null);
    
    try {
      const result = await submitContactForm(data);
      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        reset();
      } else {
        setStatus({ type: 'error', message: "Failed to send. Please try again." });
      }
    } catch (error) {
      setStatus({ type: 'error', message: "An unexpected error occurred." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-32">
        
        {/* Contact Info */}
        <div>
          <h2 className="text-3xl md:text-4xl font-light uppercase tracking-tight mb-12">Get in Touch</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted mb-4">Contact Details</h3>
              <div className="space-y-2 text-sm">
                <p className="text-foreground">{siteConfig.contact.name}</p>
                <p className="text-muted">{siteConfig.contact.location}</p>
                <a href={`mailto:${siteConfig.contact.email}`} className="block hover:text-foreground transition-colors">{siteConfig.contact.email}</a>
                <a href={`tel:${siteConfig.contact.phone}`} className="block hover:text-foreground transition-colors">{siteConfig.contact.phone}</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted mb-4">Socials</h3>
              <div className="flex gap-6">
                {siteConfig.socials.map(social => (
                  <a 
                    key={social.name} 
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm text-muted hover:text-foreground transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-xs uppercase tracking-widest text-muted mb-2">Name</label>
              <input 
                {...register('name')}
                type="text" 
                id="name"
                className="w-full bg-transparent border-b border-border py-3 text-foreground focus:outline-none focus:border-foreground transition-colors"
                placeholder="Your name"
              />
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-widest text-muted mb-2">Email</label>
              <input 
                {...register('email')}
                type="email" 
                id="email"
                className="w-full bg-transparent border-b border-border py-3 text-foreground focus:outline-none focus:border-foreground transition-colors"
                placeholder="your@email.com"
              />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="projectType" className="block text-xs uppercase tracking-widest text-muted mb-2">Project Type</label>
              <select 
                {...register('projectType')}
                id="projectType"
                className="w-full bg-transparent border-b border-border py-3 text-foreground focus:outline-none focus:border-foreground transition-colors appearance-none"
              >
                <option value="" className="bg-background">Select a service...</option>
                <option value="Architectural Visualization" className="bg-background">Architectural Visualization</option>
                <option value="Interior Visualization" className="bg-background">Interior Visualization</option>
                <option value="3D Modelling" className="bg-background">3D Modelling</option>
                <option value="Architectural Animation" className="bg-background">Architectural Animation</option>
                <option value="Real Estate Visualization" className="bg-background">Real Estate Visualization</option>
                <option value="Other" className="bg-background">Other Enquiry</option>
              </select>
              {errors.projectType && <p className="text-xs text-red-400 mt-1">{errors.projectType.message}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-xs uppercase tracking-widest text-muted mb-2">Message</label>
              <textarea 
                {...register('message')}
                id="message"
                rows={4}
                className="w-full bg-transparent border-b border-border py-3 text-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
              {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
            </div>

            {status && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 text-sm ${status.type === 'success' ? 'bg-green-900/20 text-green-400 border border-green-800' : 'bg-red-900/20 text-red-400 border border-red-800'}`}
              >
                {status.message}
              </motion.div>
            )}

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full md:w-auto px-8 py-4 bg-foreground text-background text-sm uppercase tracking-widest font-medium hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Enquiry'}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}