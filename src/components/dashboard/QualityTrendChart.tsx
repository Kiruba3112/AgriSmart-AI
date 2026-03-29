import React from 'react'
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  Legend
} from 'recharts'

const data = [
  { time: '06:00', ph: 6.4, ec: 1.2 },
  { time: '09:00', ph: 6.5, ec: 1.3 },
  { time: '12:00', ph: 6.8, ec: 1.5 },
  { time: '15:00', ph: 6.7, ec: 1.4 },
  { time: '18:00', ph: 6.6, ec: 1.2 },
  { time: '21:00', ph: 6.5, ec: 1.1 },
]

const QualityTrendChart: React.FC = () => {
  return (
    <div className="h-[300px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} tick={{ fontWeight: 'bold' }} axisLine={false} tickLine={false} />
          <YAxis stroke="#94a3b8" fontSize={10} tick={{ fontWeight: 'bold' }} axisLine={false} tickLine={false} />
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
          <Legend verticalAlign="top" align="right" iconType="diamond" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
          <ReferenceLine y={7.0} stroke="#cbd5e1" strokeDasharray="3 3" label={{ position: 'right', value: 'Neutral', fill: '#94a3b8', fontSize: 10 }} />
          <Line type="monotone" dataKey="ph" name="pH Value" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="ec" name="EC (mS)" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default QualityTrendChart
