import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import { AlertTriangle, Bell, ShieldAlert, CheckCircle2, Activity, Clock, Trash2, ArrowRightCircle, Lock, Settings2, Plus, Filter } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { motion } from 'framer-motion'

const ALL_ALERTS = [
  { l: 'Salinity Rise: Zone A Borewell',  p: 'Critical', t: '2h ago',  d: 'EC Level > 2.5 detected in Zone A. Strategic postponement active.',           zone: 'Zone A' },
  { l: 'Motor Overheat: Zone B Pump',     p: 'Warning',  t: '4h ago',  d: 'Temperature reaching 42°C in Zone B pump unit. Cooling cycle initiated.',      zone: 'Zone B' },
  { l: 'Nitrogen Drift: Zone C',          p: 'Advisory', t: '12h ago', d: 'Calibration required for Nutrient Node in Zone C (Chilli crop).',              zone: 'Zone C' },
  { l: 'pH Spike: Zone B Water Supply',   p: 'Warning',  t: '1d ago',  d: 'pH rose to 7.9 in Zone B. Auto-correction applied. Manual review advised.',     zone: 'Zone B' },
]

const AlertsPage: React.FC = () => {
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  // Users only see alerts for their assigned zones
  const visibleAlerts = isAdmin
    ? ALL_ALERTS
    : ALL_ALERTS.filter(a => user?.assignedZones?.includes(a.zone))

  return (
    <DashboardLayout
      title="Critical Alerts Terminal"
      subtitle={isAdmin
        ? 'Priority system logs, sensor drift detections, and neural error assessment'
        : 'Alerts for your assigned zones only'
      }
      activeModule="alerts"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Critical Issues"   value={String(visibleAlerts.filter(a => a.p === 'Critical').length)} icon={ShieldAlert} color="emerald" />
          <KPICard title="System Warnings"   value={String(visibleAlerts.filter(a => a.p === 'Warning').length)}  icon={AlertTriangle} color="blue" />
          <KPICard title="Total Alerts"      value={String(visibleAlerts.length)}                                  icon={Bell} color="purple" />
          <KPICard title="Response Time"     value="1.2" unit="s"                                                  icon={Activity} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">

            {/* Active Alerts List */}
            <div className="premium-card !p-0 overflow-hidden border-b-8 border-b-slate-100">
               <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700 shadow-sm"><AlertTriangle className="h-5 w-5" /></div>
                     <div>
                       <h3 className="font-extrabold text-slate-900 font-plus text-xl">
                         {isAdmin ? 'All Active Alerts' : 'Your Zone Alerts'}
                       </h3>
                       {!isAdmin && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Filtered to assigned zones</p>}
                     </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {isAdmin && (
                      <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-emerald-700 hover:border-emerald-200 transition-all">
                        <Filter className="h-3.5 w-3.5" /> Filter
                      </button>
                    )}
                    {isAdmin && (
                      <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 py-2.5 border border-slate-200 rounded-xl hover:text-red-600 hover:border-red-100 transition-all flex items-center gap-2 group">
                        <Trash2 className="h-4 w-4" /> Clear All
                      </button>
                    )}
                  </div>
               </div>
               <div className="divide-y divide-slate-100">
                  {visibleAlerts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <CheckCircle2 className="h-12 w-12 text-emerald-200 mb-4" />
                      <p className="text-sm font-bold text-slate-400">No active alerts for your zones.</p>
                    </div>
                  ) : (
                    visibleAlerts.map((alert, i) => (
                      <motion.div
                        whileHover={{ x: 10 }}
                        key={i}
                        className="p-10 flex items-start justify-between group hover:bg-slate-50 transition-all cursor-pointer"
                      >
                         <div className="flex gap-6 max-w-2xl">
                            <div className={`mt-1 p-3 rounded-2xl flex-shrink-0 ${
                              alert.p === 'Critical' ? 'bg-red-50 text-red-600 border border-red-100' :
                              alert.p === 'Warning'  ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                                       'bg-blue-50 text-blue-600 border border-blue-100'
                            }`}><AlertTriangle className="h-5 w-5" /></div>
                            <div>
                               <div className="flex items-center gap-3 mb-2">
                                 <span className="text-xl font-black text-slate-900">{alert.l}</span>
                                 <span className="text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-100 text-slate-500">{alert.zone}</span>
                               </div>
                               <p className="text-sm font-medium text-slate-500 leading-relaxed">{alert.d}</p>
                               <div className="flex items-center gap-4 mt-6">
                                  <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                                    alert.p === 'Critical' ? 'bg-red-600 text-white' :
                                    alert.p === 'Warning'  ? 'bg-amber-500 text-white' :
                                                             'bg-blue-600 text-white'
                                  }`}>{alert.p} Priority</span>
                                  <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1"><Clock className="h-3 w-3" /> {alert.t}</span>
                               </div>
                            </div>
                         </div>
                         <ArrowRightCircle className="h-6 w-6 text-slate-200 group-hover:text-emerald-600 transition-all flex-shrink-0" />
                      </motion.div>
                    ))
                  )}
               </div>
            </div>

            {/* Neural Health Diagnostics */}
            <div className="premium-card p-10 relative overflow-hidden group border-emerald-100">
               <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-125 transition-all"><CheckCircle2 className="h-48 w-48 text-emerald-900" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-4"><Activity className="h-7 w-7 text-emerald-600" /> Neural Health Diagnostics</h3>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {['Sensors', 'Pumps', 'Network', 'AI Service'].map(m => (
                    <div key={m} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center text-center">
                       <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 mb-3" />
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{m}</span>
                       <span className="text-xs font-black text-emerald-600 uppercase italic mt-1 tracking-tighter">Healthy</span>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-10">
             {/* Alert Rules Config — Admin only */}
             <div className="premium-card bg-emerald-900 text-white !border-none p-10 shadow-premium relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:rotate-12 transition-transform duration-1000"><Bell className="h-40 w-40" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400">
                  {isAdmin ? 'Alert Configuration' : 'Communication Node'}
                </h4>
                {isAdmin ? (
                  <>
                    <p className="text-slate-200 text-sm font-medium leading-relaxed mb-8">Configure alert rules, thresholds, and notification channels for all zones.</p>
                    <div className="space-y-4 mb-8">
                      {[
                        { l: 'EC Threshold', v: '> 2.5 mS/cm' },
                        { l: 'pH Range',     v: '6.0 – 7.5'  },
                        { l: 'Moisture Low', v: '< 35%'       },
                      ].map(rule => (
                        <div key={rule.l} className="flex justify-between items-center group/item hover:bg-white/5 p-3 rounded-xl transition-all border border-transparent hover:border-white/10">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{rule.l}</span>
                          <span className="text-[10px] font-black text-emerald-400 italic">{rule.v}</span>
                        </div>
                      ))}
                    </div>
                    <button className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white transition-all flex items-center justify-center gap-2">
                      <Settings2 className="h-4 w-4" /> Manage Alert Rules
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-slate-200 text-sm font-medium leading-relaxed mb-10">Neural Alerts have been broadcasted across all operational zones. Mobile notifications pushed to administrators.</p>
                    <div className="flex items-center gap-2 px-4 py-3 bg-white/5 rounded-2xl border border-white/10">
                      <Lock className="h-3.5 w-3.5 text-slate-400" />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Rule Config: Admin Only</span>
                    </div>
                  </>
                )}
             </div>
             <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AlertsPage
