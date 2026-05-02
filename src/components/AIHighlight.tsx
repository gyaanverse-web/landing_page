import { motion } from "motion/react";
import { CheckCircle2, ChevronRight } from "lucide-react";

export default function AIHighlight() {
  return (
    <section id="ai" aria-labelledby="ai-heading" className="py-16 md:py-24 bg-zinc-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 id="ai-heading" className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-300 mb-3">AI Subjective Paper Analysis</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tighter leading-[1.1] mb-6 text-zinc-100">
              Upload solutions. Find <span className="text-zinc-300 italic font-serif">exact mistakes.</span>
            </h3>
            <p className="text-zinc-300 text-lg mb-8 leading-relaxed">
              Students can simply scan or upload their handwritten solutions. Our AI breaks down the working step-by-step, identifies the exact conceptual or calculation errors, and provides the correct methodology along with multiple alternative solutions.
            </p>
            
            <ul className="space-y-4 mb-10" aria-label="Key features of AI Analysis">
              {['Scan or upload handwritten step-by-step solutions', 'Pinpoint exact mistakes in any intermediate step', 'Generates correct methods and alternative solutions', 'Instant, detailed feedback for personalized learning'].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-200">
                  <CheckCircle2 className="w-6 h-6 text-brand-300 flex-shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button 
              aria-label="Read the detailed AI whitepaper"
              className="flex items-center gap-2 text-brand-300 font-semibold tracking-wide uppercase text-sm hover:text-brand-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-300 rounded-sm transition-colors"
            >
              Read the AI Whitepaper <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
            aria-label="Example AI Paper Analysis"
          >
            <div className="absolute inset-0 bg-brand-500/20 blur-[100px] rounded-full" aria-hidden="true" />
            <div className="relative bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-zinc-800">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center font-bold text-rose-300">
                    6/10
                  </div>
                  <div>
                    <div className="text-sm font-bold text-zinc-200">Student: Rahul S.</div>
                    <div className="text-xs text-zinc-400">Calculus Mid-Term (Scanned)</div>
                  </div>
                </div>
                <div className="text-[10px] font-bold tracking-[0.2em] px-3 py-1 bg-green-500/10 text-green-300 rounded-full border border-green-500/20 uppercase">
                  Evaluated
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-zinc-700 bg-zinc-950/50">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.2em]">Scanned Upload</div>
                  </div>
                  <p className="text-sm text-zinc-200 font-serif italic leading-loose">
                    Step 1: ∫ x sin(x) dx <br />
                    <span className="text-rose-300 border-b border-rose-300/50 pb-0.5">Step 2: = -x cos(x) - ∫ cos(x) dx</span> <br />
                    Step 3: = -x cos(x) - sin(x) + C
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-rose-500/40 bg-rose-500/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-rose-500" aria-hidden="true" />
                  <div className="flex items-center gap-2 mb-2">
                    <div className="text-[10px] text-rose-300 uppercase font-bold tracking-[0.2em]">Exact Mistake Identified</div>
                  </div>
                  <p className="text-sm text-rose-100">In Step 2, using integration by parts (uv - ∫vdu), you missed the negative sign from v = -cos(x). It should be + ∫ cos(x) dx.</p>
                </div>

                <div className="p-4 rounded-xl border border-brand-500/40 bg-brand-500/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-brand-500" aria-hidden="true" />
                  <div className="flex items-center gap-2 mb-2">
                    <SparklesIcon className="w-4 h-4 text-brand-300" aria-hidden="true" />
                    <div className="text-[10px] text-brand-300 uppercase font-bold tracking-[0.2em]">Alternative Solution</div>
                  </div>
                  <p className="text-sm text-brand-100">
                    Calculated correct answer: -x cos(x) + sin(x) + C. <br/>
                    <span className="opacity-90 mt-1 block">Tip: You can also solve this faster using the DI method (tabular integration).</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SparklesIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
    </svg>
  );
}
