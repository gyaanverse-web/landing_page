import { motion } from "motion/react";
import { TrendingUp, AlertCircle, Sparkles, CheckCircle2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useTranslation } from "react-i18next";

const data = [
  { name: 'Week 1', physics: 75, maths: 82 },
  { name: 'Week 2', physics: 78, maths: 80 },
  { name: 'Week 3', physics: 85, maths: 86 },
  { name: 'Week 4', physics: 82, maths: 90 },
  { name: 'Week 5', physics: 88, maths: 92 },
  { name: 'Week 6', physics: 92, maths: 88 },
];

export default function StudentDashboardPreview() {
  const { t } = useTranslation();
  return (
    <section className="py-16 md:py-24 bg-white border-zinc-100 overflow-hidden relative">
      <div className="absolute inset-0 bg-zinc-50/50 skew-y-[-2deg] origin-top-left -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-end justify-between mb-10 md:mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-600 mb-3">{t('student.badge')}</h2>
            <h3 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-950 leading-[1.1]">
               {t('student.title_pt1')} <span className="text-brand-600 italic font-serif">{t('student.title_pt2')}</span> {t('student.title_pt3')}
            </h3>
          </div>
          <p className="text-lg text-zinc-500 max-w-sm">
            {t('student.desc')}
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Dashboard Container */}
          <div className="bg-zinc-50 rounded-[2rem] border border-zinc-200 overflow-hidden shadow-2xl shadow-zinc-200/50 flex flex-col md:flex-row relative">
            
            {/* Sidebar (Mock) */}
            <div className="hidden md:flex w-56 bg-zinc-100/50 border-r border-zinc-200 p-6 flex-col">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 rounded-xl bg-zinc-900 text-white flex items-center justify-center font-bold text-xs shadow-sm">J</div>
                <div className="font-bold text-sm tracking-tight text-zinc-900">John's Portal</div>
              </div>
              <div className="space-y-1">
                {['Overview', 'Courses', 'Assignments', 'Analytics', 'Settings'].map((item, i) => (
                  <div key={item} className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${i === 0 ? 'bg-white shadow-sm border border-zinc-200 text-zinc-900' : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'}`}>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-5 md:p-10 bg-white">
              <div className="flex justify-between items-end mb-10 pb-6 border-b border-zinc-100">
                <div>
                  <h4 className="text-2xl font-bold tracking-tighter text-zinc-900 mb-2">Welcome back, John.</h4>
                  <p className="text-sm font-semibold text-zinc-500">Here's your latest performance summary.</p>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1">Overall Rank</div>
                  <div className="text-2xl font-bold text-zinc-900">12<span className="text-zinc-400 text-sm"> / 150</span></div>
                </div>
              </div>

              {/* Grid Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Progress / Stats */}
                <div className="lg:col-span-2 grid grid-cols-2 gap-4">
                  <div className="bg-zinc-50/50 p-6 rounded-2xl border border-zinc-100 flex flex-col justify-between">
                    <div className="w-10 h-10 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center mb-6">
                      <TrendingUp className="w-5 h-5 text-brand-600" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-2">Avg Score</div>
                      <div className="text-4xl font-black tracking-tighter text-zinc-900">86.4%</div>
                    </div>
                  </div>
                  <div className="bg-zinc-50/50 p-6 rounded-2xl border border-zinc-100 flex flex-col justify-between">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-6">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-2">Assignments</div>
                      <div className="text-4xl font-black tracking-tighter text-zinc-900">24<span className="text-zinc-400 text-xl font-bold">/26</span></div>
                    </div>
                  </div>
                  
                  {/* Performance Chart */}
                  <div className="col-span-2 bg-zinc-50/50 p-6 rounded-2xl border border-zinc-100">
                    <div className="flex justify-between items-end mb-6">
                      <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">Performance Trend</div>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-brand-500"></div><span className="text-xs font-semibold text-zinc-600">Physics</span></div>
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div><span className="text-xs font-semibold text-zinc-600">Maths</span></div>
                      </div>
                    </div>
                    <div className="h-44 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorPhysics" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorMaths" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fill: '#a1a1aa' }}
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 10, fill: '#a1a1aa' }}
                          />
                          <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 'bold' }}
                            itemStyle={{ color: '#18181b' }}
                            labelStyle={{ color: '#71717a', marginBottom: '4px' }}
                          />
                          <Area type="monotone" dataKey="physics" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorPhysics)" />
                          <Area type="monotone" dataKey="maths" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorMaths)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* AI Strengths & Weaknesses */}
                  <div className="col-span-2 bg-zinc-950 p-6 md:p-8 rounded-2xl text-white relative overflow-hidden mt-2">
                    <div className="absolute top-0 right-0 p-8 text-[120px] font-black text-brand-500/10 leading-none pointer-events-none -mt-8 -mr-8">AI</div>
                    <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                      <div className="w-full md:w-3/5">
                        <div className="flex items-center gap-2 mb-4">
                          <Sparkles className="w-4 h-4 text-brand-400" />
                          <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-400">Personalized Insights</div>
                        </div>
                        <h5 className="font-serif italic text-xl leading-snug mb-3 text-zinc-100">Calculus is strong, but Geometry needs focus.</h5>
                        <p className="text-sm text-zinc-400 leading-relaxed font-medium">
                          Based on your last 3 subjective tests, you consistently make sign errors in 3D geometry derivations.
                        </p>
                      </div>
                      <div className="w-full md:w-2/5 md:mt-2">
                        <div className="bg-brand-950/50 p-4 rounded-xl border border-brand-800/50 backdrop-blur-sm">
                          <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-2 text-brand-300">Suggested Action</div>
                          <div className="text-sm font-semibold text-brand-50">Generate 5 custom geometry problems</div>
                          <button className="mt-3 px-4 py-2 w-full bg-brand-600 hover:bg-brand-500 transition-colors text-white text-xs font-bold uppercase tracking-wider rounded-lg">
                            Start Practice
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Upcoming Tasks */}
                <div className="lg:col-span-1 bg-zinc-50 p-6 rounded-2xl border border-zinc-200 flex flex-col h-full shadow-inner">
                  <div className="flex items-center gap-2 mb-6">
                    <AlertCircle className="w-5 h-5 text-zinc-800" />
                    <h5 className="font-bold text-sm tracking-tight text-zinc-900 uppercase">Upcoming</h5>
                  </div>
                  <div className="space-y-4 flex-1">
                    {[
                      { title: "Organic Chemistry Quiz", due: "Tomorrow, 10:00 AM", type: "Test" },
                      { title: "Physics Derivations", due: "Wednesday", type: "Upload" },
                      { title: "Revision Class", due: "Friday", type: "Live" }
                    ].map((task, i) => (
                      <div key={i} className="flex gap-4 pb-4 border-b border-zinc-200 last:border-0 last:pb-0">
                        <div className={`w-1.5 h-auto rounded-full flex-shrink-0 ${task.type === 'Live' ? 'bg-rose-500' : task.type === 'Test' ? 'bg-brand-500' : 'bg-amber-500'}`} />
                        <div>
                          <div className="text-sm font-bold text-zinc-900 tracking-tight">{task.title}</div>
                          <div className="text-xs font-semibold text-zinc-500 mt-1">{task.due}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-3 mt-6 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-600 hover:text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-300 rounded-xl transition-all shadow-sm">
                    View All Tasks
                  </button>
                </div>
                
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
