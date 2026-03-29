import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Leaf, 
  Droplets, 
  Zap, 
  Activity, 
  Database, 
  ArrowRight,
  CloudRain
} from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import WaterChart from '../components/dashboard/WaterChart'

const Landing: React.FC = () => {
  const { waterData } = useDashboardStore()
  return (
    <div className="bg-slate-50 min-h-screen font-plus flex flex-col items-center">
      {/* Navigation Header */}
      <header className="w-full h-24 border-b border-slate-200 bg-white/80 backdrop-blur-xl fixed top-0 left-0 z-50 px-12 flex items-center justify-between shadow-soft">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-700/20">
            <Leaf className="text-white h-6 w-6" />
          </div>
          <div>
            <span className="font-plus font-bold text-xl tracking-tight text-slate-900 block leading-none">AgriSmart AI</span>
            <span className="text-[10px] text-emerald-600 font-extrabold uppercase mt-1 tracking-widest leading-none">Smart Farming SaaS</span>
          </div>
        </div>
        
        <nav className="hidden lg:flex items-center gap-8">
           <Link to="#" className="text-sm font-bold text-slate-500 hover:text-emerald-700 transition-colors">Resources</Link>
           <Link to="#" className="text-sm font-bold text-slate-500 hover:text-emerald-700 transition-colors">Enterprise</Link>
           <Link to="#" className="text-sm font-bold text-slate-500 hover:text-emerald-700 transition-colors">Pricing</Link>
           <Link to="/login" className="px-6 py-2.5 bg-white border-2 border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:border-emerald-600 hover:text-emerald-600 transition-all">Sign In</Link>
           <Link to="/signup" className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all flex items-center gap-2">Start Free Trial <ArrowRight className="h-4 w-4" /></Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mt-48 max-w-7xl w-full px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
           initial={{ opacity: 0, x: -30 }} 
           animate={{ opacity: 1, x: 0 }} 
           transition={{ duration: 0.8 }}
           className="relative"
        >
           <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-emerald-200">
              <Zap className="h-4 w-4" />
              <span>Next-Gen Smart Water Management</span>
           </div>
           <h1 className="text-6xl font-extrabold text-slate-900 leading-[1.1] font-plus mb-8">
              Transform Your Farm with <span className="text-emerald-600">Precision Irrigation</span> Intelligence.
           </h1>
           <p className="text-xl text-slate-500 leading-relaxed font-manrope font-medium mb-10 pr-20">
              AgriSmart AI tackles water scarcity, inconsistent yields, and excessive fertilizer usage through autonomous, AI-driven irrigation and fertigation systems. Scale your enterprise with enterprise-grade telemetry.
           </p>
           <div className="flex gap-4">
              <Link to="/signup" className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-emerald-600/30 hover:bg-emerald-700 transition-all active:scale-95 group flex items-center gap-2">Get Started for Free <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" /></Link>
              <Link to="#" className="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl font-bold text-lg hover:border-emerald-600 hover:text-emerald-600 shadow-soft transition-all active:scale-95">Request Enterprise Demo</Link>
           </div>
           
           <div className="mt-12 flex items-center gap-8 border-t border-slate-200 pt-8">
              <div className="flex -space-x-3">
                 {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center font-bold text-[10px] text-slate-500">U{i}</div>
                 ))}
                 <div className="w-10 h-10 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center font-bold text-[10px] text-white">500+</div>
              </div>
              <div className="text-sm font-bold text-slate-500 leading-tight">
                 Trusted by <span className="text-slate-900">500+ Agri-Enterprises</span> <br /> across 40+ countries.
              </div>
           </div>
        </motion.div>
        
        <motion.div 
           initial={{ opacity: 0, x: 30 }} 
           animate={{ opacity: 1, x: 0 }} 
           transition={{ duration: 0.8 }}
           className="relative"
        >
           <div className="absolute inset-0 bg-emerald-200 opacity-20 blur-[120px] rounded-full -z-10 translate-x-10 translate-y-10" />
           <div className="bg-white p-8 rounded-[40px] shadow-premium border border-slate-100 relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 opacity-5 rounded-full -translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-1000" />
              <div className="flex items-center justify-between mb-8">
                 <div className="flex items-center gap-3">
                    <div className="bg-emerald-100 p-2 rounded-xl">
                       <Database className="h-6 w-6 text-emerald-700" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 leading-none">Telemetry Analytics</h3>
                 </div>
                 <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-widest">Live</div>
              </div>
              <div className="h-64 w-full bg-slate-50/50 rounded-3xl p-4 border border-slate-100 shadow-inner overflow-hidden mb-6 block">
                 <WaterChart data={waterData} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="h-20 bg-slate-50/80 rounded-2xl border border-slate-100 p-4">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Water Dosing</div>
                    <div className="text-xl font-black text-slate-900">4,250<span className="text-[10px] text-slate-400 ml-1">L</span></div>
                 </div>
                 <div className="h-20 bg-emerald-50 rounded-2xl border border-emerald-100 p-4 text-emerald-700 font-extrabold text-3xl flex items-center justify-center">85%</div>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between text-slate-400 font-bold text-[10px] uppercase tracking-widest leading-none">
                 <span>Sector B-04 Status</span>
                 <span className="text-emerald-600 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Active - Optimal
                 </span>
              </div>
           </div>
        </motion.div>
      </section>

      {/* Solving Agricultural Problems Section */}
      <section className="mt-40 max-w-7xl w-full px-12">
        <div className="text-center mb-20 max-w-2xl mx-auto">
           <h2 className="text-4xl font-extrabold text-slate-900 leading-[1.2] font-plus mb-6">Built for Solving Real-World Scarcity Challenges.</h2>
           <p className="text-lg text-slate-500 font-manrope font-medium italic">AgriSmart AI was designed to tackle inefficiencies in water and fertilizer usage.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
           {[
              { icon: Droplets, title: 'Irrigation Scarcity', desc: 'Addresses water shortages with AI-driven predictive scheduling and zone-specific delivery.' },
              { icon: CloudRain, title: 'Quality Contamination', desc: 'Real-time monitoring of EC, pH, and TDS to prevent crop root stress from high salinity.' },
              { icon: Zap, title: 'Fertilizer Misuse', desc: 'Precision fertigation dosing based on real-time soil nutrient profiling to reduce cost and leaching.' }
           ].map((item, i) => (
              <div key={i} className="premium-card text-center p-12">
                 <div className="bg-emerald-100 p-4 rounded-3xl mx-auto w-16 h-16 flex items-center justify-center mb-8 shadow-sm">
                    <item.icon className="h-8 w-8 text-emerald-700" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                 <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
              </div>
           ))}
        </div>
      </section>

      {/* Outcomes Footnotes */}
      <footer className="mt-40 mb-20 w-full max-w-7xl px-12">
         <div className="bg-emerald-900 rounded-[50px] p-20 flex flex-col items-center text-center relative overflow-hidden group">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 opacity-5 blur-[120px] -translate-x-10 translate-y-20 group-hover:scale-150 transition-transform duration-1000" />
            <h3 className="text-5xl font-extrabold text-white leading-tight font-plus max-w-3xl mb-8">Ready to Scale Your Smart Farming Enterprise?</h3>
            <p className="text-emerald-100 text-xl font-medium max-w-2xl mb-12 font-manrope">Reduce water usage by up to 30%, improve yield consistency by 25%, and transition to sustainable precision agriculture.</p>
            <Link to="/signup" className="px-10 py-5 bg-white text-emerald-900 rounded-2xl font-bold text-xl shadow-2xl hover:bg-emerald-50 transition-all active:scale-95 flex items-center gap-3 group">Deploy AgriSmart AI Today <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" /> </Link>
            
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-20 w-full border-t border-white/10 pt-16">
               <div className="text-center">
                  <p className="text-4xl font-extrabold text-white mb-2">30%</p>
                  <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Water Savings</p>
               </div>
               <div className="text-center">
                  <p className="text-4xl font-extrabold text-white mb-2">25%</p>
                  <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Higher Yield</p>
               </div>
               <div className="text-center">
                  <p className="text-4xl font-extrabold text-white mb-2">40+</p>
                  <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">Global Partners</p>
               </div>
               <div className="text-center">
                  <p className="text-4xl font-extrabold text-white mb-2">24/7</p>
                  <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">AI Monitoring</p>
               </div>
            </div>
         </div>
         
         <div className="mt-12 flex items-center justify-between text-slate-400 font-bold text-[10px] uppercase tracking-widest">
            <span>&copy; 2026 AgriSmart AI Technologies INC. ALL RIGHTS RESERVED.</span>
            <div className="flex gap-8">
               <Link to="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</Link>
               <Link to="#" className="hover:text-emerald-600 transition-colors">Compliance Standards</Link>
               <Link to="#" className="hover:text-emerald-600 transition-colors">Agri-Report System</Link>
            </div>
         </div>
      </footer>
    </div>
  )
}

export default Landing
