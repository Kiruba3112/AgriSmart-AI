import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import WaterChart from '../components/dashboard/WaterChart'
import AINotifications from '../components/dashboard/AINotifications'
import { Zap, Activity, Database, Beaker, FlaskConical, Maximize2, ShieldCheck, AlertCircle, Droplets, Leaf } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import { motion } from 'framer-motion'

const FertigationPage: React.FC = () => {
  const { waterData } = useDashboardStore()

  return (
    <DashboardLayout 
      title="Precision Nutrient Management" 
      subtitle="Autonomous NPK solution balancing and high-fidelity nutrient injection logic" 
      activeModule="fertigation"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Nutrient Dosing" value="1.85" unit="kg/h" trend="down" change={1.2} icon={Zap} color="blue" />
          <KPICard title="NPK Consistency" value="98.5" unit="%" trend="up" icon={Activity} color="emerald" />
          <KPICard title="Tank 1 Level" value="78" unit="%" trend="down" change={2.1} icon={Database} color="purple" />
          <KPICard title="Fertilizer Saved" value="48.5" unit="kg" icon={Leaf} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-12">
              <h3 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4"><Beaker className="h-8 w-8 text-emerald-600" /> N-P-K Solution Matrix</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                 {[
                    { label: 'Nitrogen (N)', val: 42, color: 'emerald' },
                    { label: 'Phosphorus (P)', val: 28, color: 'blue' },
                    { label: 'Potassium (K)', val: 30, color: 'purple' }
                 ].map(n => (
                    <div key={n.label} className="text-center group">
                       <div className="aspect-square rounded-[40px] bg-slate-50 border-8 border-slate-100 flex items-center justify-center relative shadow-inner mb-6 transition-all group-hover:scale-105 group-hover:bg-emerald-50">
                          <span className="text-4xl font-black text-slate-900">{n.val}%</span>
                          <div className={`absolute inset-0 bg-${n.color}-500 opacity-5 rounded-[32px] overflow-hidden`} />
                       </div>
                       <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{n.label}</div>
                    </div>
                 ))}
              </div>
            </div>

            <div className="premium-card !p-10">
               <div className="flex items-center justify-between mb-10">
                  <h3 className="text-xl font-bold text-slate-900 font-plus">Automated Injection Cycles</h3>
                  <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest px-4 py-2 bg-emerald-50 rounded-xl">Manage System</button>
               </div>
               <div className="space-y-4">
                  {['Sulfur Trace (S)', 'Zinc Mix (Zn)', 'Calcium Solution (Ca)'].map(item => (
                    <div key={item} className="flex justify-between items-center p-6 bg-slate-50/50 rounded-2xl border border-slate-100 hover:bg-slate-50 hover:border-emerald-100 transition-all cursor-pointer">
                       <div className="flex items-center gap-4">
                          <FlaskConical className="h-5 w-5 text-slate-400" />
                          <span className="text-sm font-bold text-slate-700">{item}</span>
                       </div>
                       <div className="flex items-center gap-4">
                          <span className="text-xs font-bold text-slate-400">Next Dosing: <span className="text-slate-900">04h 22m</span></span>
                          <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-10">
             <div className="premium-card bg-slate-900 text-white !border-none p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-2 opacity-5 scale-150 rotate-12 transition-transform duration-1000 group-hover:scale-125"><Database className="h-40 w-40" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">Source Capacity</h4>
                <div className="text-5xl font-black mb-8 tracking-tighter">78<span className="text-xl opacity-30">%</span></div>
                
                <div className="h-48 w-full bg-slate-800 rounded-3xl relative overflow-hidden border border-slate-700 mb-8">
                   <motion.div 
                     initial={{ height: 0 }} 
                     animate={{ height: '78%' }} 
                     className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-600 to-emerald-400"
                   />
                   <div className="absolute inset-0 flex items-center justify-center font-black text-5xl text-white/5 select-none pointer-events-none tracking-widest">NPK 2.0</div>
                </div>
                
                <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest text-center">Next Strategic Refill Required: <span className="text-white">42 HOURS</span></p>
                <button className="w-full py-4 mt-8 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] border border-white/10 backdrop-blur-md shadow-2xl transition-all">Optimize Tank Schedule</button>
             </div>
             <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default FertigationPage
