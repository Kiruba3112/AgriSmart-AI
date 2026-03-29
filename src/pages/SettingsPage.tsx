import React, { useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { Settings, ShieldCheck, User, Key, Globe, Cpu, Zap, Signal, Bell, Maximize2, Plus, Trash2, Edit3, ToggleLeft, ToggleRight, X, Save, Shield, MapPin, Clock, UserPlus } from 'lucide-react'
import { useAuthStore, AppUser, UserRole } from '../store/useAuthStore'
import { motion, AnimatePresence } from 'framer-motion'

// ─────────────────────────────
// Add / Edit User Modal
// ─────────────────────────────
interface UserModalProps {
  onClose: () => void
  onSave: (u: Omit<AppUser, 'id'>) => void
  existing?: AppUser
}
const UserModal: React.FC<UserModalProps> = ({ onClose, onSave, existing }) => {
  const [name,  setName]  = useState(existing?.name  ?? '')
  const [email, setEmail] = useState(existing?.email ?? '')
  const [role,  setRole]  = useState<UserRole>(existing?.role ?? 'user')
  const [zones, setZones] = useState<string[]>(existing?.assignedZones ?? [])

  const ZONE_OPTIONS = ['Zone A', 'Zone B', 'Zone C']

  const toggleZone = (z: string) =>
    setZones(prev => prev.includes(z) ? prev.filter(x => x !== z) : [...prev, z])

  const handleSave = () => {
    if (!name.trim() || !email.trim()) return
    onSave({ name, email, role, assignedZones: role === 'admin' ? ZONE_OPTIONS : zones, isActive: existing?.isActive ?? true, lastLogin: existing?.lastLogin ?? 'Never' })
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        onClick={e => e.stopPropagation()}
        className="bg-white rounded-3xl p-10 w-full max-w-lg shadow-2xl border border-slate-100"
      >
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-slate-900">{existing ? 'Edit User' : 'Add New User'}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-all"><X className="h-5 w-5 text-slate-400" /></button>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Full Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Ravi Kumar"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-900 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-all placeholder:text-slate-300" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Address</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="ravi@agrismart.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3.5 px-4 text-slate-900 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-all placeholder:text-slate-300" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Role</label>
            <div className="grid grid-cols-2 gap-3">
              {(['admin', 'user'] as UserRole[]).map(r => (
                <button key={r} onClick={() => setRole(r)}
                  className={`py-3 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                    role === r ? (r === 'admin' ? 'border-emerald-600 bg-emerald-50 text-emerald-700' : 'border-blue-600 bg-blue-50 text-blue-700')
                               : 'border-slate-200 text-slate-400 hover:border-slate-300'
                  }`}>
                  {r === 'admin' ? <Shield className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
                  {r === 'admin' ? 'Admin' : 'Field Worker'}
                </button>
              ))}
            </div>
          </div>
          {role === 'user' && (
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                <MapPin className="h-3 w-3" /> Assign Zones
              </label>
              <div className="flex gap-3">
                {ZONE_OPTIONS.map(z => (
                  <button key={z} onClick={() => toggleZone(z)}
                    className={`flex-1 py-2.5 rounded-xl border-2 font-black text-[10px] uppercase tracking-widest transition-all ${
                      zones.includes(z) ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 text-slate-400 hover:border-slate-300'
                    }`}>
                    {z}
                  </button>
                ))}
              </div>
            </div>
          )}
          {role === 'admin' && (
            <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <p className="text-xs font-bold text-emerald-700">Admin accounts have access to all zones automatically.</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-8">
          <button onClick={onClose} className="flex-1 py-3.5 border-2 border-slate-200 rounded-xl font-black text-sm text-slate-500 hover:text-slate-700 transition-all">Cancel</button>
          <button onClick={handleSave} className="flex-1 py-3.5 bg-emerald-600 text-white rounded-xl font-black text-sm hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-700/20 flex items-center justify-center gap-2">
            <Save className="h-4 w-4" /> {existing ? 'Save Changes' : 'Add User'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ─────────────────────────────
// Main Settings Page
// ─────────────────────────────
const SettingsPage: React.FC = () => {
  const { user, mockUsers, addUser, updateUser, toggleUserStatus, deleteUser } = useAuthStore()
  const [tab, setTab] = useState<'profile' | 'users' | 'system'>('profile')
  const [modal, setModal] = useState<{ open: boolean; editing?: AppUser }>({ open: false })
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const handleSave = (payload: Omit<AppUser, 'id'>) => {
    if (modal.editing) {
      updateUser(modal.editing.id, payload)
    } else {
      addUser(payload)
    }
  }

  const handleDelete = (id: string) => {
    if (deleteConfirm === id) {
      deleteUser(id)
      setDeleteConfirm(null)
    } else {
      setDeleteConfirm(id)
      setTimeout(() => setDeleteConfirm(null), 3000)
    }
  }

  const TABS = [
    { id: 'profile', label: 'My Profile',      icon: User     },
    { id: 'users',   label: 'User Management', icon: UserPlus },
    { id: 'system',  label: 'System Config',   icon: Cpu      },
  ] as const

  return (
    <DashboardLayout
      title="Platform Configuration Hub"
      subtitle="Strategic account metadata, user management, and neural calibration logic"
      activeModule="settings"
    >
      {/* Modal */}
      <AnimatePresence>
        {modal.open && (
          <UserModal
            onClose={() => setModal({ open: false })}
            onSave={handleSave}
            existing={modal.editing}
          />
        )}
      </AnimatePresence>

      <div className="space-y-10 pb-20">
        {/* Tab Navigation */}
        <div className="flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl w-fit">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all ${
                tab === t.id ? 'bg-white text-slate-900 shadow-soft' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* ── TAB: My Profile ── */}
        {tab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            <div className="xl:col-span-2 space-y-10">
              <div className="premium-card !p-12">
                 <div className="flex items-center gap-6 mb-12">
                    <div className="w-20 h-20 rounded-3xl bg-emerald-100 flex items-center justify-center font-black text-3xl text-emerald-700 uppercase">{user?.name?.[0] || 'A'}</div>
                    <div>
                       <h3 className="text-2xl font-black text-slate-900 tracking-tight font-plus">{user?.name || 'Administrator'}</h3>
                       <div className="flex items-center gap-3 mt-2">
                         <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${user?.role === 'admin' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                           {user?.role === 'admin' ? 'Farm Administrator' : 'Field Worker'}
                         </span>
                         <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">● Active</span>
                       </div>
                    </div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { l: 'Full Name',       v: user?.name,  i: User       },
                      { l: 'Email Address',   v: user?.email, i: Globe      },
                      { l: 'Security Level',  v: 'AES-256 Enabled', i: Key  },
                      { l: 'Account Role',    v: user?.role === 'admin' ? 'Administrator' : 'Field Worker', i: ShieldCheck },
                    ].map(f => (
                      <div key={f.l} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl group hover:border-emerald-100 transition-all relative overflow-hidden">
                         <f.i className="absolute right-6 top-6 h-5 w-5 text-slate-200 group-hover:text-emerald-300 transition-colors" />
                         <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{f.l}</div>
                         <div className="text-sm font-bold text-slate-900">{f.v}</div>
                      </div>
                    ))}
                 </div>
                 {user?.assignedZones && (
                   <div className="mt-8 p-6 bg-slate-50 border border-slate-100 rounded-3xl">
                     <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2"><MapPin className="h-3 w-3" /> Assigned Zones</div>
                     <div className="flex gap-3 flex-wrap">
                       {user.assignedZones.map(z => (
                         <span key={z} className="px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-black uppercase tracking-wider">{z}</span>
                       ))}
                     </div>
                   </div>
                 )}
              </div>

              <div className="premium-card !p-12 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-125 transition-transform duration-1000"><Cpu className="h-48 w-48 text-emerald-900" /></div>
                 <h3 className="text-xl font-bold text-slate-900 mb-10 flex items-center gap-4"><Zap className="h-7 w-7 text-emerald-600" /> Neural Calibration Thresholds</h3>
                 <div className="space-y-3">
                    {[
                      { l: 'Humidity Auto-Delay (%)',     v: 85  },
                      { l: 'EC Critical Threshold (mS/cm)', v: 2.2 },
                      { l: 'PH Buffer Zone (±)',           v: 0.1 }
                    ].map(s => (
                      <div key={s.l} className="flex flex-col md:flex-row md:items-center justify-between p-7 bg-slate-50/50 border border-slate-100 rounded-3xl hover:bg-white hover:border-emerald-100 hover:shadow-soft transition-all cursor-pointer">
                         <span className="text-sm font-bold text-slate-600 mb-2 md:mb-0">{s.l}</span>
                         <div className="flex items-center gap-6">
                            <div className="h-1.5 w-32 bg-slate-200 rounded-full overflow-hidden border border-slate-100"><div className="h-full bg-emerald-600" style={{ width: `${s.v > 10 ? s.v : s.v * 10}%` }} /></div>
                            <span className="text-lg font-black text-slate-900">{s.v}</span>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
            </div>

            <div className="space-y-10">
               <div className="premium-card p-10 bg-slate-900 text-white !border-none transition-all group overflow-hidden relative shadow-premium">
                  <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:rotate-12 duration-1000 transition-transform"><Signal className="h-40 w-40 text-emerald-400" /></div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400 underline decoration-emerald-800">Hardware Integration</h4>
                  <div className="flex flex-col gap-6 mb-10">
                     {[
                        { l: 'Borewell Sensors', v: 'CONNECTED', c: 'text-emerald-400' },
                        { l: 'Neural Optimizer', v: 'SYNCED',    c: 'text-blue-400'    },
                        { l: 'Legacy Hub A-01',  v: 'UPDATING',  c: 'text-amber-400'   }
                     ].map(n => (
                        <div key={n.l} className="flex justify-between items-center group/item hover:bg-white/5 p-2 rounded-lg transition-all border border-transparent hover:border-white/5">
                           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{n.l}</span>
                           <span className={`text-[10px] font-black uppercase tracking-widest ${n.c} italic`}>{n.v}</span>
                        </div>
                     ))}
                  </div>
                  <button className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all backdrop-blur-md">Run System Check</button>
               </div>
               <div className="premium-card p-10 bg-white border border-slate-100 shadow-soft">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-slate-400">Platform Governance</h4>
                  <div className="space-y-4">
                     <button className="w-full py-4 bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 font-bold border border-slate-100 rounded-2xl text-[10px] uppercase tracking-widest text-left px-6 relative flex items-center gap-3"><Bell className="h-4 w-4" /> Policy Matrix</button>
                     <button className="w-full py-4 bg-slate-50 hover:bg-red-50 text-slate-600 hover:text-red-700 font-bold border border-slate-100 rounded-2xl text-[10px] uppercase tracking-widest text-left px-6 relative flex items-center gap-3"><Maximize2 className="h-4 w-4" /> Export Config</button>
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* ── TAB: User Management ── */}
        {tab === 'users' && (
          <div className="space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { l: 'Total Users',    v: mockUsers.length,                                   c: 'text-slate-900'  },
                { l: 'Admins',         v: mockUsers.filter(u => u.role === 'admin').length,    c: 'text-emerald-700'},
                { l: 'Field Workers',  v: mockUsers.filter(u => u.role === 'user').length,     c: 'text-blue-700'   },
                { l: 'Active',         v: mockUsers.filter(u => u.isActive).length,            c: 'text-emerald-700'},
              ].map(s => (
                <div key={s.l} className="premium-card p-6 text-center">
                  <p className={`text-3xl font-black ${s.c}`}>{s.v}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{s.l}</p>
                </div>
              ))}
            </div>

            {/* User Table */}
            <div className="premium-card !p-0 overflow-hidden">
              <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-emerald-100 rounded-xl text-emerald-700"><User className="h-5 w-5" /></div>
                  <h3 className="font-extrabold text-slate-900 font-plus text-xl">Registered Users</h3>
                </div>
                <button
                  onClick={() => setModal({ open: true, editing: undefined })}
                  className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-700/20 hover:bg-emerald-700 transition-all active:scale-95"
                >
                  <Plus className="h-4 w-4" /> Add User
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr className="border-b border-slate-100 uppercase text-[10px] font-black text-slate-400 tracking-widest">
                      <th className="px-10 py-6">User</th>
                      <th className="px-10 py-6">Role</th>
                      <th className="px-10 py-6">Assigned Zones</th>
                      <th className="px-10 py-6">Last Login</th>
                      <th className="px-10 py-6">Status</th>
                      <th className="px-10 py-6">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {mockUsers.map(u => (
                      <tr key={u.id} className={`hover:bg-slate-50/50 transition-colors ${!u.isActive ? 'opacity-50' : ''}`}>
                        <td className="px-10 py-6">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm uppercase ${u.role === 'admin' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                              {u.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-black text-slate-900">{u.name}</p>
                              <p className="text-[10px] text-slate-400 font-bold mt-0.5">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-10 py-6">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full flex items-center gap-1.5 w-fit ${u.role === 'admin' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-blue-50 text-blue-700 border border-blue-200'}`}>
                            {u.role === 'admin' ? <Shield className="h-3 w-3" /> : <User className="h-3 w-3" />}
                            {u.role === 'admin' ? 'Admin' : 'Field Worker'}
                          </span>
                        </td>
                        <td className="px-10 py-6">
                          <div className="flex gap-2 flex-wrap">
                            {u.assignedZones.map(z => (
                              <span key={z} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-black uppercase tracking-wider">{z}</span>
                            ))}
                          </div>
                        </td>
                        <td className="px-10 py-6">
                          <span className="text-xs text-slate-400 font-bold flex items-center gap-1.5"><Clock className="h-3 w-3" />{u.lastLogin}</span>
                        </td>
                        <td className="px-10 py-6">
                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggleUserStatus(u.id)}
                            className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${u.isActive ? 'text-emerald-600' : 'text-slate-400'}`}
                          >
                            {u.isActive ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
                            {u.isActive ? 'Active' : 'Inactive'}
                          </motion.button>
                        </td>
                        <td className="px-10 py-6">
                          <div className="flex items-center gap-2">
                            {/* Don't allow editing/deleting the current logged-in user */}
                            {u.id !== user?.id ? (
                              <>
                                <button
                                  onClick={() => setModal({ open: true, editing: u })}
                                  className="p-2.5 bg-slate-100 rounded-xl hover:bg-emerald-50 hover:text-emerald-700 text-slate-500 transition-all border border-slate-200 hover:border-emerald-200"
                                  title="Edit user"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDelete(u.id)}
                                  className={`p-2.5 rounded-xl transition-all border ${
                                    deleteConfirm === u.id
                                      ? 'bg-red-600 text-white border-red-600'
                                      : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200'
                                  }`}
                                  title={deleteConfirm === u.id ? 'Click again to confirm delete' : 'Delete user'}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </>
                            ) : (
                              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest px-3 py-2">You</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Activity Log */}
            <div className="premium-card p-10">
              <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-3">
                <Clock className="h-5 w-5 text-emerald-600" /> Recent User Activity
              </h3>
              <div className="space-y-4">
                {[
                  { msg: 'admin@agrismart.com logged in',             t: '09:00 AM' },
                  { msg: 'ravi@agrismart.com viewed Zone A status',   t: '08:32 AM' },
                  { msg: 'priya@agrismart.com checked Zone C alerts', t: '07:46 AM' },
                  { msg: 'admin@agrismart.com generated audit report', t: '07:00 AM' },
                ].map((log, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-sm font-bold text-slate-700">{log.msg}</p>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{log.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB: System Config ── */}
        {tab === 'system' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
            <div className="xl:col-span-2 space-y-10">
              <div className="premium-card !p-12 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:scale-125 transition-transform duration-1000"><Cpu className="h-48 w-48 text-emerald-900" /></div>
                 <h3 className="text-xl font-bold text-slate-900 mb-10 flex items-center gap-4"><Zap className="h-7 w-7 text-emerald-600" /> Neural Calibration Thresholds</h3>
                 <div className="space-y-3">
                    {[
                      { l: 'Humidity Auto-Delay (%)',        v: 85  },
                      { l: 'EC Critical Threshold (mS/cm)',  v: 2.2 },
                      { l: 'PH Buffer Zone (±)',             v: 0.1 }
                    ].map(s => (
                      <div key={s.l} className="flex flex-col md:flex-row md:items-center justify-between p-7 bg-slate-50/50 border border-slate-100 rounded-3xl hover:bg-white hover:border-emerald-100 hover:shadow-soft transition-all">
                         <span className="text-sm font-bold text-slate-600 mb-2 md:mb-0">{s.l}</span>
                         <div className="flex items-center gap-6">
                            <div className="h-1.5 w-32 bg-slate-200 rounded-full overflow-hidden border border-slate-100"><div className="h-full bg-emerald-600" style={{ width: `${s.v > 10 ? s.v : s.v * 10}%` }} /></div>
                            <span className="text-lg font-black text-slate-900">{s.v}</span>
                            <button className="px-4 py-2 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-slate-200 hover:border-emerald-200">Edit</button>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="premium-card !p-10">
                <h3 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-3"><Bell className="h-6 w-6 text-emerald-600" /> Notification Channels</h3>
                <div className="space-y-4">
                  {[
                    { l: 'Email Alerts',        enabled: true  },
                    { l: 'SMS Notifications',   enabled: false },
                    { l: 'Push Notifications',  enabled: true  },
                    { l: 'Webhook Integration', enabled: false },
                  ].map(ch => (
                    <div key={ch.l} className="flex items-center justify-between p-5 bg-slate-50 border border-slate-100 rounded-2xl hover:border-emerald-100 transition-all">
                      <span className="text-sm font-bold text-slate-700">{ch.l}</span>
                      <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest ${ch.enabled ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {ch.enabled ? <ToggleRight className="h-5 w-5" /> : <ToggleLeft className="h-5 w-5" />}
                        {ch.enabled ? 'Enabled' : 'Disabled'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-10">
               <div className="premium-card p-10 bg-slate-900 text-white !border-none shadow-premium relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:rotate-12 duration-1000 transition-transform"><Signal className="h-40 w-40 text-emerald-400" /></div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-emerald-400 underline decoration-emerald-800">Hardware Integration</h4>
                  <div className="flex flex-col gap-6 mb-10">
                     {[
                        { l: 'Borewell Sensors', v: 'CONNECTED', c: 'text-emerald-400' },
                        { l: 'Neural Optimizer', v: 'SYNCED',    c: 'text-blue-400'    },
                        { l: 'Legacy Hub A-01',  v: 'UPDATING',  c: 'text-amber-400'   }
                     ].map(n => (
                        <div key={n.l} className="flex justify-between items-center group/item hover:bg-white/5 p-2 rounded-lg transition-all border border-transparent hover:border-white/5">
                           <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{n.l}</span>
                           <span className={`text-[10px] font-black uppercase tracking-widest ${n.c} italic`}>{n.v}</span>
                        </div>
                     ))}
                  </div>
                  <button className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white transition-all backdrop-blur-md">Run Comprehensive Check</button>
               </div>
               <div className="premium-card p-10 bg-white border border-slate-100 shadow-soft">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-slate-400">Danger Zone</h4>
                  <div className="space-y-4">
                     <button className="w-full py-4 bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 font-bold border border-slate-100 rounded-2xl text-[10px] uppercase tracking-widest text-left px-6 flex items-center gap-3"><Bell className="h-4 w-4" /> Policy Matrix</button>
                     <button className="w-full py-4 bg-red-50 hover:bg-red-100 text-red-600 font-bold border border-red-100 rounded-2xl text-[10px] uppercase tracking-widest text-left px-6 flex items-center gap-3"><Maximize2 className="h-4 w-4" /> Reset Platform Config</button>
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default SettingsPage
