import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Doctors } from './components/sections/Doctors';
import { Services } from './components/sections/Services';
import { Gallery } from './components/sections/Gallery';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';
import { FloatingWhatsApp } from './components/shared/FloatingWhatsApp';
import { ExitPopup } from './components/shared/ExitPopup';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Doctors />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      
      <FloatingWhatsApp />
      <ExitPopup />
    </div>
  );
}
