import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import QualityTrendChart from '../components/dashboard/QualityTrendChart'
import AINotifications from '../components/dashboard/AINotifications'
import { Droplets, Activity, Database, AlertCircle, Maximize2, Beaker, FlaskConical, ShieldAlert, Thermometer } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import { motion } from 'framer-motion'

const QualityPage: React.FC = () => {
  return (
    <DashboardLayout 
      title="Moleculer Quality Intelligence" 
      subtitle="Comprehensive hydro-analytical feedback and contamination mitigation logic" 
      activeModule="quality"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Water pH Level" value="6.82" trend="optimal" icon={FlaskConical} color="blue" />
          <KPICard title="EC (Conductivity)" value="1.42" unit="mS/cm" trend="up" change={0.1} icon={Activity} color="emerald" />
          <KPICard title="TDS (Solids)" value="420" unit="ppm" trend="down" change={1.2} icon={Database} color="purple" />
          <KPICard title="Temperature" value="24.2" unit="°C" trend="up" icon={Thermometer} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
          <div className="xl:col-span-3 space-y-10">
            <div className="premium-card !p-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 font-plus">pH & Conductivity Strategic Trend</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1 italic">Real-time Molecular Feed</p>
                </div>
                <button className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center"><Maximize2 className="h-5 w-5 text-slate-400" /></button>
              </div>
              <QualityTrendChart />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="premium-card !p-10">
                  <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                    <Beaker className="h-6 w-6 text-emerald-600" /> 
                    Mineral Analysis Matrix
                  </h3>
                  <div className="space-y-6">
                    {[
                      { l: 'Nitrate (NO3)', v: 14.2, u: 'mg/L', s: 'SAFE' },
                      { l: 'Sulphate (SO4)', v: 32.8, u: 'mg/L', s: 'OPTIMAL' },
                      { l: 'Magnesium (Mg)', v: 6.5, u: 'mg/L', s: 'TRACE' }
                    ].map(m => (
                      <div key={m.l} className="flex justify-between items-center p-5 bg-slate-50/50 border border-slate-100 rounded-3xl group hover:border-emerald-200 transition-all">
                        <div>
                          <p className="text-[10px] font-black uppercase text-slate-400 mb-1">{m.l}</p>
                          <p className="text-xl font-black text-slate-900">{m.v} <span className="text-[10px] opacity-40">{m.u}</span></p>
                        </div>
                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-100/50 px-3 py-1 rounded-full">{m.s}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="premium-card !p-0 overflow-hidden">
                   <div className="px-10 py-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                         <AlertCircle className="h-5 w-5 text-emerald-600" />
                         <h3 className="font-bold text-slate-900">Metallic Risk (PPM)</h3>
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Live Trace Hub</span>
                   </div>
                   <div className="p-10 flex flex-col gap-6">
                      {['Arsenic', 'Lead', 'Mercury', 'Copper'].map(metal => (
                        <div key={metal} className="flex items-center gap-10">
                           <span className="w-20 text-[10px] font-black text-slate-500 uppercase tracking-widest">{metal}</span>
                           <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-50">
                              <motion.div initial={{ width: 0 }} animate={{ width: '4%' }} className="h-full bg-emerald-400 hover:bg-emerald-500 transition-colors" />
                           </div>
                           <span className="text-[10px] font-black text-emerald-600 italic">0.01 TRACE</span>
                        </div>
                      ))}
                   </div>
                </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="premium-card bg-slate-900 text-white !border-none p-10 shadow-premium relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-2 opacity-5 scale-150 rotate-12 transition-all group-hover:scale-125 duration-1000"><Activity className="h-40 w-40" /></div>
               <h4 className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2">Biological Assessment</h4>
               <div className="text-4xl 2xl:text-5xl font-black mb-6 tracking-tighter">SUCCESS</div>
               <p className="text-slate-400 text-xs leading-relaxed font-bold mb-8 opacity-70">Pathogen presence across all Strategic Nodes detected as null through autonomous molecular filtering services.</p>
               <button className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[28px] font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-emerald-700/40 transition-all border border-emerald-500/50">Export Molecular Audit</button>
            </div>
            <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default QualityPage
