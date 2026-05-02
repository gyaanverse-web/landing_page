import { motion } from "motion/react";
import { Users, Video, CreditCard, BrainCircuit, BarChart3, ShieldCheck } from "lucide-react";

const features = [
  {
    title: "Live Classes & VOD Hosting",
    description: "High-definition streaming with zero lag, plus secure VOD storage for past sessions.",
    icon: Video,
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "AI Paper Analysis",
    description: "Automated grading and deep insights for subjective and objective testing.",
    icon: BrainCircuit,
    className: "md:col-span-1 md:row-span-2 bg-zinc-950 text-white",
    iconClassName: "text-brand-400",
  },
  {
    title: "Teacher & Student CRM",
    description: "Manage attendance, schedules, and performance from a single centralized hub.",
    icon: Users,
    className: "md:col-span-1",
  },
  {
    title: "Integrated Transactions",
    description: "Automate fee collections, invoices, and payment reminders effortlessly.",
    icon: CreditCard,
    className: "md:col-span-1",
  },
  {
    title: "Advanced Analytics",
    description: "Predictive insights on student performance and institutional growth.",
    icon: BarChart3,
    className: "md:col-span-1",
  },
  {
    title: "Bank-Grade Security",
    description: "Your data and intellectual property are encrypted and strictly protected.",
    icon: ShieldCheck,
    className: "md:col-span-1 bg-brand-50 border-brand-100",
    iconClassName: "text-brand-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-3">Platform Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-950 leading-[1.1]">
            Everything a modern institution needs to <span className="text-brand-600 italic font-serif">scale.</span>
          </h3>
        </div>
        <p className="text-lg text-zinc-500 max-w-sm">
          Stop juggling multiple tools. Gyanverse unifies your entire educational ecosystem under one unified dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[240px] gap-4">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          const isDark = feature.className.includes("bg-zinc-950");
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              key={feature.title}
              className={`rounded-3xl p-6 md:p-8 border border-zinc-200 flex flex-col justify-between relative overflow-hidden ${feature.className}`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center relative z-10 ${
                  isDark ? "bg-white/10" : "bg-white shadow-sm border border-zinc-100"
                }`}
              >
                <Icon className={`w-6 h-6 ${feature.iconClassName || (isDark ? "text-white" : "text-zinc-700")}`} />
              </div>

              {feature.title === "Live Classes & VOD Hosting" && (
                <div className="absolute top-8 right-8 bottom-32 left-32 md:left-48 bg-zinc-900 rounded-2xl border border-zinc-200/20 shadow-xl shadow-zinc-900/10 overflow-hidden hidden sm:flex flex-col">
                  {/* Video Mockup Header */}
                  <div className="h-10 bg-zinc-800/80 backdrop-blur-md px-4 flex items-center justify-between border-b border-zinc-700/50">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                       <span className="text-[10px] font-bold text-white tracking-wider uppercase">Live</span>
                    </div>
                    <div className="flex gap-1.5">
                      <div className="w-6 h-4 rounded bg-zinc-700/50" />
                      <div className="w-6 h-4 rounded bg-zinc-700/50" />
                    </div>
                  </div>
                  {/* Video Player Area */}
                  <div className="flex-1 relative flex items-center justify-center bg-zinc-900 cursor-pointer group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 to-purple-600/20" />
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg border border-white/10">
                      <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                    </div>
                    {/* Fake progress bar */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                      <div className="text-[10px] text-zinc-400 font-medium font-mono">1:04:22</div>
                      <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 w-1/3" />
                      </div>
                      <div className="text-[10px] text-zinc-400 font-medium font-mono">-45:11</div>
                    </div>
                  </div>
                </div>
              )}

              <div className="relative z-10">
                <h4 className={`text-xl font-bold tracking-tight mb-2 ${isDark ? "text-white" : "text-zinc-900"}`}>
                  {feature.title}
                </h4>
                <p className={`${isDark ? "text-zinc-400" : "text-zinc-500"} leading-relaxed max-w-sm`}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
