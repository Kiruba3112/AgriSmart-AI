import React, { useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import WaterChart from '../components/dashboard/WaterChart'
import AINotifications from '../components/dashboard/AINotifications'
import { Droplets, Wind, Thermometer, CloudRain, Timer, Sun, Maximize2, Zap, Sprout, AlertCircle, Lock, Play, Square, Plus, Edit3 } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import { useAuthStore } from '../store/useAuthStore'
import { motion } from 'framer-motion'

const IrrigationPage: React.FC = () => {
  const { waterData } = useDashboardStore()
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'
  const [pumpActive, setPumpActive] = useState(true)

  // Filter schedules to only show nodes belonging to assigned zones for non-admins
  const activeSchedules = [
    { id: 1, zone: 'Zone A', node: 'Node A-01', time: '08:00 AM - 10:00 AM', status: 'Calibration Complete' },
    { id: 2, zone: 'Zone B', node: 'Node B-01', time: '09:00 AM - 11:30 AM', status: 'Optimizing' },
    { id: 3, zone: 'Zone C', node: 'Node C-01', time: '10:00 AM - 12:00 PM', status: 'Standby' },
  ].filter(s => isAdmin || user?.assignedZones?.includes(s.zone))

  return (
    <DashboardLayout 
      title="Hydration Intelligence Hub" 
      subtitle={isAdmin
        ? 'Autonomous irrigation logic and real-time ET-based supply feedback'
        : `Monitoring active nodes for: ${user?.assignedZones?.join(', ')}`
      }
      activeModule="irrigation"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Water Efficiency" value="94.2" unit="%" trend="up" change={5.8} icon={Droplets} color="emerald" />
          <KPICard title="ET Rate" value="4.2" unit="mm/d" trend="down" icon={Thermometer} color="blue" />
          <KPICard title="Forecast" value="Partly Cloudy" icon={Wind} color="purple" />
          <KPICard title="Pump Uptime" value="100" unit="%" icon={Zap} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-10">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-slate-900 font-plus">Managed Demand vs Supply</h3>
                {isAdmin && (
                  <button className="p-3 bg-slate-50 rounded-xl border border-slate-100"><Maximize2 className="h-5 w-5 text-slate-400" /></button>
                )}
              </div>
              <WaterChart data={waterData} />
            </div>

            {/* Irrigation Schedules */}
            <div className="premium-card !p-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                    <Timer className="h-6 w-6 text-emerald-600" />
                    Active Node Scheduling
                  </h3>
                  {!isAdmin && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Filtered by your assigned areas</p>}
                </div>
                {isAdmin && (
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20 hover:bg-emerald-700 transition-all">
                    <Plus className="h-3.5 w-3.5" /> Add Schedule
                  </button>
                )}
              </div>
              <div className="space-y-6">
                {activeSchedules.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-[28px] group hover:bg-emerald-50/50 hover:border-emerald-200 transition-all">
                    <div className="flex items-center gap-5">
                      <div className="p-3 bg-white rounded-2xl shadow-sm"><Sprout className="h-5 w-5 text-emerald-600" /></div>
                      <div>
                        <div className="text-sm font-black text-slate-900">{item.node} <span className="text-[10px] text-slate-400 ml-2">({item.zone})</span></div>
                        <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">
                          Status: <span className="text-emerald-600">{item.status}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-xs font-black text-slate-900">08:00 AM - 10:00 AM</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Cycle Duration: 120m</div>
                      </div>
                      {isAdmin ? (
                        <div className="flex items-center gap-2">
                          <button className="p-2 bg-slate-100 rounded-xl hover:bg-slate-200 transition-all" title="Edit">
                            <Edit3 className="h-3.5 w-3.5 text-slate-600" />
                          </button>
                        </div>
                      ) : (
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {!isAdmin && (
                <div className="mt-6 flex items-center gap-3 px-5 py-3 bg-amber-50 border border-amber-200 rounded-2xl">
                  <Lock className="h-4 w-4 text-amber-500 flex-shrink-0" />
                  <p className="text-xs font-bold text-amber-700">Editing schedules requires Admin access.</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-10">
            {/* Pump Control — Admin only */}
            <div className={`premium-card !border-none p-10 shadow-premium group overflow-hidden relative ${isAdmin ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
               <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:scale-150 group-hover:rotate-12 duration-1000 transition-transform"><Sun className="h-40 w-40" /></div>
               <h4 className={`text-[10px] font-black uppercase tracking-[0.2em] mb-3 ${isAdmin ? 'opacity-60' : 'text-slate-400'}`}>
                 {isAdmin ? 'Climate Strategic Assessment' : 'Irrigation Status (Read-Only)'}
               </h4>
               {isAdmin ? (
                 <>
                   <p className="text-lg font-bold leading-relaxed mb-8">Upcoming rainfall (85% prob) detected in next 6h. Strategic irrigation postponement active across all sectors.</p>
                   <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest mb-10">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/20"><AlertCircle className="h-4 w-4" /> AUTO-HOLD</div>
                   </div>
                   <div className="flex gap-3">
                     <button
                       onClick={() => setPumpActive(!pumpActive)}
                       className={`flex-1 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] border backdrop-blur-md flex items-center justify-center gap-2 transition-all ${
                         pumpActive ? 'bg-red-500/20 border-red-300/30 hover:bg-red-500/30' : 'bg-emerald-500/20 border-emerald-300/30 hover:bg-emerald-500/30'
                       }`}
                     >
                       {pumpActive ? <><Square className="h-4 w-4" /> Stop Pump</> : <><Play className="h-4 w-4" /> Start Pump</>}
                     </button>
                     <button className="flex-1 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] border border-white/20 backdrop-blur-md">Manual Override</button>
                   </div>
                 </>
               ) : (
                 <>
                   <div className="flex items-center gap-3 mb-6">
                     <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50" />
                     <span className="text-sm font-black text-slate-700 uppercase tracking-wider">Irrigation: Active</span>
                   </div>
                   <p className="text-sm text-slate-500 font-medium leading-relaxed mb-6">Next scheduled run at 08:00 AM. ET demand: 4.2 mm/day.</p>
                   <div className="flex items-center gap-3 px-4 py-3 bg-white rounded-2xl border border-slate-200">
                     <Lock className="h-4 w-4 text-slate-400" />
                     <p className="text-xs font-bold text-slate-500">Start/Stop controls require Admin role.</p>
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

export default IrrigationPage
