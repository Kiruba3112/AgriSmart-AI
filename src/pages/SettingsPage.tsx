import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import { Settings, ShieldCheck, Database, HardDrive, User, Key, Bell, Globe, Maximize2, Cpu, Zap, Signal } from 'lucide-react'
import { motion } from 'framer-motion'
import { useAuthStore } from '../store/useAuthStore'

const SettingsPage: React.FC = () => {
  const { user } = useAuthStore()

  return (
    <DashboardLayout 
      title="Platform Configuration Hub" 
      subtitle="Strategic account metadata, hardware integration thresholds, and neural calibration logic" 
      activeModule="settings"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-12">
               <div className="flex items-center gap-6 mb-12">
                  <div className="w-20 h-20 rounded-3xl bg-slate-100 flex items-center justify-center font-black text-3xl text-slate-400 group-hover:bg-emerald-100 group-hover:text-emerald-700 transition-all uppercase">{user?.name?.[0] || 'K'}</div>
                  <div>
                     <h3 className="text-2xl font-black text-slate-900 tracking-tight font-plus">{user?.name || 'Administrator'}</h3>
                     <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Enterprise Strategic Lead</p>
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {[
                    { l: 'Full Identity', v: user?.name, i: User },
                    { l: 'Strategic Email', v: user?.email, i: Globe },
                    { l: 'Neural Key', v: 'AES-256 Enabled', i: Key },
                    { l: 'Auth Level', v: 'Strategic Tier 3', i: ShieldCheck }
                  ].map(f => (
                    <div key={f.l} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl group hover:border-emerald-100 transition-all relative overflow-hidden">
                       <f.i className="absolute right-6 top-6 h-5 w-5 text-slate-200 group-hover:text-emerald-300 transition-colors" />
                       <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{f.l}</div>
                       <div className="text-sm font-bold text-slate-900">{f.v}</div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="premium-card !p-12 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-125 transition-transform duration-1000"><Cpu className="h-48 w-48 text-emerald-900" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-10 flex items-center gap-4"><Zap className="h-7 w-7 text-emerald-600" /> Neural Calibration Thresholds</h3>
               <div className="space-y-3">
                  {[
                    { l: 'Humidity Auto-Delay (%)', v: 85 },
                    { l: 'EC Critical Threshold (mS/cm)', v: 2.2 },
                    { l: 'PH Buffer Zone (±)', v: 0.1 }
                  ].map(s => (
                    <div key={s.l} className="flex flex-col md:flex-row md:items-center justify-between p-7 bg-slate-50/50 border border-slate-100 rounded-3xl hover:bg-white hover:border-emerald-100 hover:shadow-soft transition-all cursor-pointer">
                       <span className="text-sm font-bold text-slate-600 mb-2 md:mb-0">{s.l}</span>
                       <div className="flex items-center gap-6">
                          <div className="h-1.5 w-32 bg-slate-200 rounded-full overflow-hidden border border-slate-100"><div className="h-full bg-emerald-600" style={{ width: `${s.v > 10 ? s.v : s.v * 10}%` }} /></div>
                          <span className="text-lg font-black text-slate-900">{s.v}</span>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-10">
             <div className="premium-card p-10 bg-slate-900 text-white !border-none transition-all group overflow-hidden relative shadow-premium">
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:rotate-12 duration-1000 transition-transform"><Signal className="h-40 w-40 text-emerald-400" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400 underline decoration-emerald-800">Hardware Integration</h4>
                <div className="flex flex-col gap-6 mb-10">
                   {[
                      { l: 'Borewell Sensors', v: 'CONNECTED', c: 'text-emerald-400' },
                      { l: 'Neural Optimizer', v: 'SYNCED', c: 'text-blue-400' },
                      { l: 'Legacy Hub A-01', v: 'UPDATING', c: 'text-amber-400' }
                   ].map(n => (
                      <div key={n.l} className="flex justify-between items-center group/item hover:bg-white/5 p-2 rounded-lg transition-all border border-transparent hover:border-white/5">
                         <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{n.l}</span>
                         <span className={`text-[10px] font-black uppercase tracking-widest ${n.c} italic`}>{n.v}</span>
                      </div>
                   ))}
                </div>
                <button className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all backdrop-blur-md">Run Comprehensive Check</button>
             </div>
             <div className="premium-card p-10 bg-white border border-slate-100 shadow-soft">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-slate-400">Platform Governance</h4>
                <div className="space-y-4">
                   <button className="w-full py-4 bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 font-bold border border-slate-100 rounded-2xl text-[10px] uppercase tracking-widest text-left px-6 relative flex items-center gap-3"><Bell className="h-4 w-4" /> Policy Matrix</button>
                   <button className="w-full py-4 bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-red-700 font-bold border border-slate-100 rounded-2xl text-[10px] uppercase tracking-widest text-left px-6 relative flex items-center gap-3"><Maximize2 className="h-4 w-4" /> Export Config</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default SettingsPage
