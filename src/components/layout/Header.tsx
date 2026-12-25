import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { siteConfig } from '../../data/site';
import { scrollToSection } from '../../lib/smoothScroll';
import { useActiveSection } from '../../hooks/useActiveSection';

const NAV = [
  { label: 'WORK', id: 'work' },
  { label: 'ABOUT ME', id: 'about' },
  { label: 'GET IN TOUCH', id: 'contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === '/';
  const active = useActiveSection(onHome ? NAV.map(n => n.id) : []);

  const go = (id: string) => {
    setOpen(false);
    if (!onHome) { navigate('/'); setTimeout(() => scrollToSection(id), 120); }
    else scrollToSection(id);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-background/70 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="text-xs md:text-sm font-medium tracking-[0.2em] uppercase hover:text-muted transition-colors">
          {siteConfig.name}
        </Link>
        <nav className="hidden md:flex items-center gap-10">
          {NAV.map(n => (
            <button key={n.id} onClick={() => go(n.id)}
              className={`text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 relative ${active === n.id ? 'text-foreground' : 'text-muted hover:text-foreground'}`}>
              {n.label}
              {active === n.id && <motion.span layoutId="navdot" className="absolute -bottom-2 left-0 right-0 h-px bg-foreground" />}
            </button>
          ))}
        </nav>
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <div className="space-y-1.5">
            <span className={`block w-6 h-px bg-foreground transition-transform duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
            <span className={`block w-6 h-px bg-foreground transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px bg-foreground transition-transform duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </div>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-background border-b border-border">
            <div className="flex flex-col p-6 gap-6">
              {NAV.map(n => (
                <button key={n.id} onClick={() => go(n.id)} className="text-left text-2xl font-light tracking-wide text-foreground/90 hover:text-muted">
                  {n.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}