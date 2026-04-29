import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, IndianRupee, Loader2 } from 'lucide-react'
import BrandDropdown from './BrandDropdown'

const BUDGET_MIN = 5000
const BUDGET_MAX = 200000
const BUDGET_STEP = 1000

const FormatBudget = (val) => {
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`
  return `₹${val}`
}

const SearchForm = ({ onSearch, loading }) => {
  const [brand, setBrand] = useState('')
  const [budget, setBudget] = useState(30000)
  const [error, setError] = useState('')

  const HandleSubmit = (e) => {
    e.preventDefault()
    if (!brand.trim()) {
      setError('Please Select A Smartphone Brand.')
      return
    }
    if (budget < BUDGET_MIN) {
      setError(`Budget Must Be At Least ₹${BUDGET_MIN.toLocaleString('en-IN')}.`)
      return
    }
    setError('')
    onSearch(brand.trim(), budget)
  }

  const progress = ((budget - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
      className="w-full max-w-2xl mx-auto px-4 mb-16"
    >
      <form
        onSubmit={HandleSubmit}
        className="glass-strong gradient-border rounded-3xl p-6 sm:p-8 md:p-10"
      >
        <div className="mb-7">
          <label className="block text-xs sm:text-sm font-semibold text-slate-300 mb-2 tracking-wide uppercase">
            Smartphone Brand
          </label>
          <BrandDropdown
            value={brand}
            onChange={(v) => { setBrand(v); setError('') }}
            onClear={() => { setBrand(''); setError('') }}
          />
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs sm:text-sm font-semibold text-slate-300 tracking-wide uppercase">
              Budget
            </label>
            <div
              className="flex items-center gap-1 px-3 py-1 rounded-lg"
              style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}
            >
              <IndianRupee size={13} className="text-indigo-400" />
              <span className="text-indigo-300 font-bold text-xs sm:text-sm">
                {budget.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="relative mb-2">
            <div
              className="absolute top-1/2 left-0 h-1 rounded-full -translate-y-1/2 pointer-events-none"
              style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }}
            />
            <input
              type="range"
              min={BUDGET_MIN}
              max={BUDGET_MAX}
              step={BUDGET_STEP}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </div>

          <div className="flex justify-between text-xs text-slate-500 font-medium">
            <span>{FormatBudget(BUDGET_MIN)}</span>
            <span>{FormatBudget(BUDGET_MAX)}</span>
          </div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-400 text-sm mb-5 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 inline-block flex-shrink-0" />
            {error}
          </motion.p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3.5 sm:py-4 rounded-xl text-sm sm:text-base font-semibold tracking-wide"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 size={18} className="animate-spin" />
              Searching Across Platforms…
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <Search size={18} />
              Find Best Matches
            </span>
          )}
        </button>
      </form>
    </motion.div>
  )
}

export default SearchForm