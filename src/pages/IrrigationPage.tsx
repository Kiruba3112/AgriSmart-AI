import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import WaterChart from '../components/dashboard/WaterChart'
import AINotifications from '../components/dashboard/AINotifications'
import { Droplets, Wind, Thermometer, CloudRain, Timer, Sun, Maximize2, Zap, Sprout, AlertCircle } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import { motion } from 'framer-motion'

const IrrigationPage: React.FC = () => {
  const { waterData } = useDashboardStore()

  return (
    <DashboardLayout 
      title="Hydration Intelligence Hub" 
      subtitle="Autonomous irrigation logic and real-time ET-based supply feedback" 
      activeModule="irrigation"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Water Efficiency" value="94.2" unit="%" trend="up" change={5.8} icon={Droplets} color="emerald" />
          <KPICard title="ET Rate" value="4.2" unit="mm/d" trend="down" icon={Thermometer} color="blue" />
          <KPICard title="Forecast" value="Partly Cloudly" icon={Wind} color="purple" />
          <KPICard title="Pump Uptime" value="100" unit="%" icon={Zap} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-10">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-slate-900 font-plus">Demand vs supply Telemetry</h3>
                <button className="p-3 bg-slate-50 rounded-xl border border-slate-100"><Maximize2 className="h-5 w-5 text-slate-400" /></button>
              </div>
              <WaterChart data={waterData} />
            </div>

            <div className="premium-card !p-10">
              <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <Timer className="h-6 w-6 text-emerald-600" />
                Active Node Scheduling
              </h3>
              <div className="space-y-6">
                 {[1, 2, 3, 4].map(idx => (
                    <div key={idx} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-[28px] group hover:bg-emerald-50/50 hover:border-emerald-200 transition-all cursor-pointer">
                       <div className="flex items-center gap-5">
                          <div className="p-3 bg-white rounded-2xl shadow-sm"><Sprout className="h-5 w-5 text-emerald-600" /></div>
                          <div>
                             <div className="text-sm font-black text-slate-900">Hydration Node A-0{idx}</div>
                             <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Status: <span className="text-emerald-600">Calibration Complete</span></div>
                          </div>
                       </div>
                       <div className="flex items-center gap-10">
                          <div className="text-right">
                             <div className="text-xs font-black text-slate-900">08:00 AM - 10:00 AM</div>
                             <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Cycle Duration: 120m</div>
                          </div>
                          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse" />
                       </div>
                    </div>
                 ))}
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="premium-card bg-emerald-700 text-white !border-none p-10 shadow-premium group overflow-hidden relative">
               <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:scale-150 group-hover:rotate-12 duration-1000 transition-transform"><Sun className="h-40 w-40" /></div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-3 opacity-60">Climate Strategic Assessment</h4>
               <p className="text-lg font-bold leading-relaxed mb-8">Upcoming rainfall (85% prob) detected in next 6h. Strategic irrigation postponement active across all sectors.</p>
               <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest mb-10">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/20"><AlertCircle className="h-4 w-4" /> AUTO-HOLD</div>
               </div>
               <button className="w-full py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] border border-white/20 backdrop-blur-md">Manual Override</button>
            </div>
            <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default IrrigationPage
