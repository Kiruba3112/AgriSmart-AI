import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import WaterChart from '../components/dashboard/WaterChart'
import CostEfficiencyChart from '../components/dashboard/CostEfficiencyChart'
import { BarChart3, TrendingUp, DollarSign, Activity, Maximize2, Database, ArrowUpRight, Zap, Droplets, Percent } from 'lucide-react'
import { motion } from 'framer-motion'
import { useDashboardStore } from '../store/useDashboardStore'

// Analytics is Admin-only — route protection handles non-admins.
// This page renders only for Admins.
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
          <KPICard title="Revenue Impact"    value="+$4.2k" trend="up" change={12.4} icon={DollarSign} color="emerald" />
          <KPICard title="Cost Savings"      value="84.5" unit="%" trend="up" icon={Percent} color="blue" />
          <KPICard title="Resource Score"    value="96.2" icon={Activity} color="purple" />
          <KPICard title="System Efficiency" value="HIGH"  icon={TrendingUp} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">

            {/* Economic Savings Chart */}
            <div className="premium-card !p-12">
               <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 font-plus tracking-tight capitalize">Economic Savings vs. Operation Efficiency</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mb-4 underline decoration-emerald-200">Historical Efficiency Feed</p>
                  </div>
                  <button className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 hover:text-emerald-700 hover:border-emerald-200 transition-all"><Maximize2 className="h-5 w-5" /></button>
               </div>
               <CostEfficiencyChart />
            </div>

            {/* Water Usage Trends */}
            <div className="premium-card !p-10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-125 transition-transform duration-1000"><Database className="h-48 w-48 text-emerald-900" /></div>
               <div className="flex items-center justify-between mb-8">
                 <h3 className="text-xl font-bold text-slate-900 border-b border-slate-50 pb-4">Temporal Water Usage Distribution</h3>
                 <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                   <Droplets className="h-4 w-4 text-emerald-600" />
                   <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest">All Zones</span>
                 </div>
               </div>
               <WaterChart data={waterData} />
            </div>

            {/* Zone-wise Efficiency Breakdown */}
            <div className="premium-card !p-0 overflow-hidden">
              <div className="px-10 py-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700"><BarChart3 className="h-5 w-5" /></div>
                  <h3 className="font-extrabold text-slate-900 font-plus">Zone-wise Performance Breakdown</h3>
                </div>
                <button className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline px-4 py-2 bg-emerald-50 rounded-xl">Export CSV</button>
              </div>
              <div className="p-0">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr className="border-b border-slate-100 uppercase text-[10px] font-black text-slate-400 tracking-widest">
                      <th className="px-10 py-6">Zone</th>
                      <th className="px-10 py-6">Crop</th>
                      <th className="px-10 py-6">Water Used</th>
                      <th className="px-10 py-6">Efficiency</th>
                      <th className="px-10 py-6">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { zone: 'Zone A', crop: 'Paddy',  water: '4,200 L', eff: '94.2%', trend: 'up'   },
                      { zone: 'Zone B', crop: 'Tomato', water: '2,850 L', eff: '96.8%', trend: 'up'   },
                      { zone: 'Zone C', crop: 'Chilli', water: '1,640 L', eff: '88.5%', trend: 'down' },
                    ].map(row => (
                      <tr key={row.zone} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                        <td className="px-10 py-6 font-black text-slate-900 uppercase">{row.zone}</td>
                        <td className="px-10 py-6 font-bold text-slate-500 text-sm">{row.crop}</td>
                        <td className="px-10 py-6 font-black text-slate-800"><Droplets className="h-3.5 w-3.5 inline text-blue-400 mr-1" />{row.water}</td>
                        <td className="px-10 py-6 font-black text-emerald-600 italic">{row.eff}</td>
                        <td className="px-10 py-6">
                          <span className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${row.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
                            <ArrowUpRight className={`h-3.5 w-3.5 ${row.trend === 'down' ? 'rotate-90' : ''}`} />
                            {row.trend === 'up' ? 'Improving' : 'Review'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-10">
             {/* Cost-Benefit Analysis */}
             <div className="premium-card bg-slate-900 text-white !border-none p-10 relative overflow-hidden group shadow-premium">
                <div className="absolute top-0 right-0 p-1 opacity-5 group-hover:scale-150 transition-transform duration-1000"><Database className="h-48 w-48" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400 underline decoration-emerald-800">Cost-Benefit Analysis</h4>
                <p className="text-slate-200 text-sm font-medium leading-relaxed mb-10 italic">Strategic resource reallocation has improved the liter-per-crop revenue ratio by $0.42 since final zone calibration.</p>
                <div className="grid grid-cols-1 gap-6 mb-10">
                   {[
                      { l: 'Borewell Efficiency', v: '98.5%', c: 'text-emerald-400' },
                      { l: 'Nutrient Saving',     v: '12.4%', c: 'text-blue-400'    },
                      { l: 'Power Consumption',   v: '-24.2%',c: 'text-amber-400'   }
                   ].map(n => (
                      <div key={n.l} className="flex justify-between items-center group/item hover:bg-white/5 p-4 rounded-2xl transition-all border border-white/5 hover:border-white/10">
                         <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{n.l}</span>
                         <span className={`text-[10px] font-black uppercase tracking-widest ${n.c} italic`}>{n.v}</span>
                      </div>
                   ))}
                </div>
                <button className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[24px] font-black text-[10px] uppercase tracking-widest shadow-2xl transition-all border border-emerald-500/50">Full Industrial Audit PDF</button>
             </div>

             {/* Sustainability Score */}
             <div className="premium-card p-10">
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-slate-400 flex items-center gap-2"><Zap className="h-3.5 w-3.5" /> Sustainability Metrics</h4>
               <div className="space-y-5">
                 {[
                   { l: 'Water Recycled',     v: 72, unit: '%' },
                   { l: 'Energy from Solar',  v: 38, unit: '%' },
                   { l: 'Fertiliser Waste ↓', v: 56, unit: '%' },
                 ].map(m => (
                   <div key={m.l} className="space-y-2">
                     <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-500">
                       <span>{m.l}</span>
                       <span className="text-emerald-600">{m.v}{m.unit}</span>
                     </div>
                     <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-50">
                       <motion.div initial={{ width: 0 }} animate={{ width: `${m.v}%` }} transition={{ duration: 1, ease: 'easeOut' }} className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600" />
                     </div>
                   </div>
                 ))}
               </div>
             </div>

             <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AnalyticsPage
