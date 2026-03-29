import React from 'react'
import { ShieldOff, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

interface AccessRestrictedProps {
  message?: string
}

const AccessRestricted: React.FC<AccessRestrictedProps> = ({
  message = 'You do not have permission to access this section. Contact your administrator.'
}) => {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6"
    >
      <div className="w-20 h-20 rounded-3xl bg-red-50 border border-red-100 flex items-center justify-center mb-8 shadow-inner">
        <ShieldOff className="h-10 w-10 text-red-400" />
      </div>
      <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-3">Access Restricted</h2>
      <p className="text-sm text-slate-500 font-medium max-w-md leading-relaxed mb-10">{message}</p>
      <button
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-emerald-700 transition-all shadow-lg active:scale-95"
      >
        <ArrowLeft className="h-4 w-4" />
        Return to Dashboard
      </button>
    </motion.div>
  )
}

export default AccessRestricted
