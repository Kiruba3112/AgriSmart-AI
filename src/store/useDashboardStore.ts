import { create } from 'zustand'

export interface WaterData {
  time: string
  usage: number
  irrigation: number
}

export interface ZoneData {
  id: string
  name: string       // Must match assignedZones in AppUser: 'Zone A' | 'Zone B' | 'Zone C'
  crop: string
  moisture: number
  ph: number
  ec: number         // mS/cm
  tds: number        // ppm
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

export interface ServiceRequest {
  id: string
  userId: string
  userName: string
  type: 'Repair' | 'Access' | 'Override' | 'Supply'
  description: string
  status: 'pending' | 'approved' | 'rejected'
  timestamp: string
}

interface DashboardState {
  waterData: WaterData[]
  zones: ZoneData[]
  recommendations: Recommendation[]
  notifications: string[]
  requests: ServiceRequest[]
  waterSavings: number
  predictedDemand: number
  isLoading: boolean
  fetchData: () => void
  addRequest: (request: Omit<ServiceRequest, 'id' | 'status' | 'timestamp'>) => void
  updateRequestStatus: (id: string, status: 'approved' | 'rejected') => void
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
  { time: '22:00', usage: 800,  irrigation: 750  },
]

const mockZones: ZoneData[] = [
  { id: '1', name: 'Zone A', crop: 'Paddy (High-Fiber Rice)',    moisture: 58.0, ph: 7.2, ec: 2.1, tds: 780, status: 'optimal' },
  { id: '2', name: 'Zone B', crop: 'Grafted Tomato',             moisture: 42.5, ph: 6.4, ec: 1.2, tds: 450, status: 'optimal' },
  { id: '3', name: 'Zone C', crop: "Birds Eye Chilli",           moisture: 31.2, ph: 6.1, ec: 0.9, tds: 320, status: 'warning' },
]

const mockRecommendations: Recommendation[] = [
  { id: '1', title: 'Precision Saturation Hold', category: 'Optimization', description: 'Soil moisture in Zone B is at 42%. Delay irrigation cycle by 12 mins.', impact: '12% water saving', confidence: 96 },
  { id: '2', title: 'Secondary Nutrient Boost', category: 'Advisory', description: 'Calcium levels in Zone A are slightly below. Recommend manual additive.', impact: 'Increase crop durability', confidence: 88 },
  { id: '3', title: 'Zone C Moisture Alert', category: 'Critical', description: 'Zone C moisture at 31.2% — below optimal. Immediate irrigation recommended.', impact: 'Prevent crop stress', confidence: 99 }
]

const mockRequests: ServiceRequest[] = [
  { id: '1', userId: 'user-2', userName: 'Ravi', type: 'Repair', description: 'Hydration Node B-02 has low pressure. Needs nozzle check.', status: 'pending', timestamp: '2h ago' },
  { id: '2', userId: 'user-2', userName: 'Ravi', type: 'Supply', description: 'Zone A Paddy requires more Nitrogen booster.', status: 'approved', timestamp: '5h ago' }
]

export const useDashboardStore = create<DashboardState>((set) => ({
  waterData: mockWaterData,
  zones: mockZones,
  recommendations: mockRecommendations,
  notifications: [
    "Zone A Borewell pressure stabilized at 4.2 bar.",
    "Rainfall detected: Strategic irrigation delay active for Zone B.",
    "Nutrient EC levels optimal across all zones.",
    "Neural Node: Calibration Success for Zone A."
  ],
  requests: mockRequests,
  waterSavings: 18.5,
  predictedDemand: 4250,
  isLoading: false,
  fetchData: () => {
    set({ isLoading: true })
    setTimeout(() => { set({ isLoading: false }) }, 100)
  },
  addRequest: (req) => set((state) => ({
    requests: [
      { ...req, id: Math.random().toString(), status: 'pending', timestamp: 'Just now' },
      ...state.requests
    ]
  })),
  updateRequestStatus: (id, status) => set((state) => ({
    requests: state.requests.map(r => r.id === id ? { ...r, status } : r)
  }))
}))
