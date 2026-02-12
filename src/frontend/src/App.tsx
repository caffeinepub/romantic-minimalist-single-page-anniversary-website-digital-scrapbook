import HeroSection from './components/sections/HeroSection';
import ValentineMessageSection from './components/sections/ValentineMessageSection';
import TimelineSection from './components/sections/TimelineSection';
import DeepConnectionSection from './components/sections/DeepConnectionSection';
import GallerySection from './components/sections/GallerySection';
import FooterCountdownSection from './components/sections/FooterCountdownSection';
import FloatingHearts from './components/effects/FloatingHearts';

function App() {
  return (
    <div className="relative min-h-screen bg-cream">
      <FloatingHearts />
      <HeroSection />
      <ValentineMessageSection />
      <TimelineSection />
      <DeepConnectionSection />
      <GallerySection />
      <FooterCountdownSection />
    </div>
  );
}

export default App;
