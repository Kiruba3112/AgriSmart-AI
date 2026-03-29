import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import ZoneTable from '../components/dashboard/ZoneTable'
import WaterChart from '../components/dashboard/WaterChart'
import YieldForecastChart from '../components/dashboard/YieldForecastChart'
import AINotifications from '../components/dashboard/AINotifications'
import { 
  Droplets, 
  Wind, 
  Thermometer, 
  Zap, 
  ArrowRight, 
  Maximize2, 
  CheckCircle2, 
  Clock, 
  Users, 
  MessageSquare 
} from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'
import { useDashboardStore } from '../store/useDashboardStore'
import { Link } from 'react-router-dom'

const DashboardPage: React.FC = () => {
  const { user } = useAuthStore()
  const { requests, waterData } = useDashboardStore()
  const isAdmin = user?.role === 'admin'
  const pendingRequestsCount = requests.filter(r => r.status === 'pending').length

  return (
    <DashboardLayout 
      title={isAdmin ? "Strategic Control Hub" : "Field Operator Portal"}
      subtitle={isAdmin 
        ? "Unified management of farm telemetry, AI recommendations, and field logistics" 
        : `Personal interface for managed zones: ${user?.assignedZones?.join(', ')}`
      }
      activeModule="dashboard"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Strategic Efficiency" value="92.4" unit="%" trend="up" change={2.1} icon={Droplets} color="emerald" />
          <KPICard title="Environmental Hub" value="28.4" unit="°C" trend="stable" icon={Thermometer} color="blue" />
          <KPICard title="Neural Confidence" value="98.2" unit="%" trend="up" icon={Zap} color="purple" />
          <KPICard title="Strategic Yield" value="+12" unit="%" icon={Wind} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          <div className="xl:col-span-2 space-y-10">
            {/* Main Operational Window */}
            <div className="premium-card !p-12">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-600 rounded-2xl shadow-lg shadow-emerald-700/20">
                    <Droplets className="text-white h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 font-plus">Managed Zone Intelligence</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1 italic">
                      {isAdmin ? 'Real-time telemetry across all managed sectors' : 'Specific metrics for your assigned sectors'}
                    </p>
                  </div>
                </div>
                {isAdmin && <button className="p-3 bg-slate-50 rounded-xl border border-slate-100"><Maximize2 className="h-5 w-5 text-slate-400" /></button>}
              </div>
              <WaterChart data={waterData} />
              <div className="mt-12 pt-8 border-t border-slate-50">
                <ZoneTable />
              </div>
            </div>

            {/* Admin: Live Management View / User: Yield Info */}
            {isAdmin ? (
               <div className="premium-card p-12 border-emerald-100 bg-emerald-50/20">
                 <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-3">
                     <Users className="h-6 w-6 text-emerald-600" />
                     <h3 className="text-xl font-bold text-slate-900">Live Operational Health</h3>
                   </div>
                   <Link to="/settings" className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline">Manage Team</Link>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-white rounded-3xl border border-emerald-100 shadow-sm">
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Active Field Operators</p>
                       <p className="text-3xl font-black text-emerald-700">4 / 5</p>
                    </div>
                    <div className="p-6 bg-white rounded-3xl border border-emerald-100 shadow-sm">
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Pending Service Packets</p>
                       <p className="text-3xl font-black text-amber-600">{pendingRequestsCount}</p>
                    </div>
                    <div className="p-6 bg-white rounded-3xl border border-emerald-100 shadow-sm">
                       <p className="text-[10px] font-black uppercase text-slate-400 mb-2">Current Farm Duty</p>
                       <p className="text-3xl font-black text-blue-700">Zone A & B</p>
                    </div>
                 </div>
               </div>
            ) : (
              <div className="premium-card !p-10 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/5 rounded-full -translate-y-16 translate-x-16" />
                <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                  <Wind className="h-6 w-6 text-emerald-600" /> 
                  Forecasted Sector Yield
                </h3>
                <YieldForecastChart />
              </div>
            )}
          </div>

          <div className="space-y-10">
            {/* Both roles: AI Notifications */}
            <AINotifications />

            {/* Admin: Strategy Queue Checklist */}
            {isAdmin && (
              <div className="premium-card p-8 border-amber-100 bg-amber-50/20">
                <div className="flex items-center justify-between mb-6">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-700 flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" /> Request Status Queue
                  </h4>
                  {pendingRequestsCount > 0 && <span className="bg-amber-500 text-white text-[9px] font-black px-2 py-0.5 rounded-full">{pendingRequestsCount} NEW</span>}
                </div>
                <div className="space-y-4">
                  {requests.filter(r => r.status === 'pending').slice(0, 2).map(req => (
                    <div key={req.id} className="p-4 bg-white rounded-2xl shadow-sm border border-amber-100">
                       <div className="text-[9px] font-black text-amber-600 mb-1 uppercase">{req.userName} — {req.type}</div>
                       <p className="text-xs font-bold text-slate-700 truncate mb-3">{req.description}</p>
                       <Link to="/requests" className="text-[10px] font-black text-slate-400 hover:text-amber-600 flex items-center gap-1 transition-all">
                         Review Packet <ArrowRight className="h-3 w-3" />
                       </Link>
                    </div>
                  ))}
                  <Link to="/requests" className="block w-full text-center py-3 bg-amber-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-700 transition-all">Manage All Requests</Link>
                </div>
              </div>
            )}

            {/* User View: Support Checklist */}
            {!isAdmin && (
              <div className="space-y-10">
                <div className="premium-card p-8 border-blue-100 bg-blue-50/10">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-blue-600 flex items-center gap-2">
                     <Clock className="h-3.5 w-3.5" /> Support Status
                   </h4>
                   <div className="space-y-3">
                      {requests.filter(r => r.userId === user?.id).slice(0, 3).map(req => (
                        <div key={req.id} className="flex items-center justify-between p-3 bg-white rounded-xl border border-blue-100">
                           <span className="text-[10px] font-bold text-slate-700">{req.type} Strategy</span>
                           <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase ${req.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{req.status}</span>
                        </div>
                      ))}
                      <Link to="/requests" className="block text-center pt-2 text-[10px] font-black text-blue-600 uppercase hover:underline">Transmission Hub</Link>
                   </div>
                </div>

                <div className="premium-card p-8 border-slate-200">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-slate-400 flex items-center gap-2">
                     <CheckCircle2 className="h-3.5 w-3.5" /> Field Task Priority
                   </h4>
                   <div className="space-y-4">
                      {[
                        { t: 'Manual PH Sample - Zone A',   done: true  },
                        { t: 'Check Node B-01 Connectivity', done: false },
                        { t: 'Clear nozzle obstructions',    done: false },
                      ].map((task, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 group cursor-pointer hover:bg-white hover:border-emerald-100 transition-all">
                           <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${task.done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-200 group-hover:border-emerald-300'}`}>
                              {task.done && <CheckCircle2 className="h-3 w-3 text-white" />}
                           </div>
                           <span className={`text-xs font-bold ${task.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{task.t}</span>
                        </div>
                      ))}
                   </div>
                   <button className="w-full mt-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all">Submit Shift Log</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DashboardPage
