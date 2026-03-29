import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import { AlertTriangle, Bell, Info, ShieldAlert, CheckCircle2, Maximize2, Activity, Clock, Trash2, ArrowRightCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const AlertsPage: React.FC = () => {
  return (
    <DashboardLayout 
      title="Critical Alerts Terminal" 
      subtitle="Priority system logs, sensor drift detections, and neural error assessment" 
      activeModule="alerts"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Critical Issues" value="0" icon={ShieldAlert} color="emerald" />
          <KPICard title="System Warnings" value="2" icon={AlertTriangle} color="blue" />
          <KPICard title="Daily Alerts" value="14" icon={Bell} color="purple" />
          <KPICard title="Response Time" value="1.2" unit="s" icon={Activity} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            <div className="premium-card !p-0 overflow-hidden border-b-8 border-b-slate-100">
               <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                     <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700 shadow-sm"><AlertTriangle className="h-5 w-5" /></div>
                     <h3 className="font-extrabold text-slate-900 font-plus text-xl">Active Priority Alerts</h3>
                  </div>
                  <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 py-2 border border-slate-200 rounded-xl hover:text-red-600 hover:border-red-100 transition-all flex items-center gap-2 group"><Trash2 className="h-4 w-4" /> Clear All</button>
               </div>
               <div className="divide-y divide-slate-100">
                  {[
                    { l: 'Salinity Rise: Borewell 1', p: 'Critical', t: '2h ago', d: 'EC Level > 2.5 detected. Strategic postponement active.' },
                    { l: 'Motor Overheat: Sector Alpha', p: 'Warning', t: '4h ago', d: 'Temperature reaching 42°C. Cooling cycle initiated.' },
                    { l: 'Nitrogen Drift: Sector Beta', p: 'Advisory', t: '12h ago', d: 'Calibration required for Nutrient Node N-02.' },
                  ].map((alert, i) => (
                    <motion.div 
                      whileHover={{ x: 10 }}
                      key={i} 
                      className="p-10 flex items-start justify-between group hover:bg-slate-50 transition-all cursor-pointer"
                    >
                       <div className="flex gap-6 max-w-2xl">
                          <div className={`mt-1 p-3 rounded-2xl ${alert.p === 'Critical' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}><AlertTriangle className="h-5 w-5" /></div>
                          <div>
                             <div className="text-xl font-black text-slate-900 mb-2">{alert.l}</div>
                             <p className="text-sm font-medium text-slate-500 leading-relaxed">{alert.d}</p>
                             <div className="flex items-center gap-4 mt-6">
                                <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${alert.p === 'Critical' ? 'bg-red-600 text-white' : 'bg-amber-500 text-white'}`}>{alert.p} Priority</span>
                                <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1"><Clock className="h-3 w-3" /> {alert.t}</span>
                             </div>
                          </div>
                       </div>
                       <ArrowRightCircle className="h-6 w-6 text-slate-200 group-hover:text-emerald-600 transition-all" />
                    </motion.div>
                  ))}
               </div>
            </div>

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
             <div className="premium-card bg-emerald-900 text-white !border-none p-10 shadow-premium relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:rotate-12 transition-transform duration-1000"><Bell className="h-40 w-40" /></div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400">Communication Node</h4>
                <p className="text-slate-200 text-sm font-medium leading-relaxed mb-10">Neural Alerts have been successfully broadcasted across all 12 operational sectors. Mobile notifications pushed to 4 strategic administrators.</p>
                <button className="w-full py-5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl font-black text-[10px] uppercase tracking-widest text-white transition-all backdrop-blur-md">Manage Channels</button>
             </div>
             <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AlertsPage
