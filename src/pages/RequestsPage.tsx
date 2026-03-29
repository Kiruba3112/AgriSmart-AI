import React, { useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { useAuthStore } from '../store/useAuthStore'
import { useDashboardStore, ServiceRequest } from '../store/useDashboardStore'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageSquare, 
  Send, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Filter, 
  Plus,
  Wrench,
  ShieldAlert,
  Key,
  Package,
  User as UserIcon
} from 'lucide-react'

const RequestsPage: React.FC = () => {
  const { user } = useAuthStore()
  const { requests, addRequest, updateRequestStatus } = useDashboardStore()
  const isAdmin = user?.role === 'admin'
  
  const [showNewRequest, setShowNewRequest] = useState(false)
  const [newRequest, setNewRequest] = useState({
    type: 'Repair' as ServiceRequest['type'],
    description: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRequest.description) return
    addRequest({
      userId: user?.id || 'unknown',
      userName: user?.name || 'Unknown User',
      type: newRequest.type,
      description: newRequest.description
    })
    setNewRequest({ type: 'Repair', description: '' })
    setShowNewRequest(false)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Repair': return Wrench
      case 'Access': return Key
      case 'Override': return ShieldAlert
      case 'Supply': return Package
      default: return MessageSquare
    }
  }

  const userRequests = isAdmin ? requests : requests.filter(r => r.userId === user?.id)

  return (
    <DashboardLayout 
      title={isAdmin ? "Strategic Dispatch Queue" : "Operational Support Hub"}
      subtitle={isAdmin 
        ? "Review and dispatch field operator requests across all managed zones" 
        : "Direct communication with the Strategic Hub for repairs and overrides"
      }
      activeModule="requests"
    >
      <div className="space-y-10 pb-20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-white rounded-2xl border border-slate-200">
               <Filter className="h-4 w-4 text-slate-400" />
             </div>
             <span className="text-sm font-bold text-slate-500">
               Showing {userRequests.length} total request packets
             </span>
          </div>
          {!isAdmin && (
            <button 
              onClick={() => setShowNewRequest(true)}
              className="px-6 py-3 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20 hover:bg-emerald-700 transition-all flex items-center gap-2"
            >
               <Plus className="h-4 w-4" /> Create Request
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence>
            {showNewRequest && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="premium-card p-10 border-emerald-100 bg-emerald-50/30"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-slate-900">Transmit New Request</h3>
                  <button onClick={() => setShowNewRequest(false)} className="text-slate-400 hover:text-slate-600 font-bold">Cancel</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {(['Repair', 'Access', 'Override', 'Supply'] as const).map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setNewRequest({ ...newRequest, type })}
                        className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${newRequest.type === type ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg' : 'bg-white border-slate-200 text-slate-500 hover:border-emerald-200'}`}
                      >
                        {React.createElement(getTypeIcon(type), { className: "h-6 w-6" })}
                        <span className="text-[10px] font-black uppercase tracking-widest">{type}</span>
                      </button>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Technical Description</label>
                    <textarea 
                      value={newRequest.description}
                      onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                      placeholder="Specify the issue or required access level..."
                      className="w-full bg-white border border-slate-200 rounded-2xl p-5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 h-32 transition-all"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-emerald-600 text-white rounded-xl font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20 hover:bg-emerald-700 transition-all flex items-center justify-center gap-3"
                  >
                    <Send className="h-4 w-4" /> Transmit Request
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {userRequests.map((req, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              key={req.id} 
              className="premium-card p-8 border-slate-100 group hover:border-emerald-200 transition-all"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner ${
                     req.status === 'pending' ? 'bg-amber-100' : 
                     req.status === 'approved' ? 'bg-emerald-100' : 'bg-red-100'
                   }`}>
                     {React.createElement(getTypeIcon(req.type), { 
                       className: `h-7 w-7 ${
                         req.status === 'pending' ? 'text-amber-600' : 
                         req.status === 'approved' ? 'text-emerald-600' : 'text-red-600'
                       }`
                     })}
                   </div>
                   <div>
                     <div className="flex items-center gap-3 mb-1">
                       <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{req.type} Strategy</span>
                       <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                         req.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                         req.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                       }`}>
                         {req.status}
                       </span>
                     </div>
                     <h4 className="text-lg font-bold text-slate-900 mb-1">{req.description}</h4>
                     <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400">
                        <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {req.timestamp}</span>
                        {isAdmin && (
                          <span className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 rounded text-slate-900 group-hover:bg-emerald-50 transition-all">
                            <UserIcon className="h-3 w-3" /> Submitted by: {req.userName}
                          </span>
                        )}
                     </div>
                   </div>
                </div>

                {isAdmin && req.status === 'pending' && (
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => updateRequestStatus(req.id, 'rejected')}
                      className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white border border-red-100 transition-all flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest px-5 group/btn"
                    >
                      <XCircle className="h-4 w-4 group-hover/btn:scale-110 transition-transform" /> Reject
                    </button>
                    <button 
                      onClick={() => updateRequestStatus(req.id, 'approved')}
                      className="p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-700/20 transition-all flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest px-5 group/btn"
                    >
                      <CheckCircle2 className="h-4 w-4 group-hover/btn:scale-110 transition-transform" /> Approve
                    </button>
                  </div>
                )}

                {req.status !== 'pending' && (
                   <div className={`p-3 rounded-xl border flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-5 ${
                     req.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-red-50 text-red-700 border-red-100'
                   }`}>
                      {req.status === 'approved' ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                      Dispatch Finalized
                   </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default RequestsPage
