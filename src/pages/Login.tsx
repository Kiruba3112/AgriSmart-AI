import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, Loader2, ArrowRight, Leaf, ShieldCheck, ArrowLeft, Eye, EyeOff, Info } from 'lucide-react'
import { useAuthStore } from '../store/useAuthStore'

const Login: React.FC = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showRecovery, setShowRecovery] = useState(false)
  const { login, isLoading, error, setError } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    setError(null)
  }, [])

  const handleQuickFill = (e: string, p: string) => {
    setEmail(e)
    setPassword(p)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please enter both email and password')
      return
    }
    await login(email, password)
    const currentError = useAuthStore.getState().error
    if (!currentError) {
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative bg-slate-50 font-plus overflow-hidden">
      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-slate-500 hover:text-emerald-700 font-bold transition-all z-10 bg-white/80 backdrop-blur-md px-5 py-3 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-200 hover:shadow-emerald-100 group">
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs uppercase tracking-widest">Back to Home</span>
      </Link>
      
      {/* Visual background elements */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-emerald-100 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-blue-50 rounded-full blur-[120px] -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full premium-card p-10 relative"
      >
        <div className="flex flex-col items-center mb-10">
           <div className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-700/20 mb-6">
            <Leaf className="text-white h-10 w-10" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Enterprise Login</h1>
          <p className="text-slate-500 mt-2 text-center text-sm font-medium">Access your strategic hub</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-xs font-bold flex items-center gap-3"
          >
            <ShieldCheck className="h-4 w-4" />
            {error}
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          {!showRecovery ? (
            <motion.form 
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-all font-bold text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Password</label>
                  <button type="button" onClick={() => setShowRecovery(true)} className="text-[10px] font-black text-emerald-600 uppercase tracking-widest hover:underline">Forgot Password?</button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-emerald-600 transition-colors" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 pl-12 pr-12 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-all font-bold text-sm"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-emerald-700/20 hover:bg-emerald-700 transition-all active:scale-95 disabled:opacity-70 group mt-4"
              >
                {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                  <>
                    Sign In
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {/* Demo Credentials moved below the form */}
              <div className="mt-8 p-6 bg-slate-50 border border-slate-100 rounded-2xl">
                <div className="flex items-center gap-2 mb-4">
                   <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center flex-1">Strategic Demo Access</span>
                </div>
                <div className="space-y-2">
                  <button 
                    type="button"
                    onClick={() => handleQuickFill('admin@agrismart.com', 'Admin@123')}
                    className="w-full h-12 flex items-center justify-between px-4 bg-white border border-slate-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-emerald-600 flex items-center justify-center">
                        <span className="text-[9px] font-black text-white">AD</span>
                      </div>
                      <div className="text-left leading-none">
                        <div className="text-[9px] font-black text-emerald-600 uppercase mb-0.5">Admin Hub</div>
                        <div className="text-[10px] font-bold text-slate-400">admin@agrismart.com</div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                  </button>

                  <button 
                    type="button"
                    onClick={() => handleQuickFill('ravi@agrismart.com', 'User@123')}
                    className="w-full h-12 flex items-center justify-between px-4 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center">
                        <span className="text-[9px] font-black text-white">FW</span>
                      </div>
                      <div className="text-left leading-none">
                        <div className="text-[9px] font-black text-blue-600 uppercase mb-0.5">Field Worker</div>
                        <div className="text-[10px] font-bold text-slate-400">ravi@agrismart.com</div>
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                  </button>
                </div>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="recovery"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <p className="text-xs font-bold text-emerald-800 leading-relaxed">
                  Enter your enterprise email address. We will transmit a neural calibration key to restore your strategic access.
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Enterprise Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-all font-bold text-sm"
                />
              </div>
              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => {
                    alert('Recovery transmission initiated. Check your inbox.');
                    setShowRecovery(false);
                  }}
                  className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                >
                  Send Recovery Key
                </button>
                <button 
                  onClick={() => setShowRecovery(false)}
                  className="w-full py-4 text-slate-500 font-bold hover:text-emerald-600 transition-all text-xs"
                >
                  Return to Strategy Login
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 text-center border-t border-slate-100 pt-6">
          <p className="text-slate-500 text-xs font-bold italic opacity-60">
            Secure multi-tenant authentication protocol active
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
