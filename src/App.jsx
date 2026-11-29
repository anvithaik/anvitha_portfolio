import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TechStackSection from './components/TechStackSection';
import RoadmapSection from './components/RoadmapSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import ContactAndFooter from './components/ContactAndFooter';
import PlaceholderModal from './components/PlaceholderModal';
import { ScrollProgressBar } from './components/MotionPrimitives';

export default function App() {
  const [modalInfo, setModalInfo] = useState(null);

  const handlePlaceholderAction = (title, message) => {
    setModalInfo({ title, message });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-clip bg-[#060608] text-zinc-100">
        <ScrollProgressBar />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <TechStackSection />
          <RoadmapSection />
          <ProjectsSection onPlaceholderAction={handlePlaceholderAction} />
          <TimelineSection />
          <ContactAndFooter onPlaceholderAction={handlePlaceholderAction} />
        </main>

        <PlaceholderModal
          modalInfo={modalInfo}
          onClose={() => setModalInfo(null)}
        />
      </div>
    </MotionConfig>
  );
}
