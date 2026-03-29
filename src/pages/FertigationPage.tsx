import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import { Zap, Activity, Database, Beaker, FlaskConical, ShieldCheck, Droplets, Leaf, Lock, Settings2, Plus, Edit3 } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import { useAuthStore } from '../store/useAuthStore'
import { motion } from 'framer-motion'

const FertigationPage: React.FC = () => {
  const { waterData } = useDashboardStore()
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  // Dosage configuration per zone
  const dosageConfig = [
    { zone: 'Zone A – Paddy',   dose: '2.1 kg/h', status: 'Optimal', z: 'Zone A' },
    { zone: 'Zone B – Tomato',  dose: '1.8 kg/h', status: 'Optimal', z: 'Zone B' },
    { zone: 'Zone C – Chilli',  dose: '1.4 kg/h', status: 'Review',  z: 'Zone C' },
  ].filter(r => isAdmin || user?.assignedZones?.includes(r.z))

  return (
    <DashboardLayout 
      title="Precision Nutrient Management" 
      subtitle={isAdmin
        ? 'Autonomous NPK solution balancing and high-fidelity nutrient injection logic'
        : `Monitoring active fertigation for: ${user?.assignedZones?.join(', ')}`
      }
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

            {/* NPK Matrix */}
            <div className="premium-card !p-12">
              <h3 className="text-2xl font-black text-slate-900 mb-2 flex items-center gap-4">
                <Beaker className="h-8 w-8 text-emerald-600" /> N-P-K Strategic Hub
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-10">
                {isAdmin ? 'Global injection logic — configure ratios below' : `Filtered solution feedback for: ${user?.assignedZones?.join(', ')}`}
              </p>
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
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{n.label}</div>
                    {isAdmin && (
                      <button className="w-full py-2 text-[9px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 rounded-xl border border-emerald-100 hover:bg-emerald-100 transition-all flex items-center justify-center gap-1">
                        <Edit3 className="h-3 w-3" /> Adjust
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {!isAdmin && (
                <div className="mt-8 flex items-center gap-3 px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <Lock className="h-4 w-4 text-slate-400 flex-shrink-0" />
                  <p className="text-xs font-bold text-slate-600">NPK ratio configuration requires Admin access.</p>
                </div>
              )}
            </div>

            {/* Injection Cycles */}
            <div className="premium-card !p-10">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-bold text-slate-900 font-plus">Managed Injection Cycles</h3>
                {isAdmin ? (
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20 hover:bg-emerald-700 transition-all">
                      <Plus className="h-3.5 w-3.5" /> Add Cycle
                    </button>
                    <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest px-4 py-2 bg-emerald-50 rounded-xl hover:bg-emerald-100 transition-all">Manage</button>
                  </div>
                ) : (
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2">
                    <Lock className="h-3 w-3" /> View Only
                  </span>
                )}
              </div>
              <div className="space-y-4">
                {['Sulfur Trace (S)', 'Zinc Mix (Zn)', 'Calcium Solution (Ca)'].map(item => (
                  <div key={item} className="flex justify-between items-center p-6 bg-slate-50/50 rounded-2xl border border-slate-100 hover:bg-slate-50 hover:border-emerald-100 transition-all">
                    <div className="flex items-center gap-4">
                      <FlaskConical className="h-5 w-5 text-slate-400" />
                      <span className="text-sm font-bold text-slate-700">{item}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-bold text-slate-400">Next Dosing: <span className="text-slate-900">04h 22m</span></span>
                      {isAdmin ? (
                        <button className="p-2 bg-white rounded-xl border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 transition-all" title="Edit schedule">
                          <Edit3 className="h-3.5 w-3.5 text-slate-400" />
                        </button>
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dosage Configuration — Shown to Admins or if Field Worker has assigned zones */}
            {(isAdmin || (!isAdmin && dosageConfig.length > 0)) && (
              <div className="premium-card !p-10">
                <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-3">
                  <Settings2 className="h-6 w-6 text-emerald-600" /> 
                  {isAdmin ? 'Dosage Configuration' : 'Active Zone Dosages'}
                </h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-8">
                  {isAdmin ? 'Global fertigation control panel' : `Monitoring dose rates for: ${user?.assignedZones?.join(', ')}`}
                </p>
                <div className="space-y-5">
                  {dosageConfig.map(r => (
                    <div key={r.zone} className="flex items-center justify-between p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-emerald-200 transition-all">
                      <div>
                        <p className="text-sm font-black text-slate-900">{r.zone}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Dose: {r.dose}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1.5 rounded-full text-[10px] font-black ${r.status === 'Optimal' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>{r.status}</span>
                        {isAdmin && <button className="px-4 py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-slate-200 hover:border-emerald-200">Edit</button>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-10">
            {/* Tank Visual */}
            <div className="premium-card bg-slate-900 text-white !border-none p-10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-2 opacity-5 scale-150 rotate-12 transition-transform duration-1000 group-hover:scale-125"><Database className="h-40 w-40" /></div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">Source Capacity</h4>
               <div className="text-5xl font-black mb-8 tracking-tighter">78<span className="text-xl opacity-30">%</span></div>
               <div className="h-48 w-full bg-slate-800 rounded-3xl relative overflow-hidden border border-slate-700 mb-8">
                  <motion.div initial={{ height: 0 }} animate={{ height: '78%' }} className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-600 to-emerald-400" />
                  <div className="absolute inset-0 flex items-center justify-center font-black text-5xl text-white/5 select-none pointer-events-none tracking-widest">NPK 2.0</div>
               </div>
               <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest text-center mb-6">Next Strategic Refill: <span className="text-white">42 HOURS</span></p>
               {isAdmin ? (
                 <button className="w-full py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] border border-white/10 backdrop-blur-md shadow-2xl transition-all">Optimize Tank Schedule</button>
               ) : (
                 <div className="flex items-center gap-2 px-4 py-3 bg-white/5 rounded-2xl border border-white/10">
                   <Lock className="h-3.5 w-3.5 text-slate-400" />
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Schedule Edit: Admin Only</span>
                 </div>
               )}
            </div>
            <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default FertigationPage
