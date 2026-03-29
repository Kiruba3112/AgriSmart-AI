import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Info, AlertTriangle, CheckCircle2 } from 'lucide-react'
import { useDashboardStore } from '../../store/useDashboardStore'

const AINotifications: React.FC = () => {
  const notifications = useDashboardStore(state => state.notifications)

  return (
    <div className="premium-card p-8 h-full flex flex-col relative overflow-hidden">
      {/* Dynamic Background Element */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 opacity-50 rounded-full translate-x-12 -translate-y-12" />
      
      <div className="flex items-center justify-between mb-10 relative">
        <div className="flex items-center gap-4">
          <div className="p-2.5 bg-emerald-100 rounded-2xl shadow-sm">
            <Bell className="h-5 w-5 text-emerald-700 font-bold" />
          </div>
          <div>
            <h3 className="text-slate-900 font-extrabold font-plus tracking-tight">System Alerts</h3>
            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-0.5">Automated Monitor</p>
          </div>
        </div>
        <div className="text-[10px] bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl font-extrabold text-slate-400 uppercase tracking-widest">
           Live Feed
        </div>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence>
          {notifications.map((notif, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={index}
              className="p-5 bg-slate-50/50 border border-slate-100 rounded-[24px] flex gap-4 group hover:bg-emerald-50/30 hover:border-emerald-100 transition-all cursor-default"
            >
              <div className="mt-0.5 flex-shrink-0">
                {index % 2 === 0 ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Info className="h-5 w-5 text-blue-500" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm text-slate-900 font-bold leading-relaxed">{notif}</p>
                <div className="flex items-center gap-2 mt-2">
                   <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Node A-04</span>
                   <span className="text-slate-300">|</span>
                   <span className="text-[10px] text-emerald-600 font-extrabold uppercase tracking-wider">Active</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <button className="mt-8 w-full py-4 bg-white border border-slate-200 hover:border-emerald-600 hover:text-emerald-700 text-slate-500 font-bold rounded-2xl text-xs uppercase tracking-widest transition-all shadow-sm active:scale-95">
        Audit System Logs
      </button>
    </div>
  )
}

export default AINotifications
