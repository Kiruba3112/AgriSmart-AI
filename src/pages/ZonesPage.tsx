import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import { Map as MapIcon, Layers, Thermometer, Droplets, MapPin, Maximize2, AlertCircle, CheckCircle2, Leaf, MoveRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store/useDashboardStore'

const ZonesPage: React.FC = () => {
  const { zones } = useDashboardStore()

  return (
    <DashboardLayout 
      title="Farm Zone Geospatial Control" 
      subtitle="Comprehensive map grid, soil metadata metrics, and sector-wise health calibration" 
      activeModule="zones"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Total Active Zones" value="12" icon={Layers} color="emerald" />
          <KPICard title="Avg. PH Stability" value="6.8" trend="optimal" icon={Thermometer} color="blue" />
          <KPICard title="Water Saturation" value="48.5" unit="%" trend="up" change={1.2} icon={Droplets} color="purple" />
          <KPICard title="Global Health" value="98.2" icon={CheckCircle2} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-10 bg-emerald-50/20 border-emerald-100 shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 flex items-center justify-center opacity-10 select-none pointer-events-none">
                  <MapIcon className="h-96 w-96 text-emerald-300" />
               </div>
               <div className="flex items-center justify-between mb-12 relative z-10">
                  <h3 className="text-2xl font-black text-slate-900 font-plus">Geospatial Sector Grid</h3>
                  <div className="flex items-center gap-4">
                     <button className="p-3 bg-white rounded-xl border border-slate-100 shadow-sm"><Maximize2 className="h-5 w-5 text-slate-400" /></button>
                     <button className="px-5 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20">Add Deployment</button>
                  </div>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                  {zones.map(zone => (
                    <motion.div 
                      whileHover={{ y: -5 }}
                      key={zone.id} 
                      className={`p-8 bg-white/90 backdrop-blur-xl border border-slate-100 rounded-[32px] shadow-soft cursor-pointer group hover:bg-emerald-50 transition-all border-b-8 ${zone.status === 'optimal' ? 'border-b-emerald-500' : 'border-b-amber-500'}`}
                    >
                       <div className="flex items-center justify-between mb-8">
                          <div className="flex items-center gap-4">
                             <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-emerald-100 transition-colors"><MapPin className="h-4 w-4 text-emerald-700" /></div>
                             <h4 className="font-black text-slate-900 uppercase tracking-tight">{zone.name}</h4>
                          </div>
                          <div className={`w-3 h-3 rounded-full ${zone.status === 'optimal' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-bounce'}`} />
                       </div>
                       <div className="grid grid-cols-2 gap-6 text-[11px] font-black text-slate-500 uppercase tracking-widest mb-8">
                          <div>PH: <span className="text-slate-900 ml-1">{zone.ph}</span></div>
                          <div>EC: <span className="text-slate-900 ml-1">{zone.ec}</span></div>
                          <div>TDS: <span className="text-slate-900 ml-1">{zone.tds}</span></div>
                          <div>MOIST: <span className="text-slate-900 ml-1">{zone.moisture}%</span></div>
                       </div>
                       <button className="w-full py-4 border-2 border-slate-100 text-slate-400 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                          Recalibrate Node <MoveRight className="h-4 w-4" />
                       </button>
                    </motion.div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-10">
             <div className="premium-card p-10 bg-slate-900 text-white !border-none transition-all group overflow-hidden relative">
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-110 transition-transform duration-1000"><Leaf className="h-48 w-48" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400">NPK Soil Saturation</h4>
                <div className="space-y-8">
                   {[
                      { l: 'Nitrogen', v: 'OPTIMAL', c: 'bg-emerald-500' },
                      { l: 'Phosphorus', v: 'HIGH', c: 'bg-blue-500' },
                      { l: 'Potassium', v: 'OPTIMAL', c: 'bg-purple-500' }
                   ].map(n => (
                      <div key={n.l} className="space-y-3">
                         <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60"><span>{n.l}</span><span>{n.v}</span></div>
                         <div className="h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700"><motion.div initial={{ width: 0 }} animate={{ width: '82%' }} className={`h-full ${n.c}`} /></div>
                      </div>
                   ))}
                </div>
                <button className="w-full py-4 mt-12 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all backdrop-blur-md">Full Mineral Calibration</button>
             </div>
             <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default ZonesPage
