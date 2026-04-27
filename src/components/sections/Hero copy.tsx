import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import hero from "../../assets/images/hero1.avif";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dental"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-primary/20 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10" />
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src={hero} // Using the horizontal reception image
            alt="Réception Centre Dentaire Ezzahra"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-24 pb-12 w-full text-center lg:text-left">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl bg-white/10 backdrop-blur-md p-8 rounded-[40px] border border-white/20 shadow-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/40 mb-6">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-sm font-medium tracking-wide text-primary uppercase">
                Dentisterie & Esthétique Médicale
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-primary leading-[1.1] mb-6 tracking-tight">
              L'excellence pour <br />
              <span className="font-serif italic font-normal text-accent text-gradient">
                votre sourire
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed font-body">
              Découvrez une approche unique combinant soins dentaires de pointe
              et esthétique faciale au cœur de Casablanca.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href="#contact"
                className="bg-primary text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-primary-light transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Consultation Dentaire
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="bg-accent text-white px-8 py-4 rounded-full text-base font-semibold hover:bg-accent-light hover:text-primary transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                Soins Esthétiques
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex items-center gap-6 text-sm font-medium text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Urgences acceptées
              </div>
              <div className="hidden sm:block w-px h-4 bg-gray-300" />
              <div className="hidden sm:block">Casablanca, Maroc</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
