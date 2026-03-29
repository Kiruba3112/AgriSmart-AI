import React from 'react'
import Sidebar from './Sidebar'
import { motion } from 'framer-motion'
import { useAuthStore } from '../../store/useAuthStore'
import { ChevronDown, ShieldCheck, User } from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
  subtitle: string
  activeModule: string
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title, subtitle, activeModule }) => {
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  return (
    <div className="flex h-screen bg-[#FDFDFD] font-plus overflow-hidden">
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-12 py-10 relative lg:ml-[100px] transition-all duration-300">
        {/* Subtle Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/20 -z-10 blur-[100px]" />
        
        {/* Universal Sleek Header */}
        <header className="flex items-center justify-between mb-16 px-2">
           <div>
              <div className="flex items-center gap-2 text-[10px] font-extrabold text-emerald-600 uppercase tracking-[0.2em] mb-3">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                 <span>Strategic Node • {activeModule.toUpperCase()}</span>
              </div>
              <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-none">{title}</h1>
              <p className="text-sm text-slate-500 font-medium mt-3">{subtitle}</p>
              <div className="h-1 w-20 bg-emerald-600 rounded-full mt-6" />
           </div>

           <div className="flex items-center gap-4">
              {/* Role Badge */}
              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-xs font-black uppercase tracking-widest ${
                isAdmin 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                  : 'bg-blue-50 border-blue-200 text-blue-700'
              }`}>
                {isAdmin 
                  ? <ShieldCheck className="h-3.5 w-3.5" /> 
                  : <User className="h-3.5 w-3.5" />
                }
                {isAdmin ? 'Admin' : 'Field Worker'}
              </div>

              {/* User Avatar Card */}
              <div className="flex items-center gap-4 bg-white border border-slate-100 p-1.5 pr-6 rounded-2xl shadow-soft group cursor-pointer hover:border-emerald-200 transition-all">
                 <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold uppercase transition-all ${
                   isAdmin 
                     ? 'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-200' 
                     : 'bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-700'
                 }`}>
                    {user?.name?.[0] || 'K'}
                 </div>
                 <div>
                    <p className="text-sm font-extrabold text-slate-900 leading-none">{user?.name || 'Administrator'}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">
                      {isAdmin ? 'Enterprise Active' : `Zones: ${user?.assignedZones?.join(', ') || '–'}`}
                    </p>
                 </div>
                 <ChevronDown className="h-4 w-4 text-slate-300 ml-2" />
              </div>
           </div>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}

export default DashboardLayout
