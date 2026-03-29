import React from 'react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  Legend
} from 'recharts'

const data = [
  { month: 'MAY', current: 4200, forecast: 4800 },
  { month: 'JUN', current: 4500, forecast: 5100 },
  { month: 'JUL', current: 4800, forecast: 5600 },
  { month: 'AUG', current: 5200, forecast: 6200 },
  { month: 'SEP', current: 4900, forecast: 5800 },
  { month: 'OCT', current: 5400, forecast: 6400 },
]

const YieldForecastChart: React.FC = () => {
  return (
    <div className="h-[350px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} tick={{ fontWeight: 'bold' }} axisLine={false} tickLine={false} />
          <YAxis stroke="#94a3b8" fontSize={10} tick={{ fontWeight: 'bold' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v/1000}k`} />
          <CartesianGrid strokeDasharray="5 5" stroke="#f1f5f9" vertical={false} />
          <Tooltip 
             contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e2e8f0', 
                borderRadius: '20px', 
                fontSize: '12px', 
                fontWeight: 'bold',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
             }} 
          />
          <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '20px' }} />
          <Bar name="Actual Production" dataKey="current" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          <Bar name="AI Forecast" dataKey="forecast" fill="#10b981" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default YieldForecastChart
