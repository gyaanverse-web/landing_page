import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, BookOpen, CreditCard, LayoutDashboard, 
  Bell, Search, ArrowUpRight, MoreVertical, 
  Plus, TrendingUp
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const revenueData = [
  { month: 'Jan', amount: 42000 },
  { month: 'Feb', amount: 51000 },
  { month: 'Mar', amount: 48000 },
  { month: 'Apr', amount: 63000 },
  { month: 'May', amount: 72000 },
  { month: 'Jun', amount: 85000 },
];

const mockUsers = [
  { id: 1, name: 'Arjun Mehta', email: 'arjun@example.com', role: 'Student', status: 'Active', joined: '12 May, 2026' },
  { id: 2, name: 'Dr. S. Verma', email: 'verma@gyanverse.com', role: 'Teacher', status: 'Active', joined: '01 Jan, 2026' },
  { id: 3, name: 'Priya Sharma', email: 'priya@example.com', role: 'Student', status: 'Active', joined: '15 May, 2026' },
  { id: 4, name: 'Rohan Kumar', email: 'rohan@example.com', role: 'Student', status: 'Inactive', joined: '10 Feb, 2026' },
];

const mockCourses = [
  { id: 1, title: 'Advanced Physics Masterclass', instructor: 'Dr. S. Verma', students: 142, revenue: '₹4,25,858', status: 'Published' },
  { id: 2, title: 'Organic Chemistry Basics', instructor: 'Kavita Singh', students: 85, revenue: '₹1,69,915', status: 'Published' },
  { id: 3, title: 'Calculus 101', instructor: 'Dr. S. Verma', students: 210, revenue: '₹7,34,790', status: 'Published' },
];

const recentTransactions = [
  { id: 'TRX-8932', user: 'Arjun Mehta', course: 'Advanced Physics', amount: '₹2,999', status: 'Completed', date: 'Today, 10:42 AM' },
  { id: 'TRX-8931', user: 'Priya Sharma', course: 'Organic Chemistry', amount: '₹1,999', status: 'Completed', date: 'Today, 09:15 AM' },
  { id: 'TRX-8930', user: 'Vivek Raj', course: 'Calculus 101', amount: '₹3,499', status: 'Pending', date: 'Yesterday' },
  { id: 'TRX-8929', user: 'Ananya S.', course: 'Biology Fnd.', amount: '₹1,499', status: 'Completed', date: 'Yesterday' },
];

export default function AdminDashboardPreview() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'users', label: 'User Directory', icon: Users },
    { id: 'courses', label: 'Course Catalog', icon: BookOpen },
    { id: 'finances', label: 'Financials', icon: CreditCard },
  ];

  return (
    <section className="pb-12 md:pb-24 pt-4 bg-transparent overflow-hidden relative z-10 -mt-10 md:-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8 }}
           className="relative max-w-6xl mx-auto"
        >
          {/* Mock Window */}
          <div className="bg-white rounded-[2rem] border border-zinc-200 overflow-hidden shadow-2xl shadow-zinc-200/50 flex flex-col md:flex-row h-[500px] md:h-[700px] relative">
            
            {/* Sidebar */}
            <div className="hidden md:flex w-64 bg-zinc-50 border-r border-zinc-200 flex-col shrink-0 relative z-20">
              <div className="h-20 flex items-center px-8 border-b border-zinc-200">
                <span className="text-xl font-black tracking-tighter uppercase text-zinc-900">
                  Gyaanverse
                </span>
              </div>
              
              <div className="p-6">
                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">Administration</div>
                <nav className="space-y-1.5">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                          isActive 
                            ? 'bg-zinc-950 text-white shadow-md shadow-zinc-900/10' 
                            : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 bg-zinc-50/50 relative z-10">
              {/* Header */}
              <header className="h-20 bg-white/80 backdrop-blur-md border-b border-zinc-200 px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
                <h1 className="text-lg font-bold tracking-tight text-zinc-900 hidden sm:block">
                  {tabs.find(t => t.id === activeTab)?.label}
                </h1>
                <div className="flex items-center gap-6 ml-auto">
                  <div className="relative hidden md:block">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <input 
                      type="text" 
                      placeholder="Search..." 
                      className="pl-9 pr-4 py-2 bg-zinc-100 border-transparent rounded-full text-sm font-medium w-48 focus:bg-white focus:border-zinc-300 focus:ring-0 outline-none transition-all"
                    />
                  </div>
                  <button className="relative p-2 text-zinc-400 hover:text-zinc-900 transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full"></span>
                  </button>
                  <div className="w-9 h-9 rounded-full bg-brand-600 text-white flex items-center justify-center text-xs font-bold shadow-md shadow-brand-500/20">
                    AD
                  </div>
                </div>
              </header>

              {/* Scrollable Container */}
              <div className="flex-1 p-6 md:p-8 overflow-y-auto w-full relative">
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                        {[
                          { label: 'Total Revenue', value: '₹34.8L', trend: '+14%', icon: CreditCard, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                          { label: 'Active Students', value: '1,429', trend: '+8%', icon: Users, color: 'text-brand-600', bg: 'bg-brand-50' },
                          { label: 'Active Courses', value: '42', trend: '+2', icon: BookOpen, color: 'text-amber-600', bg: 'bg-amber-50' },
                          { label: 'AI Papers Evaluated', value: '18.4k', trend: '+2.1k', icon: LayoutDashboard, color: 'text-purple-600', bg: 'bg-purple-50' }
                        ].map((metric, i) => (
                          <div key={i} className="bg-white p-4 md:p-5 rounded-2xl border border-zinc-200 shadow-sm shadow-zinc-200/40 flex flex-col">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0 mb-3 md:mb-4">
                              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl flex items-center justify-center shrink-0 ${metric.bg} ${metric.color}`}>
                                <metric.icon className="w-4 h-4 md:w-5 md:h-5" />
                              </div>
                              <div className="self-start flex items-center gap-1 text-[10px] md:text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 md:px-2 py-0.5 md:py-1 rounded-md shrink-0">
                                <TrendingUp className="w-2.5 h-2.5 md:w-3 md:h-3" />
                                {metric.trend}
                              </div>
                            </div>
                            <div className="mt-auto">
                              <div className="text-[9px] md:text-[10px] font-bold tracking-[0.1em] md:tracking-[0.2em] uppercase text-zinc-400 mb-0.5 md:mb-1">{metric.label}</div>
                              <div className="text-xl md:text-2xl font-black tracking-tighter text-zinc-900 truncate">{metric.value}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm shadow-zinc-200/40 flex flex-col min-h-[300px]">
                          <div className="flex justify-between items-center mb-6">
                            <h2 className="text-base font-bold tracking-tight">Revenue Over Time</h2>
                            <select className="text-[10px] font-bold tracking-wider uppercase bg-zinc-50 border border-zinc-200 text-zinc-600 px-2 py-1 rounded-md outline-none">
                              <option>This Year</option>
                            </select>
                          </div>
                          <div className="flex-1 w-full min-h-[220px]">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={revenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                  </linearGradient>
                                </defs>
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#71717a', fontWeight: 600 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#71717a', fontWeight: 600 }} tickFormatter={(val) => `₹${val/1000}k`} />
                                <Tooltip 
                                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: 'bold' }}
                                  formatter={(value) => [`₹${Number(value).toLocaleString()}`, 'Revenue']}
                                />
                                <Area type="monotone" dataKey="amount" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        <div className="lg:col-span-1 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm shadow-zinc-200/40 flex flex-col h-full">
                          <div className="flex justify-between items-center mb-6">
                            <h2 className="text-base font-bold tracking-tight">Recent Sales</h2>
                            <button className="text-[10px] font-bold uppercase tracking-wider text-brand-600 hover:text-brand-700 transition-colors">View All</button>
                          </div>
                          <div className="space-y-4 flex-1">
                            {recentTransactions.map((trx, i) => (
                              <div key={i} className="flex justify-between items-center pb-4 border-b border-zinc-100 last:border-0 last:pb-0">
                                <div>
                                  <div className="text-sm font-bold text-zinc-900">{trx.user}</div>
                                  <div className="text-xs font-semibold text-zinc-500 mt-0.5">{trx.course}</div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-black text-zinc-900">{trx.amount}</div>
                                  <div className={`text-[9px] font-bold uppercase tracking-wider mt-0.5 ${trx.status === 'Completed' ? 'text-emerald-500' : 'text-amber-500'}`}>
                                    {trx.status}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'users' && (
                    <motion.div
                      key="users"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h2 className="text-2xl font-bold tracking-tighter">User Directory</h2>
                        <button className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm">
                          <Plus className="w-4 h-4" /> Add User
                        </button>
                      </div>
                      
                      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm shadow-zinc-200/40">
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-zinc-50 border-b border-zinc-200 text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold">
                                <th className="p-4 pl-6">Name</th>
                                <th className="p-4">Role</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Joined</th>
                                <th className="p-4">Status</th>
                              </tr>
                            </thead>
                            <tbody className="text-sm">
                              {mockUsers.map((user) => (
                                <tr key={user.id} className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
                                  <td className="p-4 pl-6 font-bold text-zinc-900">{user.name}</td>
                                  <td className="p-4">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                      user.role === 'Teacher' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                    }`}>
                                      {user.role}
                                    </span>
                                  </td>
                                  <td className="p-4 text-zinc-500 font-medium">{user.email}</td>
                                  <td className="p-4 text-zinc-500 font-medium">{user.joined}</td>
                                  <td className="p-4">
                                    <span className={`inline-flex items-center gap-1.5 ${
                                      user.status === 'Active' ? 'text-emerald-600' : 'text-zinc-400'
                                    }`}>
                                      <div className={`w-2 h-2 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-zinc-300'}`}></div>
                                      <span className="font-bold text-xs">{user.status}</span>
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'courses' && (
                    <motion.div
                      key="courses"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h2 className="text-2xl font-bold tracking-tighter">Course Catalog</h2>
                        <button className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm">
                          <Plus className="w-4 h-4" /> Create Course
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                        {mockCourses.map((course) => (
                          <div key={course.id} className="bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col shadow-sm shadow-zinc-200/40 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                course.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-600'
                              }`}>
                                {course.status}
                              </span>
                              <button className="text-zinc-400 hover:text-zinc-900">
                                <MoreVertical className="w-5 h-5" />
                              </button>
                            </div>
                            
                            <h3 className="text-lg font-bold text-zinc-900 leading-tight mb-2">{course.title}</h3>
                            <div className="text-sm font-semibold text-zinc-500 mb-6">by {course.instructor}</div>
                            
                            <div className="mt-auto grid grid-cols-2 gap-4 pt-4 border-t border-zinc-100">
                              <div>
                                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1">Students</div>
                                <div className="font-black text-zinc-900">{course.students}</div>
                              </div>
                              <div>
                                <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1">Revenue</div>
                                <div className="font-black text-zinc-900">{course.revenue}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'finances' && (
                    <motion.div
                      key="finances"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-6"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h2 className="text-2xl font-bold tracking-tighter">Financials</h2>
                        <button className="flex items-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-white px-4 py-2 rounded-xl text-sm font-bold transition-colors shadow-sm">
                          Export Report <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden shadow-sm shadow-zinc-200/40">
                        <div className="p-5 border-b border-zinc-100 bg-zinc-50 flex justify-between items-center">
                          <h3 className="text-sm font-bold tracking-tight uppercase text-zinc-600">Recent Transactions</h3>
                        </div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-white border-b border-zinc-100 text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold">
                                <th className="p-4 pl-6">ID</th>
                                <th className="p-4">User</th>
                                <th className="p-4">Item</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Status</th>
                              </tr>
                            </thead>
                            <tbody className="text-sm">
                              {recentTransactions.map((trx) => (
                                <tr key={trx.id} className="border-b border-zinc-100 hover:bg-zinc-50/50 transition-colors">
                                  <td className="p-4 pl-6 text-zinc-500 font-mono text-xs">{trx.id}</td>
                                  <td className="p-4 font-bold text-zinc-900">{trx.user}</td>
                                  <td className="p-4 text-zinc-500 font-semibold">{trx.course}</td>
                                  <td className="p-4 font-black text-zinc-900">{trx.amount}</td>
                                  <td className="p-4">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                                      trx.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                    }`}>
                                      {trx.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
