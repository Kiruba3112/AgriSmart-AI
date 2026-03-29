import React from 'react'
import { motion } from 'framer-motion'
import { 
  Droplets, 
  FlaskConical, 
  Activity, 
  ChevronRight, 
  Lock 
} from 'lucide-react'
import { useAuthStore } from '../../store/useAuthStore'
import { useDashboardStore } from '../../store/useDashboardStore'

const ZoneTable: React.FC = () => {
  const { user } = useAuthStore()
  const { zones } = useDashboardStore()
  const isAdmin = user?.role === 'admin'

  // Filter zones for Field Worker, show all for Admin
  const visibleZones = isAdmin 
    ? zones 
    : zones.filter(z => user?.assignedZones?.includes(z.name))

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return 'bg-emerald-500'
      case 'warning': return 'bg-amber-500'
      case 'critical': return 'bg-red-500'
      default: return 'bg-slate-400'
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-separate border-spacing-y-4">
        <thead>
          <tr className="text-[10px] font-black uppercase tracking-widest text-slate-400">
            <th className="px-6 pb-2">Operational Sector</th>
            <th className="px-6 pb-2 text-center">Moisture Hub</th>
            <th className="px-6 pb-2 text-center">Chemical PH</th>
            <th className="px-6 pb-2 text-center">Conductivity (EC)</th>
            <th className="px-6 pb-2 text-center">Neural Status</th>
            <th className="px-6 pb-2"></th>
          </tr>
        </thead>
        <tbody className="space-y-4">
          {visibleZones.map((zone, idx) => (
            <motion.tr 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={zone.id} 
              className="bg-white group hover:bg-emerald-50/30 transition-all cursor-pointer border border-transparent hover:border-emerald-100 rounded-2xl shadow-sm"
            >
              <td className="px-6 py-5 rounded-l-2xl border-y border-l border-slate-50 group-hover:border-emerald-100">
                <div className="flex items-center gap-4">
                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-white shadow-lg ${
                     idx === 0 ? 'bg-emerald-600' : idx === 1 ? 'bg-blue-600' : 'bg-purple-600'
                   }`}>
                     {zone.name.split(' ')[1]}
                   </div>
                   <div>
                     <div className="text-sm font-black text-slate-900">{zone.name}</div>
                     <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{zone.crop}</div>
                   </div>
                </div>
              </td>
              
              <td className="px-6 py-5 border-y border-slate-50 group-hover:border-emerald-100">
                <div className="flex flex-col items-center">
                   <div className="flex items-center gap-2 mb-1">
                      <Droplets className="h-3 w-3 text-blue-500" />
                      <span className="text-sm font-black text-slate-900">{zone.moisture}%</span>
                   </div>
                   <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${zone.moisture}%` }} />
                   </div>
                </div>
              </td>

              <td className="px-6 py-5 border-y border-slate-50 group-hover:border-emerald-100 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl group-hover:bg-white transition-all">
                  <FlaskConical className="h-3 w-3 text-purple-500" />
                  <span className="text-xs font-black text-slate-700">{zone.ph}</span>
                </div>
              </td>

              <td className="px-6 py-5 border-y border-slate-50 group-hover:border-emerald-100 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl group-hover:bg-white transition-all">
                  <Activity className="h-3 w-3 text-emerald-500" />
                  <span className="text-xs font-black text-slate-700">{zone.ec} <span className="text-[8px] opacity-40">mS</span></span>
                </div>
              </td>

              <td className="px-6 py-5 border-y border-slate-50 group-hover:border-emerald-100 text-center">
                 <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${getStatusColor(zone.status)} animate-pulse`} />
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">{zone.status}</span>
                    </div>
                 </div>
              </td>

              <td className="px-6 py-5 rounded-r-2xl border-y border-r border-slate-50 group-hover:border-emerald-100">
                 <div className="flex justify-end">
                    {isAdmin ? (
                       <button className="p-2 bg-slate-100 rounded-xl text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                          <ChevronRight className="h-4 w-4" />
                       </button>
                    ) : (
                       <div className="p-2 bg-slate-50 rounded-xl text-slate-300">
                          <Lock className="h-3 w-3" />
                       </div>
                    )}
                 </div>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ZoneTable
