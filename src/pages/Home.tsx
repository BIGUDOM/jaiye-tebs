// import { useDocumentTitle } from '../hooks/useDocumentTitle';
import HeroSection from '../components/sections/HeroSection';
import PortfolioSection from '../components/sections/PortfolioSection';
import PhotographySection from '../components/sections/PhotographySection';
import ServicesSection from '../components/sections/ServicesSection';
import ProcessSection from '../components/sections/ProcessSection';
import SkillsSection from '../components/sections/SkillsSection';
import AboutSection from '../components/sections/AboutSection';
import BlackWhiteFeature from '../components/sections/BlackWhiteFeature';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
//   useDocumentTitle('Architectural Visualization Artist');
  return (
    <>
      <HeroSection />
      <PortfolioSection />        {/* commissioned + personal */}
      <PhotographySection />
      <ServicesSection />         {/* inserted bridge */}
      <ProcessSection />          {/* inserted bridge */}
      <SkillsSection />           {/* inserted bridge */}
      <AboutSection />            {/* scroll text + video + why + resume */}
      <BlackWhiteFeature />
      <ContactSection />
    </>
  );
}