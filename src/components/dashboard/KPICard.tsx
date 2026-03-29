import React from 'react'
import { motion } from 'framer-motion'
import { LucideIcon, ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  unit?: string
  icon: LucideIcon
  change?: number
  trend?: 'up' | 'down' | 'optimal' | 'warning' | string
  color: 'primary' | 'secondary' | 'blue' | 'purple' | 'emerald'
}

const KPICard: React.FC<KPICardProps> = ({ title, value, unit, icon: Icon, change, trend, color }) => {
  const colorMap = {
    primary: 'text-emerald-700 bg-emerald-100 shadow-emerald-200/50',
    secondary: 'text-emerald-800 bg-emerald-200 shadow-emerald-300/50',
    blue: 'text-blue-700 bg-blue-100 shadow-blue-200/50',
    purple: 'text-purple-700 bg-purple-100 shadow-purple-200/50',
    emerald: 'text-emerald-900 bg-emerald-100 shadow-emerald-200/50',
  }

  const isPositive = trend === 'up'

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="bg-white border border-slate-200 shadow-soft rounded-3xl p-8 flex flex-col justify-between group hover:border-emerald-500/20 hover:shadow-premium transition-all"
    >
      <div className="flex items-start justify-between">
        <div className={`p-3.5 rounded-2xl shadow-inner ${colorMap[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
        {change !== undefined && trend && (
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-extrabold shadow-sm ${
            isPositive ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
          }`}>
            {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
            <span>{isPositive ? '+' : '-'}{change}%</span>
          </div>
        )}
      </div>

      <div className="mt-8">
        <h3 className="text-slate-500 font-extrabold text-[11px] uppercase tracking-[0.1em] font-plus">{title}</h3>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span className="text-3xl font-plus font-extrabold tracking-tight text-slate-900 group-hover:text-emerald-700 transition-colors uppercase">{value}</span>
          {unit && <span className="text-slate-400 text-sm font-extrabold italic lowercase">{unit}</span>}
        </div>
      </div>
    </motion.div>
  )
}

export default KPICard
