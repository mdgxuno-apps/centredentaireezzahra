import React, { useState } from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    doctor: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Merci de nous avoir contacté. Nous vous rappellerons dans les plus brefs délais.');
    setFormData({ name: '', phone: '', doctor: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div>
            <h2 className="text-xs font-bold tracking-widest text-accent uppercase mb-3">Contact</h2>
            <h3 className="text-4xl md:text-5xl font-semibold text-primary tracking-tight mb-6">Prendre Rendez-vous</h3>
            <p className="text-gray-600 mb-10 text-lg">
              Prêt(e) à révéler votre meilleur sourire ? Contactez-nous pour planifier votre consultation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6 bg-dental p-8 rounded-[32px]">
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Nom Complet</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Téléphone</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                  placeholder="06 XX XX XX XX"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Motif de consultation</label>
                <select
                  value={formData.doctor}
                  onChange={e => setFormData({...formData, doctor: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                >
                  <option value="">Sélectionnez un spécialiste</option>
                  <option value="youssef">Dr Youssef - Dentaire Général / Implants</option>
                  <option value="imane">Dr Imane - Esthétique / Botox / Fillers</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Message (Optionnel)</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                  placeholder="Comment pouvons-nous vous aider ?"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-light text-white font-semibold py-4 rounded-xl transition-colors shadow-md"
              >
                Demander un Rendez-vous
              </button>
            </form>
          </div>

          <div className="space-y-10 lg:pl-10">
            <div>
              <h4 className="text-2xl font-semibold text-primary mb-6">Informations Pratiques</h4>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-primary">Adresse</h5>
                    <p className="text-gray-600 mt-1">Casablanca, Maroc<br/>(Voir carte pour l'itinéraire précis)</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-primary">Téléphone</h5>
                    <div className="mt-1 flex flex-col gap-1">
                      <a href="tel:+212643273708" className="text-gray-600 hover:text-accent font-medium">0643 273 708</a>
                      <a href="tel:+212520512001" className="text-gray-600 hover:text-accent font-medium">0520 512 001</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-primary">Horaires d'Ouverture</h5>
                    <p className="text-gray-600 mt-1">Lundi - Vendredi: 09:00 - 19:00<br/>Samedi: 09:00 - 14:00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[300px] rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11516.331445763528!2d-7.6253456!3d33.589886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzIzLjYiTiA3wrAzNyczMS4yIlc!5e0!3m2!1sfr!2sma!4v1700000000000!5m2!1sfr!2sma" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Centre Dentaire Ezzahra"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
