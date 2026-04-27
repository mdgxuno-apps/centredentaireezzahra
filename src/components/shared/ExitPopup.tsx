import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift } from 'lucide-react';

export function ExitPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // Show when cursor leaves through the top of the window
      if (e.clientY <= 0 && !sessionStorage.getItem('exitPopupShown')) {
        setIsVisible(true);
        sessionStorage.setItem('exitPopupShown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsVisible(false)}
          className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl"
        >
          <div className="bg-gradient-to-r from-accent-light to-accent border-b border-white p-6 text-center relative">
            <button
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-primary" />
            </button>
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Gift className="w-8 h-8 text-accent" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-primary mb-1">Ne partez pas si vite !</h3>
            <p className="text-primary/80 font-medium">Nous avons une surprise pour vous.</p>
          </div>
          
          <div className="p-8 text-center space-y-6">
            <p className="text-gray-600">
              Profitez d'une <strong className="text-primary">consultation initiale gratuite</strong> pour votre premier rendez-vous, que ce soit pour des soins dentaires ou esthétiques.
            </p>

            <a
              href="#contact"
              onClick={() => setIsVisible(false)}
              className="block w-full py-4 bg-primary text-white rounded-xl font-semibold transform transition hover:bg-primary-light hover:-translate-y-1 hover:shadow-lg"
            >
              Je profite de l'offre
            </a>
            
            <button
              onClick={() => setIsVisible(false)}
              className="text-sm text-gray-400 hover:text-gray-600 underline underline-offset-2"
            >
              Non merci, je continue ma visite
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
