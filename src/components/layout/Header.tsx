import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/site';
import { scrollToSection } from '../../lib/smoothScroll';
import { useActiveSection } from '../../hooks/useActiveSection';

const NAV = [
  { label: 'WORK', id: 'work' },
  { label: 'ABOUT ME', id: 'about' },
  { label: 'GET IN TOUCH', id: 'contact' },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === '/';
  const active = useActiveSection(onHome ? NAV.map(n => n.id) : []);

  const go = (id: string) => {
    if (!onHome) {
      navigate('/');
      setTimeout(() => scrollToSection(id), 120);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/70 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Brand Name */}
        <Link to="/" className="text-[10px] md:text-sm font-medium tracking-[0.2em] uppercase hover:text-muted transition-colors shrink-0">
          {siteConfig.name}
        </Link>
        
        {/* Horizontal Navigation (Always visible) */}
        <nav className="flex items-center gap-3 md:gap-10">
          {NAV.map(n => (
            <button 
              key={n.id} 
              onClick={() => go(n.id)}
              className={`text-[9px] md:text-[11px] tracking-[0.12em] md:tracking-[0.18em] uppercase transition-colors duration-300 relative whitespace-nowrap ${
                active === n.id ? 'text-foreground' : 'text-muted hover:text-foreground'
              }`}
            >
              {n.label}
              {active === n.id && (
                <motion.span 
                  layoutId="navdot" 
                  className="absolute -bottom-2 left-0 right-0 h-px bg-foreground" 
                />
              )}
            </button>
          ))}
        </nav>
        
      </div>
    </header>
  );
}