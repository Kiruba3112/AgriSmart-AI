import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import WaterChart from '../components/dashboard/WaterChart'
import AINotifications from '../components/dashboard/AINotifications'
import { Droplets, Activity, Zap, CheckCircle2, CloudRain, Maximize2, ArrowUpRight, BarChart3, Clock, Database, Map as MapIcon } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import { motion } from 'framer-motion'

const DashboardPage: React.FC = () => {
  const { waterData, zones } = useDashboardStore()

  return (
    <DashboardLayout 
      title="Strategic Portal Monitor" 
      subtitle="Enterprise-wide agricultural telemetry and autonomous system feedback" 
      activeModule="dashboard"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Water Efficiency" value="94.2" unit="%" trend="up" change={5.8} icon={Droplets} color="emerald" />
          <KPICard title="Strategic Health" value="98.2" icon={CheckCircle2} color="primary" />
          <KPICard title="Avg. Soil Moisture" value="34.8" unit="%" trend="up" change={2.4} icon={CloudRain} color="blue" />
          <KPICard title="System Consumption" value="2.1" unit="kWh" trend="down" icon={Zap} color="purple" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-12">
               <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black text-slate-900 font-plus">Enterprise Telemetry</h3>
                  <button className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-2 group transition-all hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-700">
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-[10px] font-black uppercase tracking-widest px-2 opacity-0 group-hover:opacity-100 transition-opacity">Full Data Feed</span>
                  </button>
               </div>
               <WaterChart data={waterData} />
            </div>

            <div className="premium-card !p-0 overflow-hidden">
               <div className="px-10 py-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700"><MapIcon className="h-5 w-5" /></div>
                     <h3 className="font-extrabold text-slate-900 font-plus">Zone System Calibration</h3>
                  </div>
                  <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline px-4 py-2 bg-emerald-50 rounded-xl">View Geospatial Hub</button>
               </div>
               <div className="p-0">
                  <table className="w-full text-left">
                     <thead className="bg-slate-50/50">
                        <tr className="border-b border-slate-100 uppercase text-[10px] font-black text-slate-400 tracking-widest">
                           <th className="px-10 py-6">Sector Unit</th>
                           <th className="px-10 py-6">Hydration Threshold</th>
                           <th className="px-10 py-6">Molecular Health</th>
                           <th className="px-10 py-6">Dosing State</th>
                           <th className="px-10 py-6">Navigation</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {zones.slice(0, 4).map(z => (
                           <tr key={z.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                              <td className="px-10 py-6">
                                 <div className="flex flex-col">
                                    <span className="text-sm font-black text-slate-900 group-hover:text-emerald-700 transition-colors uppercase font-plus">{z.name}</span>
                                    <span className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-widest">{z.crop}</span>
                                 </div>
                              </td>
                              <td className="px-10 py-6">
                                 <span className="text-sm font-black text-slate-800">{z.moisture}%</span>
                                 <div className="w-20 h-1 bg-slate-100 rounded-full mt-2.5 overflow-hidden">
                                    <div className="h-full bg-emerald-500" style={{ width: `${z.moisture}%` }} />
                                 </div>
                              </td>
                              <td className="px-10 py-6">
                                 <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-[10px] font-black uppercase tracking-tighter">PH:{z.ph} | EC:{z.ec}</span>
                              </td>
                              <td className="px-10 py-6">
                                 <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
                                    <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest italic">Optimized</span>
                                 </div>
                              </td>
                              <td className="px-10 py-6 text-slate-300 group-hover:text-emerald-600 transition-all"><ArrowUpRight className="h-5 w-5" /></td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="premium-card bg-emerald-600 text-white !border-none p-10 shadow-premium relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-2 opacity-5 scale-150 rotate-12 transition-transform duration-700 group-hover:scale-125"><Zap className="h-40 w-40" /></div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 opacity-70">Strategic Health Score</h4>
               <div className="text-6xl font-black mb-8 tracking-tighter italic">98.2</div>
               <p className="text-emerald-100 text-xs font-bold leading-relaxed mb-10 font-manrope">Current operational metrics across all 12 experimental sectors meet the predefined hackathon performance standards.</p>
               <button className="w-full py-4 bg-white/10 hover:bg-white/20 text-white rounded-[24px] font-bold text-[10px] uppercase tracking-[0.2em] border border-white/20 backdrop-blur-md shadow-2xl transition-all">Download Audit Dataset</button>
            </div>
            <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DashboardPage
