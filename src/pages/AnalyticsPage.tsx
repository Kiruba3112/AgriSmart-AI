import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import WaterChart from '../components/dashboard/WaterChart'
import CostEfficiencyChart from '../components/dashboard/CostEfficiencyChart'
import { BarChart3, TrendingUp, DollarSign, Activity, Maximize2, Database, Layers, ArrowUpRight, Zap, Droplets, Leaf, Percent } from 'lucide-react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store/useDashboardStore'

const AnalyticsPage: React.FC = () => {
  const { waterData } = useDashboardStore()

  return (
    <DashboardLayout 
      title="Strategic Analytics Hub" 
      subtitle="Comprehensive economic intelligence, temporal consumption trends, and cost-benefit analysis benchmarking" 
      activeModule="analytics"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Revenue Impact" value="+$4.2k" trend="up" change={12.4} icon={DollarSign} color="emerald" />
          <KPICard title="Cost Savings" value="84.5" unit="%" trend="up" icon={Percent} color="blue" />
          <KPICard title="Resource Score" value="96.2" icon={Activity} color="purple" />
          <KPICard title="System Efficiency" value="HIGH" icon={TrendingUp} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-12">
               <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 font-plus tracking-tight capitalize">Economic Savings vs. Operation Efficiency</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-4 underline decoration-emerald-200">Historical Efficiency Feed</p>
                  </div>
                  <button className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 hover:text-emerald-700 transition-all"><Maximize2 className="h-5 w-5" /></button>
               </div>
               <CostEfficiencyChart />
            </div>

            <div className="premium-card !p-10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-125 transition-all"><Database className="h-48 w-48 text-emerald-900" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-8 border-b border-slate-50 pb-4">Temporal Resource Distribution</h3>
               <WaterChart data={waterData} />
            </div>
          </div>

          <div className="space-y-10">
             <div className="premium-card bg-slate-900 text-white !border-none p-10 relative overflow-hidden group shadow-premium">
                <div className="absolute top-0 right-0 p-1 opacity-5 group-hover:scale-150 transition-transform duration-1000"><Database className="h-48 w-48" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400 underline decoration-emerald-800">Cost-Benefit Analysis</h4>
                <p className="text-slate-200 text-sm font-medium leading-relaxed mb-10 italic">Strategic resource reallocation has improved the liter-per-crop revenue ratio by $0.42 since final sector calibration.</p>
                <div className="grid grid-cols-1 gap-6 mb-10">
                   {[
                      { l: 'Borewell Efficiency', v: '98.5%', c: 'text-emerald-400' },
                      { l: 'Nutrient Saving', v: '12.4%', c: 'text-blue-400' },
                      { l: 'Power Consumption', v: '-24.2%', c: 'text-amber-400' }
                   ].map(n => (
                      <div key={n.l} className="flex justify-between items-center group/item hover:bg-white/5 p-4 rounded-2xl transition-all border border-white/5 hover:border-white/10">
                         <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{n.l}</span>
                         <span className={`text-[10px] font-black uppercase tracking-widest ${n.c} italic`}>{n.v}</span>
                      </div>
                   ))}
                </div>
                <button className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-2xl transition-all border border-emerald-500/50">Full Industrial Audit PDF</button>
             </div>
             <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AnalyticsPage
