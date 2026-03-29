import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import YieldForecastChart from '../components/dashboard/YieldForecastChart'
import { Brain, Target, Zap, ShieldCheck, BarChart3, TrendingUp, Bug, Leaf, Maximize2, Sparkles, LayoutGrid } from 'lucide-react'
import { motion } from 'framer-motion'

const AIInsightsPage: React.FC = () => {
  return (
    <DashboardLayout 
      title="Strategic AI Intelligence" 
      subtitle="Neural yield modeling, pest probability matrix, and autonomous resource optimization logic" 
      activeModule="ai"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Predictive Yield" value="+18.4" unit="%" trend="up" change={2.1} icon={Target} color="emerald" />
          <KPICard title="Neural Confidence" value="98.2" unit="%" trend="up" icon={Brain} color="blue" />
          <KPICard title="Pest Probability" value="Low" icon={ShieldCheck} color="purple" />
          <KPICard title="Strategic Optimization" value="Active" icon={Sparkles} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
          <div className="xl:col-span-3 space-y-10">
            <div className="premium-card !p-12">
              <div className="flex items-center justify-between mb-8">
                 <div>
                    <h3 className="text-2xl font-black text-slate-900 font-plus tracking-tight capitalize">Production & Neural Prediction Timeline</h3>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-1 opacity-50 italic">Strategic Season Forecast 2026</p>
                 </div>
                 <BarChart3 className="h-6 w-6 text-slate-300" />
              </div>
              <YieldForecastChart />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="premium-card !p-10 relative overflow-hidden group">
                  <div className="flex items-center gap-4 mb-10">
                     <div className="p-2.5 bg-emerald-100 rounded-xl"><Bug className="h-6 w-6 text-emerald-600" /></div>
                     <h3 className="text-xl font-bold text-slate-900">Pathogen Risk Matrix</h3>
                  </div>
                  <div className="space-y-6">
                     {[
                        { l: 'Root Anaerobic Infestation', r: 0.05, c: 'emerald' },
                        { l: 'Tuta Absoluta (Tomato Moth)', r: 1.4, c: 'emerald' },
                        { l: 'Fusarium Wilt Probability', r: 4.2, c: 'amber' }
                     ].map(risk => (
                        <div key={risk.l} className="space-y-3">
                           <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-500"><span>{risk.l}</span><span className={`text-${risk.c}-600 font-black italic`}>{risk.r}% Risk</span></div>
                           <div className="h-2 bg-slate-100 border border-slate-50 rounded-full overflow-hidden">
                              <motion.div initial={{ width: 0 }} animate={{ width: `${risk.r * 10}%` }} className={`h-full bg-${risk.c}-500`} />
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="premium-card !p-10 bg-slate-50/50 border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3"><Leaf className="h-6 w-6 text-emerald-600" /> Resource Calibration Score</h3>
                  <div className="flex items-center justify-center py-6">
                     <div className="relative w-48 h-48 rounded-full border-[12px] border-slate-100 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full border-[12px] border-emerald-500 border-t-transparent animate-spin-slow" />
                        <div className="text-center">
                           <div className="text-5xl font-black text-slate-900">92</div>
                           <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">OPTIMAL</div>
                        </div>
                     </div>
                  </div>
                  <p className="text-center text-[11px] font-black text-slate-400 uppercase tracking-widest mt-8 leading-relaxed">Neural node synchronization complete across <span className="text-slate-900">12 strategic sectors</span>.</p>
               </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="premium-card bg-emerald-900 text-white !border-none p-10 relative overflow-hidden group">
               <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-1000"><Brain className="h-48 w-48" /></div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">Neural Recommendation</h4>
               <p className="text-xl font-bold leading-relaxed mb-10">Irrigation saturation is exceeding ET demand by 12%. Postpone Sector G-03 dosing by 18 mins to mitigate root anaerobic stress risk.</p>
               <button className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl transition-all border border-emerald-500/50">Apply Strategic Optimization</button>
            </div>
            <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AIInsightsPage
