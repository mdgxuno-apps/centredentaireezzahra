import { Instagram, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 text-white border-t-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#home" className="flex flex-col mb-6">
              <span className="text-2xl font-bold tracking-tight text-white">Centre Dentaire</span>
              <span className="text-accent font-serif italic text-lg">Ezzahra</span>
            </a>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              L'excellence médicale et esthétique à Casablanca. Deux spécialistes dédiés à la beauté de votre sourire et de votre visage.
            </p>
            <a href="https://instagram.com/centre_dentaire_ezzahra" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors">
              <Instagram className="w-5 h-5" />
              <span className="text-sm font-medium">@centre_dentaire_ezzahra</span>
            </a>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Lien Rapides</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-gray-300 hover:text-accent transition-colors text-sm">Accueil</a></li>
              <li><a href="#services" className="text-gray-300 hover:text-accent transition-colors text-sm">Nos Services</a></li>
              <li><a href="#doctors" className="text-gray-300 hover:text-accent transition-colors text-sm">L'Équipe Médicale</a></li>
              <li><a href="#gallery" className="text-gray-300 hover:text-accent transition-colors text-sm">Galerie Sourires</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-accent transition-colors text-sm">Prendre Rendez-vous</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Nos Spécialités</h4>
            <ul className="space-y-4">
              <li className="text-gray-300 text-sm">Implantologie Dentaire</li>
              <li className="text-gray-300 text-sm">Orthodontie</li>
              <li className="text-gray-300 text-sm">Blanchiment Dentaire</li>
              <li className="text-gray-300 text-sm">Injections Acide Hyaluronique</li>
              <li className="text-gray-300 text-sm">Botox & Traitements Anti-âge</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact</h4>
            <div className="space-y-4">
              <p className="flex items-start gap-3 text-sm text-gray-300">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>Casablanca, Maroc</span>
              </p>
              <p className="flex items-start gap-3 text-sm text-gray-300">
                <span className="w-5 h-5 flex items-center justify-center text-accent shrink-0 font-bold">T</span>
                <span className="flex flex-col">
                  <a href="tel:+212643273708" className="hover:text-accent transition-colors">0643 273 708</a>
                  <a href="tel:+212520512001" className="hover:text-accent transition-colors mt-1">0520 512 001</a>
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Centre Dentaire Ezzahra. Tous droits réservés.
          </p>
          <p className="text-xs text-gray-400">
            Dr Youssef EL QUARS & Dr Imane
          </p>
        </div>
      </div>
    </footer>
  );
}
