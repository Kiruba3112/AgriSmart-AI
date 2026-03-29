import React from 'react'
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts'
import { WaterData } from '../../store/useDashboardStore'

interface WaterChartProps {
  data: WaterData[]
}

const WaterChart: React.FC<WaterChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
     return <div className="h-full w-full flex items-center justify-center text-slate-400 font-bold uppercase text-xs">Waiting for Strategic Feed...</div>
  }

  return (
    <div className="h-[350px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorIrrigation" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <XAxis 
            dataKey="time" 
            stroke="#94a3b8" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
            tick={{ fontWeight: 'bold' }}
          />
          <YAxis 
            stroke="#94a3b8" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false}
            tick={{ fontWeight: 'bold' }}
            tickFormatter={(value) => `${value}L`}
          />
          <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#ffffff', 
              border: '1px solid #e2e8f0', 
              borderRadius: '20px',
              padding: '12px 16px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              fontSize: '12px',
              fontWeight: 'bold'
            }}
            cursor={{ stroke: '#e2e880', strokeWidth: 2 }}
          />
          <Legend 
            verticalAlign="top" 
            align="right" 
            height={40}
            iconType="circle"
            wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }}
          />
          <Area 
            name="Plant Intake"
            type="monotone" 
            dataKey="usage" 
            stroke="#3b82f6" 
            fillOpacity={1} 
            fill="url(#colorUsage)" 
            strokeWidth={4}
          />
          <Area 
            name="Water Dosing"
            type="monotone" 
            dataKey="irrigation" 
            stroke="#10b981" 
            fillOpacity={1} 
            fill="url(#colorIrrigation)" 
            strokeWidth={4}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default WaterChart
