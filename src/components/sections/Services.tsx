import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Activity, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Services() {
  const [activeTab, setActiveTab] = useState<'all' | 'dental' | 'aesthetic'>('all');

  const services = [
    {
      id: 1,
      category: 'dental',
      title: 'Dentisterie Générale',
      description: 'Examens de routine, détartrage, et soins préventifs pour une santé bucco-dentaire optimale.',
      icon: Activity,
    },
    {
      id: 2,
      category: 'dental',
      title: 'Implantologie',
      description: 'Remplacement de dents manquantes par des implants en titane haut de gamme pour une fonctionnalité parfaite.',
      icon: CheckCircle2,
    },
    {
      id: 3,
      category: 'dental',
      title: 'Orthodontie',
      description: 'Alignement dentaire esthétique et fonctionnel pour enfants et adultes (Gouttières, bagues).',
      icon: Sparkles,
    },
    {
      id: 4,
      category: 'aesthetic',
      title: 'Esthétique Dentaire',
      description: 'Blanchiment dentaire professionnel, facettes, et design du sourire (Hollywood Smile).',
      icon: Sparkles,
    },
    {
      id: 5,
      category: 'aesthetic',
      title: 'Lip Fillers',
      description: "Repulpage et hydratation des lèvres à l'acide hyaluronique pour un rendu naturel.",
      icon: CheckCircle2,
    },
    {
      id: 6,
      category: 'aesthetic',
      title: 'Traitement Botox',
      description: "Lissage des rides d'expression et prévention du vieillissement cutané.",
      icon: Activity,
    }
  ];

  const filteredServices = services.filter(s => activeTab === 'all' || s.category === activeTab);

  return (
    <section id="services" className="py-24 bg-dental">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent uppercase mb-3">Expertise Complète</h2>
          <h3 className="text-4xl md:text-5xl font-semibold text-primary tracking-tight">Nos Soins & Traitements</h3>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white/60 backdrop-blur-md border border-gray-200 rounded-full p-1 shadow-sm">
            {[
              { id: 'all', label: 'Tous les soins' },
              { id: 'dental', label: 'Dentisterie' },
              { id: 'aesthetic', label: 'Esthétique Médicale' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  'px-6 py-2.5 rounded-full text-sm font-semibold transition-all',
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-600 hover:text-primary'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-8 rounded-[24px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-gray-100 group"
              >
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center mb-6",
                  service.category === 'dental' ? 'bg-primary/10 text-primary' : 'bg-accent/20 text-accent'
                )}>
                  <service.icon className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-semibold text-primary mb-3 group-hover:text-accent transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
