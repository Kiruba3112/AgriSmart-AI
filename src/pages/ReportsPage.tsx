import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import { FileText, Download, ShieldCheck, CheckCircle2, Activity, Filter, Clock, FileSearch, HardDrive } from 'lucide-react'
import { motion } from 'framer-motion'

// Reports is Admin-only (route protection already handles non-admins)
const ReportsPage: React.FC = () => {
  return (
    <DashboardLayout
      title="Enterprise Reporting Terminal"
      subtitle="Automated audit generation, compliance metadata, and historical document compilation hub"
      activeModule="reports"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Total Audits"  value="442"  icon={FileSearch} color="emerald" />
          <KPICard title="Compliance"    value="99.8" unit="%" trend="up" change={0.1} icon={ShieldCheck} color="blue" />
          <KPICard title="Storage Used"  value="1.2"  unit="GB" trend="up" icon={HardDrive} color="purple" />
          <KPICard title="Export Status" value="Online" icon={Activity} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">

            {/* Audit Log Table */}
            <div className="premium-card !p-0 overflow-hidden">
               <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700 shadow-sm"><FileText className="h-5 w-5" /></div>
                     <h3 className="font-extrabold text-slate-900 font-plus text-xl">Recent Audit Logs</h3>
                  </div>
                  <div className="flex items-center gap-3">
                     <button className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 hover:text-emerald-700 hover:border-emerald-200 transition-all"><Filter className="h-5 w-5" /></button>
                     <button className="px-6 py-3 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20 transition-all active:scale-95 hover:bg-emerald-700">
                       Generate Global Report
                     </button>
                  </div>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left">
                     <thead className="bg-slate-50/50">
                        <tr className="border-b border-slate-100 uppercase text-[10px] font-black text-slate-400 tracking-widest underline decoration-emerald-200">
                           <th className="px-10 py-6">Audit ID</th>
                           <th className="px-10 py-6">Scope</th>
                           <th className="px-10 py-6">Zone</th>
                           <th className="px-10 py-6">Timestamp</th>
                           <th className="px-10 py-6">Consistency</th>
                           <th className="px-10 py-6">Export</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100">
                        {[
                          { id: 'AUD-9201', scope: 'Irrigation Efficiency',  zone: 'Zone A', time: '2026-03-29 10:42', c: '98.5%' },
                          { id: 'AUD-9204', scope: 'Global Fertigation',     zone: 'All',    time: '2026-03-29 08:15', c: '100%'  },
                          { id: 'AUD-8842', scope: 'Water Quality Health',   zone: 'Zone B', time: '2026-03-28 22:30', c: '94.2%' },
                          { id: 'AUD-8712', scope: 'Pumping Efficiency',     zone: 'Zone C', time: '2026-03-28 17:12', c: '99.1%' },
                        ].map(log => (
                           <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                              <td className="px-10 py-6 font-black text-slate-900">{log.id}</td>
                              <td className="px-10 py-6 font-bold text-slate-500 uppercase text-[11px] tracking-widest">{log.scope}</td>
                              <td className="px-10 py-6">
                                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full text-[10px] font-black uppercase tracking-widest">{log.zone}</span>
                              </td>
                              <td className="px-10 py-6 text-xs text-slate-400 flex items-center gap-2"><Clock className="h-3 w-3" /> {log.time}</td>
                              <td className="px-10 py-6 font-black text-emerald-600 italic">{log.c}</td>
                              <td className="px-10 py-6 text-slate-300 group-hover:text-emerald-700 transition-all"><Download className="h-5 w-5" /></td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>

            {/* ESG Compliance */}
            <div className="premium-card !p-10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-125 transition-transform duration-1000"><CheckCircle2 className="h-48 w-48 text-emerald-900" /></div>
               <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-4"><ShieldCheck className="h-7 w-7 text-emerald-600" /> ESG Compliance Matrix</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {['Water Reuse', 'Nutrient Runoff', 'Energy Yield'].map(m => (
                    <div key={m} className="p-8 bg-slate-50/50 rounded-3xl border border-slate-100 flex flex-col items-center text-center shadow-inner hover:bg-emerald-50 transition-all border-b-8 border-b-emerald-400">
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">{m}</p>
                       <p className="text-3xl font-black text-slate-900 tracking-tight leading-none italic uppercase">Level A</p>
                       <p className="mt-4 text-[10px] font-extrabold text-emerald-600 uppercase tracking-tighter opacity-70">Strategic Standard</p>
                    </div>
                  ))}
               </div>
            </div>
          </div>

          <div className="space-y-10">
             {/* Download Hub */}
             <div className="premium-card bg-slate-900 text-white !border-none p-10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-1 opacity-5 group-hover:scale-125 transition-all"><Download className="h-48 w-48" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400">Export Compilation Hub</h4>
                <div className="space-y-6 mb-10">
                   {[
                      { l: 'Full Seasonal Analytics', s: '42MB', f: 'PDF'  },
                      { l: 'Borewell Health History', s: '12MB', f: 'CSV'  },
                      { l: 'Compliance Audit Pack',   s: '4MB',  f: 'PDF'  }
                   ].map(n => (
                      <div key={n.l} className="flex justify-between items-center group/item hover:bg-white/5 p-3 rounded-xl transition-all cursor-pointer border border-transparent hover:border-white/10">
                         <div className="flex flex-col">
                            <span className="text-xs font-bold text-slate-100 group-hover/item:text-emerald-400 transition-colors uppercase italic">{n.l}</span>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{n.s}</span>
                              <span className="text-[9px] font-black px-2 py-0.5 bg-emerald-900/50 text-emerald-400 rounded-full border border-emerald-800">{n.f}</span>
                            </div>
                         </div>
                         <Download className="h-4 w-4 text-slate-500 group-hover/item:text-emerald-400 transition-colors" />
                      </div>
                   ))}
                </div>
                <button className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-3xl font-black text-[10px] uppercase tracking-widest transform transition-all hover:translate-y-[-2px] shadow-2xl shadow-emerald-700/40">Request Global Snapshot</button>
             </div>
             <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default ReportsPage
