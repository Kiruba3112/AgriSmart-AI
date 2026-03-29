import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import { Map as MapIcon, Layers, Thermometer, Droplets, MapPin, Maximize2, CheckCircle2, Leaf, MoveRight, Plus, Edit3, Trash2, Lock } from 'lucide-react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store/useDashboardStore'
import { useAuthStore } from '../store/useAuthStore'

const ZonesPage: React.FC = () => {
  const { zones } = useDashboardStore()
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  // Users only see their assigned zones
  const visibleZones = isAdmin
    ? zones
    : zones.filter(z => user?.assignedZones?.includes(z.name))

  return (
    <DashboardLayout
      title="Farm Zone Geospatial Control"
      subtitle={isAdmin
        ? 'Comprehensive map grid, soil metadata metrics, and sector-wise health calibration'
        : 'Your assigned zones — view-only access'
      }
      activeModule="zones"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title={isAdmin ? 'Total Active Zones' : 'Your Assigned Zones'} value={String(visibleZones.length)} icon={Layers} color="emerald" />
          <KPICard title="Avg. PH Stability" value="6.8" trend="optimal" icon={Thermometer} color="blue" />
          <KPICard title="Water Saturation" value="48.5" unit="%" trend="up" change={1.2} icon={Droplets} color="purple" />
          <KPICard title="Global Health" value="98.2" icon={CheckCircle2} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">

            {/* Zone Grid */}
            <div className="premium-card !p-10 bg-emerald-50/20 border-emerald-100 shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center opacity-10 select-none pointer-events-none">
                  <MapIcon className="h-96 w-96 text-emerald-300" />
               </div>
               <div className="flex items-center justify-between mb-12 relative z-10">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 font-plus">Geospatial Sector Grid</h3>
                    {!isAdmin && (
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
                        <Lock className="h-3 w-3" /> View-only — {visibleZones.length} zone(s) assigned to you
                      </p>
                    )}
                  </div>
                  {isAdmin && (
                    <div className="flex items-center gap-4">
                       <button className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm hover:border-emerald-200 transition-all"><Maximize2 className="h-5 w-5 text-slate-400" /></button>
                       <button className="flex items-center gap-2 px-5 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20 hover:bg-emerald-700 transition-all">
                         <Plus className="h-4 w-4" /> Add Zone
                       </button>
                    </div>
                  )}
               </div>

               {visibleZones.length === 0 ? (
                 <div className="flex flex-col items-center justify-center py-20 text-center relative z-10">
                   <MapPin className="h-12 w-12 text-slate-200 mb-4" />
                   <p className="text-sm font-bold text-slate-400">No zones assigned to your account.</p>
                   <p className="text-xs text-slate-300 mt-1">Contact your administrator to assign zones.</p>
                 </div>
               ) : (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                    {visibleZones.map(zone => (
                      <motion.div
                        whileHover={{ y: -5 }}
                        key={zone.id}
                        className={`p-8 bg-white/90 backdrop-blur-xl border border-slate-100 rounded-[32px] shadow-soft cursor-pointer group hover:bg-emerald-50 transition-all border-b-8 ${zone.status === 'optimal' ? 'border-b-emerald-500' : 'border-b-amber-500'}`}
                      >
                         <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                               <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-emerald-100 transition-colors"><MapPin className="h-4 w-4 text-emerald-700" /></div>
                               <div>
                                 <h4 className="font-black text-slate-900 uppercase tracking-tight">{zone.name}</h4>
                                 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{zone.crop}</p>
                               </div>
                            </div>
                            <div className={`w-3 h-3 rounded-full ${zone.status === 'optimal' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-bounce'}`} />
                         </div>
                         <div className="grid grid-cols-2 gap-6 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-8">
                            <div>PH: <span className="text-slate-900 ml-1">{zone.ph}</span></div>
                            <div>EC: <span className="text-slate-900 ml-1">{zone.ec}</span></div>
                            <div>TDS: <span className="text-slate-900 ml-1">{zone.tds}</span></div>
                            <div>MOIST: <span className="text-slate-900 ml-1">{zone.moisture}%</span></div>
                         </div>
                         {isAdmin ? (
                           <div className="flex gap-3">
                             <button className="flex-1 py-3 border-2 border-slate-100 text-slate-400 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                               <Edit3 className="h-3.5 w-3.5" /> Edit Zone
                             </button>
                             <button className="p-3 border-2 border-slate-100 rounded-2xl text-slate-300 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all">
                               <Trash2 className="h-4 w-4" />
                             </button>
                           </div>
                         ) : (
                           <div className="flex items-center gap-2 py-3 border-2 border-slate-100 rounded-2xl justify-center">
                             <Lock className="h-3.5 w-3.5 text-slate-300" />
                             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">View Only</span>
                           </div>
                         )}
                      </motion.div>
                    ))}
                 </div>
               )}
            </div>
          </div>

          <div className="space-y-10">
             {/* NPK Soil Saturation */}
             <div className="premium-card p-10 bg-slate-900 text-white !border-none transition-all group overflow-hidden relative">
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-110 transition-transform duration-1000"><Leaf className="h-48 w-48" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400">NPK Soil Saturation</h4>
                <div className="space-y-8">
                   {[
                      { l: 'Nitrogen', v: 'OPTIMAL', c: 'bg-emerald-500' },
                      { l: 'Phosphorus', v: 'HIGH',    c: 'bg-blue-500'   },
                      { l: 'Potassium', v: 'OPTIMAL', c: 'bg-purple-500' }
                   ].map(n => (
                      <div key={n.l} className="space-y-3">
                         <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60"><span>{n.l}</span><span>{n.v}</span></div>
                         <div className="h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
                           <motion.div initial={{ width: 0 }} animate={{ width: '82%' }} className={`h-full ${n.c}`} />
                         </div>
                      </div>
                   ))}
                </div>
                {isAdmin ? (
                  <button className="w-full py-4 mt-12 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all backdrop-blur-md">Full Mineral Calibration</button>
                ) : (
                  <div className="w-full py-4 mt-12 flex items-center justify-center gap-2 bg-white/5 border border-white/10 rounded-2xl">
                    <Lock className="h-3.5 w-3.5 text-slate-500" />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Calibration: Admin Only</span>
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

export default ZonesPage
