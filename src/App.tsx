import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { VisitSection } from './components/VisitSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Lightbox } from './components/Lightbox';

const PRINTED_MENU_SLIDES = [
  {
    src: '/images/printed-menu.webp?v=2',
    alt: 'Original printed menu photograph for Bel-ami Franco-Pondicherrian Café',
    caption:
      'Original printed menu card showing Entrées, Plats, Plaisirs Sucrées, split-shift hours, and Instagram @belami_pondichery.',
    label: 'Printed Menu',
  },
];

export function App() {
  const [menuPhotoIndex, setMenuPhotoIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#2B211A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#465B3A] focus:text-[#FAF6EE] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <AboutSection />
        <MenuSection onOpenPrintedMenu={() => setMenuPhotoIndex(0)} />
        <GallerySection />
        <ReviewsSection />
        <VisitSection />
        <ContactSection />
      </main>

      <Footer />

      <Lightbox
        slides={PRINTED_MENU_SLIDES}
        index={menuPhotoIndex}
        onClose={() => setMenuPhotoIndex(null)}
        onChangeIndex={setMenuPhotoIndex}
      />
    </div>
  );
}

export default App;
