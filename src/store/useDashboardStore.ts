import { create } from 'zustand'

export interface WaterData {
  time: string
  usage: number
  irrigation: number // Renamed from demand to match WaterChart.tsx
}

export interface ZoneData {
  id: string
  name: string
  crop: string
  moisture: number
  ph: number
  ec: number // mS/cm
  tds: number // ppm
  status: 'optimal' | 'warning' | 'critical'
}

export interface Recommendation {
  id: string
  title: string
  category: 'Critical' | 'Advisory' | 'Optimization'
  description: string
  impact: string
  confidence: number
}

interface DashboardState {
  waterData: WaterData[]
  zones: ZoneData[]
  recommendations: Recommendation[]
  notifications: string[]
  waterSavings: number
  predictedDemand: number
  isLoading: boolean
  fetchData: () => void
}

const mockWaterData: WaterData[] = [
  { time: '06:00', usage: 1200, irrigation: 1100 },
  { time: '08:00', usage: 1540, irrigation: 1400 },
  { time: '10:00', usage: 2200, irrigation: 1800 },
  { time: '12:00', usage: 3100, irrigation: 2900 },
  { time: '14:00', usage: 2800, irrigation: 2600 },
  { time: '16:00', usage: 2400, irrigation: 2200 },
  { time: '18:00', usage: 1900, irrigation: 1750 },
  { time: '20:00', usage: 1200, irrigation: 1100 },
  { time: '22:00', usage: 800, irrigation: 750 },
]

const mockZones: ZoneData[] = [
  { id: '1', name: 'Sector Alpha-01', crop: 'Grafted Tomato', moisture: 42.5, ph: 6.4, ec: 1.2, tds: 450, status: 'optimal' },
  { id: '2', name: 'Sector Beta-02', crop: 'High-Fiber Rice', moisture: 58.0, ph: 7.2, ec: 2.1, tds: 780, status: 'optimal' },
  { id: '3', name: 'Sector Gamma-03', crop: 'Birds Eye Chilli', moisture: 31.2, ph: 6.1, ec: 0.9, tds: 320, status: 'warning' },
  { id: '4', name: 'Sector Delta-04', crop: 'Cavendish Banana', moisture: 45.8, ph: 6.8, ec: 1.6, tds: 540, status: 'optimal' },
]

const mockRecommendations: Recommendation[] = [
  { 
    id: '1', 
    title: 'Precision Saturation Hold', 
    category: 'Optimization',
    description: 'Soil moisture in Sector Alpha is at 42%. Delay cycle by 12 mins to optimize root uptake efficiency.',
    impact: '12% water saving',
    confidence: 96
  },
  { 
    id: '2', 
    title: 'Secondary Nutrient Boost', 
    category: 'Advisory',
    description: 'Calcium levels in Tank A-01 are slightly below the seasonal curve. Recommend manual additive.',
    impact: 'Increase crop durability',
    confidence: 88
  }
]

const mockNotifications = [
  "Borewell 1 pressure stabilized at 4.2 bar.",
  "Rainfall detected: Strategic irrigation delay active.",
  "Nutrient EC levels optimal for all sectors.",
  "Neural System Node: Calibration Success for Alpha-01."
]

export const useDashboardStore = create<DashboardState>((set) => ({
  // Set initial state with mock data so pages are NEVER blank
  waterData: mockWaterData,
  zones: mockZones,
  recommendations: mockRecommendations,
  notifications: mockNotifications,
  waterSavings: 18.5,
  predictedDemand: 4250,
  isLoading: false,
  fetchData: () => {
    set({ isLoading: true })
    setTimeout(() => {
      set({ 
        waterData: mockWaterData, 
        zones: mockZones, 
        recommendations: mockRecommendations,
        notifications: mockNotifications,
        isLoading: false 
      })
    }, 100)
  }
}))
