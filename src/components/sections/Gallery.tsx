import { motion } from "motion/react";
import Restauration_Dentaire from "../../assets/images/Restauration_Dentaire.webp";
import Harmonisation_Faciale from "../../assets/images/Harmonisation_Faciale.webp";
import Implantologie from "../../assets/images/Implantologie.webp";
import Sourire_Hollywoodien from "../../assets/images/Sourire_Hollywoodien.webp";

export function Gallery() {
  // const cases = [
  //   {
  //     type: "dental",
  //     title: "Restauration Dentaire",
  //     image:
  //       "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
  //   },
  //   {
  //     type: "aesthetic",
  //     title: "Harmonisation Faciale",
  //     image:
  //       "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop",
  //   },
  //   {
  //     type: "dental",
  //     title: "Implantologie",
  //     image:
  //       "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
  //   },
  //   {
  //     type: "aesthetic",
  //     title: "Sourire Hollywoodien",
  //     image:
  //       "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=800&auto=format&fit=crop",
  //   },
  // ];
  const cases = [
    {
      type: "dental",
      title: "Restauration Dentaire",
      image: Restauration_Dentaire,
    },
    {
      type: "aesthetic",
      title: "Harmonisation Faciale",
      image: Harmonisation_Faciale,
    },
    {
      type: "dental",
      title: "Implantologie",
      image: Implantologie,
    },
    {
      type: "aesthetic",
      title: "Sourire Hollywoodien",
      image: Sourire_Hollywoodien,
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-aesthetic relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-xs font-bold tracking-widest text-accent uppercase mb-3">
              Notre Savoir-Faire
            </h2>
            <h3 className="text-4xl md:text-5xl font-semibold text-primary tracking-tight">
              Avant / Après
            </h3>
          </div>
          <p className="text-gray-600 max-w-md md:text-right">
            Découvrez comment nous avons transformé le sourire et la confiance
            de nos patients. Pointez votre souris pour voir les détails.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative aspect-[4/5] rounded-[24px] overflow-hidden group shadow-sm bg-gray-200"
            >
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="text-accent text-xs font-bold uppercase tracking-wider mb-2">
                  {c.type === "dental" ? "Dentaire" : "Esthétique"}
                </span>
                <h4 className="text-white text-xl font-medium font-serif italic">
                  {c.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
