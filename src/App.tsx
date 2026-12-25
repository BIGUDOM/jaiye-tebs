import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLenis } from './hooks/useLenis';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Project from './pages/Project';
import Photography from './pages/Photography';
import PageTransition from './components/layout/PageTransition'; 

function AnimatedRoutes() {
  const location = useLocation();
  useLenis(); // Initialize smooth scrolling globally

  return (
    <AnimatePresence mode="wait">
      

<PageTransition>
  <Routes location={location}>
    <Route path="/" element={<Layout><Home /></Layout>} />
    <Route path="/project/:slug" element={<Layout><Project /></Layout>} />
<Route path="/photography/:slug" element={<Layout><Photography /></Layout>} />
    <Route path="*" element={<Layout><div className="min-h-screen flex items-center justify-center text-muted">404 - Page Not Found</div></Layout>} />
  </Routes>
</PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}