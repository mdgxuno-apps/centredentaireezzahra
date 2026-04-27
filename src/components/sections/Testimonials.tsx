import { Star } from 'lucide-react';
import { motion } from 'motion/react';

export function Testimonials() {
  const reviews = [
    {
      name: "Sofia M.",
      text: "Un service incroyable. J'ai fait mes facettes chez Dr Imane et le résultat est juste wow. Très douce et à l'écoute.",
      doctor: "Dr Imane",
    },
    {
      name: "Karim L.",
      text: "J'avais une phobie des dentistes avant de venir ici. Dr Youssef a su me rassurer, l'extraction de dent de sagesse s'est passée sans aucune douleur. Je recommande vivement.",
      doctor: "Dr Youssef",
    },
    {
      name: "Leila A.",
      text: "Le centre est magnifique et très propre. J'ai effectué mon traitement botox avec Dr Imane, le résultat est hyper naturel. Un grand merci !",
      doctor: "Dr Imane",
    }
  ];

  return (
    <section className="py-24 bg-white/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent uppercase mb-3">Témoignages</h2>
          <h3 className="text-4xl md:text-5xl font-semibold text-primary tracking-tight">Ce que nos patients disent</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-[24px] shadow-sm border border-gray-100 flex flex-col items-center text-center"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 flex-grow italic">"{r.text}"</p>
              <div>
                <p className="font-semibold text-primary text-sm uppercase tracking-wide">{r.name}</p>
                <p className="text-xs text-accent mt-1">Soin avec {r.doctor}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
