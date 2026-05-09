import { useRef } from "react";
import { motion } from "motion/react";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -400, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 400, behavior: 'smooth' });
    }
  };

  const testimonials = [
    {
      quote: "The AI paper analysis saved us almost 40 hours a week for our mock tests. Our students get immediate, detailed feedback.",
      author: "Dr. A. Sharma",
      title: "Director, Target Academy",
      initials: "AS"
    },
    {
      quote: "Transitioning to Gyaanverse was seamless. It replaced Zoom, our payment gateway, and our CRM. Everything just works.",
      author: "Priya V.",
      title: "Founder, Zenith Coaching",
      initials: "PV",
      dark: true
    },
    {
      quote: "VOD storage natively integrated means no more messing around with unlisted YouTube links. Our IP is finally secure.",
      author: "Rohan K.",
      title: "Head of Operations, Elite Ed",
      initials: "RK"
    },
    {
      quote: "Their objective test engine allows us to simulate the exact environment of competitive exams. A game changer.",
      author: "Kavita S.",
      title: "Academic Head, Success Point",
      initials: "KS"
    },
    {
      quote: "The automated fee collection and payroll CRM paid for the platform in the first month just by reducing overhead errors.",
      author: "Vikram R.",
      title: "CEO, Matrix Classes",
      initials: "VR",
      dark: true
    }
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 md:mb-16 flex flex-col md:flex-row items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tighter text-zinc-950 mb-4">
            {t('testimonials.trusted_by')} <span className="text-brand-600 italic font-serif">500+</span> {t('testimonials.institutions')}
          </h2>
          <p className="text-lg text-zinc-500">
            {t('testimonials.desc')}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={scrollLeft}
            className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 hover:border-zinc-300 transition-colors text-zinc-600"
            aria-label="Previous Testimonial"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={scrollRight}
            className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 hover:border-zinc-300 transition-colors text-zinc-600"
            aria-label="Next Testimonial"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative w-full max-w-7xl mx-auto pl-6 md:pl-12">
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-8 pr-6 md:pr-12"
        >
          {testimonials.map((item, i) => (
            <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, margin: "-50px" }}
               transition={{ duration: 0.5, delay: i * 0.1 }}
               className={`snap-center shrink-0 w-[85vw] md:w-[400px] p-6 md:p-8 rounded-3xl border flex flex-col justify-between ${item.dark ? "bg-zinc-950 text-white border-zinc-800" : "bg-zinc-50 text-zinc-950 border-zinc-200"}`}
            >
              <div>
                <div className="flex items-center gap-1 mb-8">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-4 h-4 fill-brand-500 text-brand-500`} />
                  ))}
                </div>
                <p className={`text-lg font-serif italic mb-8 leading-relaxed ${item.dark ? "text-zinc-300" : "text-zinc-600"}`}>
                  "{item.quote}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm ${item.dark ? "bg-zinc-800 text-zinc-300" : "bg-white border border-zinc-200 text-zinc-600"}`}>
                  {item.initials}
                </div>
                <div>
                  <div className="font-bold text-sm">{item.author}</div>
                  <div className={`text-xs ${item.dark ? "text-zinc-500" : "text-zinc-400"}`}>{item.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
