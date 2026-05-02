import { motion } from "motion/react";
import { 
  GraduationCap, 
  BookOpen, 
  Library, 
  Microscope, 
  Atom, 
  Globe 
} from "lucide-react";

const institutions = [
  { name: "Target Academy", icon: GraduationCap },
  { name: "Zenith Coaching", icon: BookOpen },
  { name: "Elite Ed", icon: Library },
  { name: "Science Prep", icon: Microscope },
  { name: "Quantum Classes", icon: Atom },
  { name: "Global Scholars", icon: Globe },
];

export default function TrustBadges() {
  return (
    <section className="py-16 md:py-24 border-t border-zinc-100 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <p className="text-center text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-10">
          Powering the next generation of online education
        </p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-20 md:gap-y-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {institutions.map((inst, i) => {
            const Icon = inst.icon;
            return (
              <motion.div
                key={inst.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-3 text-zinc-900 group"
              >
                <Icon className="w-6 h-6 md:w-8 md:h-8" strokeWidth={1.5} />
                <span className="font-bold text-lg md:text-xl tracking-tight leading-none group-hover:text-brand-600 transition-colors">
                  {inst.name}.
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
