import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import KPICard from '../components/dashboard/KPICard'
import AINotifications from '../components/dashboard/AINotifications'
import YieldForecastChart from '../components/dashboard/YieldForecastChart'
import { Brain, Target, ShieldCheck, Sparkles, BarChart3, Bug, Leaf, Zap, Lock, CheckCircle2, TrendingUp } from 'lucide-react'
import { useDashboardStore } from '../store/useDashboardStore'
import { useAuthStore } from '../store/useAuthStore'
import { motion } from 'framer-motion'

const AIInsightsPage: React.FC = () => {
  const { recommendations } = useDashboardStore()
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  // For non-admin users, filter recommendations to only show those mentioning their assigned zones
  const visibleRecs = isAdmin
    ? recommendations
    : recommendations.filter(r => 
        user?.assignedZones?.some(zone => r.description.includes(zone) || r.title.includes(zone))
      )

  return (
    <DashboardLayout
      title="Strategic AI Intelligence"
      subtitle={isAdmin
        ? 'Neural yield modeling, pest probability matrix, and autonomous resource optimization logic'
        : `AI-generated field insights for: ${user?.assignedZones?.join(', ')}`
      }
      activeModule="ai"
    >
      <div className="space-y-12 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <KPICard title="Predictive Yield" value="+18.4" unit="%" trend="up" change={2.1} icon={Target} color="emerald" />
          <KPICard title="Neural Confidence" value="98.2" unit="%" trend="up" icon={Brain} color="blue" />
          <KPICard title="Pest Probability" value="Low" icon={ShieldCheck} color="purple" />
          <KPICard title="Strategic Optimization" value="Active" icon={Sparkles} color="primary" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
          <div className="xl:col-span-3 space-y-10">
            {/* Yield Forecast — Admin only */}
            {isAdmin && (
              <div className="premium-card !p-12">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 font-plus tracking-tight capitalize">Production & Neural Prediction Timeline</h3>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest mt-1 opacity-50 italic">Strategic Season Forecast 2026</p>
                  </div>
                  <BarChart3 className="h-6 w-6 text-slate-300" />
                </div>
                <YieldForecastChart />
              </div>
            )}

            {/* AI Recommendations — scoped by role */}
            <div className="premium-card !p-0 overflow-hidden">
              <div className="px-10 py-8 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700">
                    <Brain className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 font-plus">
                      {isAdmin ? 'All AI Recommendations' : 'Zone Insights'}
                    </h3>
                    {!isAdmin && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">View-only — apply actions via your administrator</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <Zap className="h-3 w-3 text-emerald-600" />
                  <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700">{visibleRecs.length} Active</span>
                </div>
              </div>
              <div className="divide-y divide-slate-100">
                {visibleRecs.map(rec => (
                  <motion.div
                    key={rec.id}
                    whileHover={{ x: 6 }}
                    className="p-10 flex items-start justify-between gap-6 hover:bg-slate-50/50 transition-all"
                  >
                    <div className="flex gap-6 flex-1 min-w-0">
                      <div className={`mt-1 p-3 rounded-2xl flex-shrink-0 ${
                        rec.category === 'Critical'     ? 'bg-red-50 text-red-600 border border-red-100' :
                        rec.category === 'Advisory'     ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                                          'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}>
                        <Brain className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-lg font-black text-slate-900 mb-2">{rec.title}</div>
                        <p className="text-sm font-medium text-slate-500 leading-relaxed">{rec.description}</p>
                        <div className="flex items-center gap-4 mt-5 flex-wrap">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${
                            rec.category === 'Critical'  ? 'bg-red-600 text-white' :
                            rec.category === 'Advisory'  ? 'bg-amber-500 text-white' :
                                                           'bg-emerald-600 text-white'
                          }`}>{rec.category}</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                            <TrendingUp className="h-3 w-3" /> {rec.impact}
                          </span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> {rec.confidence}% confidence
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Apply button — Admin only */}
                    {isAdmin ? (
                      <button className="flex-shrink-0 px-5 py-3 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-700/20 whitespace-nowrap">
                        Apply Now
                      </button>
                    ) : (
                      <div className="flex-shrink-0 flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-xl border border-slate-200">
                        <Lock className="h-3.5 w-3.5 text-slate-400" />
                        <span className="text-[9px] font-black uppercase tracking-wider text-slate-400">Admin Only</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Pathogen Risk + Calibration Score */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="premium-card !p-10 relative overflow-hidden group">
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-2.5 bg-emerald-100 rounded-xl"><Bug className="h-6 w-6 text-emerald-600" /></div>
                  <h3 className="text-xl font-bold text-slate-900">Pathogen Risk Matrix</h3>
                </div>
                <div className="space-y-6">
                  {[
                    { l: 'Root Anaerobic Infestation', r: 0.05, c: 'emerald' },
                    { l: 'Tuta Absoluta (Tomato Moth)', r: 1.4,  c: 'emerald' },
                    { l: 'Fusarium Wilt Probability',   r: 4.2,  c: 'amber'   }
                  ].map(risk => (
                    <div key={risk.l} className="space-y-3">
                      <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-slate-500">
                        <span>{risk.l}</span>
                        <span className={`text-${risk.c}-600 font-black italic`}>{risk.r}% Risk</span>
                      </div>
                      <div className="h-2 bg-slate-100 border border-slate-50 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${risk.r * 10}%` }} className={`h-full bg-${risk.c}-500`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="premium-card !p-10 bg-slate-50/50 border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3"><Leaf className="h-6 w-6 text-emerald-600" /> Resource Calibration Score</h3>
                <div className="flex items-center justify-center py-6">
                  <div className="relative w-48 h-48 rounded-full border-[12px] border-slate-100 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[12px] border-emerald-500 border-t-transparent animate-spin-slow" />
                    <div className="text-center">
                      <div className="text-5xl font-black text-slate-900">92</div>
                      <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">OPTIMAL</div>
                    </div>
                  </div>
                </div>
                <p className="text-center text-[11px] font-black text-slate-400 uppercase tracking-widest mt-8 leading-relaxed">
                  Neural node synchronization complete across <span className="text-slate-900">3 strategic zones</span>.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            {/* Neural Recommendation Card */}
            <div className="premium-card bg-emerald-900 text-white !border-none p-10 relative overflow-hidden group">
               <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-1000"><Brain className="h-48 w-48" /></div>
               <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-2">Neural Recommendation</h4>
               <p className="text-lg font-bold leading-relaxed mb-10">Irrigation saturation is exceeding ET demand by 12%. Postpone Zone B dosing by 18 mins to mitigate root anaerobic stress risk.</p>
               {isAdmin ? (
                 <button className="w-full py-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl transition-all border border-emerald-500/50">Apply Strategic Optimization</button>
               ) : (
                 <div className="w-full py-5 bg-white/5 border border-white/10 rounded-[24px] flex items-center justify-center gap-3">
                   <Lock className="h-4 w-4 text-slate-400" />
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Apply: Admin Only</span>
                 </div>
               )}
            </div>
            <AINotifications />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AIInsightsPage
