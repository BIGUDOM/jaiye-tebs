import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/site';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-light mb-6 lowercase">{siteConfig.name.toLowerCase()}</h3>
          <p className="text-muted max-w-md mb-8 leading-relaxed">
            {siteConfig.description}
          </p>
          <div className="space-y-2 text-sm">
            <p className="text-foreground">{siteConfig.contact.location}</p>
            <a href={`mailto:${siteConfig.contact.email}`} className="block text-muted hover:text-foreground transition-colors">
              {siteConfig.contact.email}
            </a>
            <a href={`tel:${siteConfig.contact.phone}`} className="block text-muted hover:text-foreground transition-colors">
              {siteConfig.contact.phone}
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-muted mb-4">Navigation</h4>
              <ul className="space-y-3 text-sm">
                <li><Link to="/#work" className="hover:text-muted transition-colors">Work</Link></li>
                <li><Link to="/#services" className="hover:text-muted transition-colors">Services</Link></li>
                <li><Link to="/#about" className="hover:text-muted transition-colors">About</Link></li>
                <li><Link to="/#contact" className="hover:text-muted transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest text-muted mb-4">Socials</h4>
              <ul className="space-y-3 text-sm">
                {siteConfig.socials.map((social) => (
                  <li key={social.name}>
                    <a 
                      href={social.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-muted transition-colors"
                    >
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="mt-12 md:mt-0 pt-8 border-t border-border">
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}