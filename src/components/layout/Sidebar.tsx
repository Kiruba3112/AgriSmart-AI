import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Droplets, 
  Sprout, 
  Zap, 
  Settings, 
  LogOut, 
  Bell, 
  Database,
  Brain,
  Layers,
  BarChart3,
  FileText,
  AlertTriangle,
  ChevronRight,
  Leaf
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '../../store/useAuthStore'

const Sidebar: React.FC = () => {
  const location = useLocation()
  const logout = useAuthStore(state => state.logout)
  const [isExpanded, setIsExpanded] = useState(false)

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Smart Irrigation', icon: Droplets, path: '/irrigation' },
    { name: 'Water Quality', icon: Database, path: '/quality' },
    { name: 'Fertigation', icon: Zap, path: '/fertigation' },
    { name: 'AI Insights', icon: Brain, path: '/ai' },
    { name: 'Farm Zones', icon: Layers, path: '/zones' },
    { name: 'Analytics', icon: BarChart3, path: '/analytics' },
    { name: 'Reports', icon: FileText, path: '/reports' },
    { name: 'Alerts', icon: AlertTriangle, path: '/alerts' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ]

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isExpanded ? 320 : 100 }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      className="h-screen bg-white border-r border-slate-200 hidden lg:flex flex-col shadow-soft fixed left-0 top-0 z-50 overflow-hidden transition-all duration-300 ease-in-out"
    >
      {/* Sidebar Header / Logo */}
      <div className="p-7 border-b border-slate-100 flex items-center min-w-[320px]">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-emerald-600 flex-shrink-0 flex items-center justify-center shadow-lg shadow-emerald-700/20">
            <Leaf className="text-white h-6 w-6" />
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="whitespace-nowrap"
              >
                <span className="font-plus font-bold text-xl tracking-tight text-slate-900 block leading-none">AgriSmart AI</span>
                <span className="text-[10px] text-emerald-600 font-extrabold uppercase mt-1.5 tracking-widest leading-none block">Enterprise Platform</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-5 space-y-2 overflow-y-auto no-scrollbar min-w-[320px]">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <Link key={item.path} to={item.path}>
              <button className={`${isActive ? 'side-nav-active' : 'side-nav-item'} w-full group flex items-center`}>
                <div className={`p-2.5 rounded-xl transition-all flex-shrink-0 ${isActive ? 'bg-emerald-600 text-white shadow-emerald-600/30' : 'text-slate-400 group-hover:text-emerald-600 group-hover:scale-110'}`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.span 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="flex-1 text-left ml-4 whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isExpanded && (
                  <ChevronRight className={`h-3 w-3 text-slate-300 transition-all ${isActive ? 'opacity-100 translate-x-1' : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-1'}`} />
                )}
              </button>
            </Link>
          )
        })}
      </nav>

      {/* System Status / Logout Section */}
      <div className="p-7 border-t border-slate-100 bg-slate-50/50 min-w-[320px]">
        <div className={`bg-emerald-600 rounded-[28px] overflow-hidden transition-all duration-300 relative group shadow-lg shadow-emerald-700/20 cursor-default ${isExpanded ? 'p-6 mb-6' : 'h-0 opacity-0 mb-0'}`}>
           <div className="absolute top-0 right-0 p-1 opacity-10 group-hover:scale-150 group-hover:rotate-12 transition-transform duration-700">
              <Sprout className="h-12 w-12 text-white" />
           </div>
           <div className="flex items-center gap-2 text-white/80 font-extrabold text-[10px] uppercase tracking-widest mb-2.5">
              <Zap className="h-3 w-3 animate-pulse" />
              <span>Real-Time Status</span>
           </div>
           <p className="text-white font-black text-xs uppercase leading-relaxed font-plus tracking-tight">System Node Active</p>
           <p className="text-[10px] text-white/60 mt-2 font-bold uppercase tracking-wider">Calibration: <span className="text-white">OPTIMAL</span></p>
        </div>
        
        <button 
          onClick={logout}
          className="flex items-center gap-4 w-full px-5 py-4 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-2xl transition-all cursor-pointer font-bold text-sm border border-transparent hover:border-red-100 shadow-sm hover:shadow-red-200/50"
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="whitespace-nowrap"
              >
                Exit Session
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  )
}

export default Sidebar
