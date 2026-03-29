import React from 'react'
import { 
  ComposedChart, 
  Line, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts'

const data = [
  { day: 'MON', cost: 120, savings: 340, efficiency: 92 },
  { day: 'TUE', cost: 140, savings: 360, efficiency: 94 },
  { day: 'WED', cost: 110, savings: 380, efficiency: 98 },
  { day: 'THU', cost: 130, savings: 410, efficiency: 97 },
  { day: 'FRI', cost: 150, savings: 440, efficiency: 96 },
  { day: 'SAT', cost: 125, savings: 460, efficiency: 99 },
  { day: 'SUN', cost: 115, savings: 480, efficiency: 98 },
]

const CostEfficiencyChart: React.FC = () => {
  return (
    <div className="h-[350px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <XAxis dataKey="day" stroke="#94a3b8" fontSize={10} tick={{ fontWeight: 'bold' }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="left" stroke="#94a3b8" fontSize={10} tick={{ fontWeight: 'bold' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
          <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" fontSize={10} tick={{ fontWeight: 'bold' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
          <CartesianGrid strokeDasharray="5 5" stroke="#f1f5f9" vertical={false} />
          <Tooltip 
             contentStyle={{ 
                backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '20px', 
                fontSize: '12px', fontWeight: 'bold', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
             }} 
          />
          <Legend verticalAlign="top" align="right" iconType="diamond" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '20px' }} />
          <Area yAxisId="left" type="monotone" name="Revenue Savings" dataKey="savings" fill="#10b981" stroke="#10b981" fillOpacity={0.15} strokeWidth={2} />
          <Line yAxisId="right" type="step" name="Efficiency %" dataKey="efficiency" stroke="#3b82f6" strokeWidth={5} dot={{ r: 6, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CostEfficiencyChart
