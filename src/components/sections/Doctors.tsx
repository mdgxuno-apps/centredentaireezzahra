import { motion } from "motion/react";
import dr_youssef from "../../assets/images/Dr_YoussefELQUARS.webp";
import dr_imane from "../../assets/images/Dr_ImaneELQUARS.webp";

export function Doctors() {
  // const doctors = [
  //   {
  //     name: 'Dr Youssef EL QUARS',
  //     title: 'Médecin dentiste spécialisé',
  //     description: "Expert en dentisterie générale et spécialisée. Dr Youssef s'engage à vous offrir des soins dentaires sans douleur avec les dernières technologies, de l'implantologie à l'orthodontie.",
  //     specialties: ['Implantologie', 'Orthodontie', 'Soins Dentaires'],
  //     image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1964&auto=format&fit=crop', // Male doctor placeholder
  //     color: 'bg-primary/5'
  //   },
  //   {
  //     name: 'Dr Imane',
  //     title: 'Chirurgien-dentiste & Esthétique',
  //     description: "Spécialiste de la beauté du sourire et du visage. Dr Imane allie expertise dentaire et esthétique médicale pour sublimer votre harmonie faciale.",
  //     specialties: ['Esthétique Dentaire', 'Lip Filler', 'Botox'],
  //     image: 'https://images.unsplash.com/photo-1594824436951-7f12aaed19afa?q=80&w=1987&auto=format&fit=crop', // Female doctor placeholder
  //     color: 'bg-accent/10'
  //   }
  // ];
  const doctors = [
    {
      name: "Dr Youssef EL QUARS",
      title: "Médecin dentiste spécialisé",
      description:
        "Expert en dentisterie générale et spécialisée. Dr Youssef s'engage à vous offrir des soins dentaires sans douleur avec les dernières technologies, de l'implantologie à l'orthodontie.",
      specialties: ["Implantologie", "Orthodontie", "Soins Dentaires"],
      image: dr_youssef, // Male doctor placeholder
      color: "bg-primary/5",
    },
    {
      name: "Dr Imane EL QUARS",
      title: "Chirurgien-dentiste & Esthétique",
      description:
        "Spécialiste de la beauté du sourire et du visage. Dr Imane allie expertise dentaire et esthétique médicale pour sublimer votre harmonie faciale.",
      specialties: ["Esthétique Dentaire", "Lip Filler", "Botox"],
      image: dr_imane, // Female doctor placeholder
      color: "bg-accent/10",
    },
  ];

  return (
    <section id="doctors" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold tracking-widest text-accent uppercase mb-3">
            Deux Experts, Une Vision
          </h2>
          <h3 className="text-4xl md:text-5xl font-semibold text-primary tracking-tight">
            Notre Équipe Médicale
          </h3>
          <p className="mt-6 text-lg text-gray-600">
            La synergie parfaite entre santé fonctionnelle et excellence
            esthétique, réunie sous un même toit pour vous.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {doctors.map((doc, idx) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className={`rounded-[2rem] overflow-hidden ${doc.color} p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center md:items-start`}
            >
              <div className="w-48 h-48 sm:w-56 sm:h-56 shrink-0 rounded-[1.5rem] overflow-hidden drop-shadow-xl">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center text-center md:text-left">
                <h4 className="text-2xl font-semibold text-primary mb-1">
                  {doc.name}
                </h4>
                <p className="text-accent font-serif italic text-lg mb-4">
                  {doc.title}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {doc.description}
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {doc.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="bg-white px-3 py-1 rounded-full text-xs font-semibold text-primary shadow-sm border border-black/5"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
