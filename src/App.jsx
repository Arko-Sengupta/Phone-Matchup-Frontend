import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { AlertTriangle, SearchX, Sparkles } from 'lucide-react'

import Header from './Components/Header'
import SearchForm from './Components/SearchForm'
import PhoneCard from './Components/PhoneCard'
import LoadingCard from './Components/LoadingCard'

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/ETLPipe'

const ParsePandasDict = (raw) => {
  if (!raw || typeof raw !== 'object') return []
  const keys = Object.keys(raw)
  if (!keys.length) return []
  const indices = Object.keys(raw[keys[0]])
  return indices.map((i) => {
    const obj = {}
    keys.forEach((k) => { obj[k] = raw[k][i] })
    return obj
  })
}

const EmptyState = ({ message }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 text-center px-4"
    >
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}>
        <SearchX size={28} className="text-indigo-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">No Results Found</h3>
      <p className="text-slate-400 max-w-sm">{message}</p>
    </motion.div>
  )
}

const ErrorState = ({ message }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 text-center px-4"
    >
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
        <AlertTriangle size={28} className="text-red-400" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">Something Went Wrong</h3>
      <p className="text-slate-400 max-w-sm">{message}</p>
    </motion.div>
  )
}

const App = () => {
  const [phones, setPhones] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searched, setSearched] = useState(false)
  const [lastQuery, setLastQuery] = useState({ brand: '', budget: 0 })

  const HandleSearch = async (brand, budget) => {
    setLoading(true)
    setError(null)
    setPhones([])
    setSearched(true)
    setLastQuery({ brand, budget })

    try {
      const { data } = await axios.post(API_URL, { brand: `${brand} Smartphones`, price: String(budget) })
      const results = ParsePandasDict(data.response)
      setPhones(results)
    } catch (err) {
      const msg = err?.response?.data?.Error || 'Could Not Connect To The Backend. Make Sure The Flask Server Is Running.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const showResults = !loading && searched && !error
  const isEmpty = showResults && phones.length === 0

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Header />
        <SearchForm onSearch={HandleSearch} loading={loading} />

        <main className="px-4 pb-20">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1 h-6 rounded-full" style={{ background: 'linear-gradient(#6366f1, #8b5cf6)' }} />
                  <p className="text-slate-300 font-medium">
                    Searching Across Platforms For <span className="text-indigo-400 font-semibold">{lastQuery.brand}</span>…
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <LoadingCard count={3} />
                </div>
              </motion.div>
            )}

            {error && (
              <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ErrorState message={error} />
              </motion.div>
            )}

            {isEmpty && (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <EmptyState message={`No Phones Found For "${lastQuery.brand}" Under ₹${Number(lastQuery.budget).toLocaleString('en-IN')}. Try Increasing Your Budget Or A Different Brand.`} />
              </motion.div>
            )}

            {showResults && phones.length > 0 && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-1 h-6 rounded-full" style={{ background: 'linear-gradient(#6366f1, #8b5cf6)' }} />
                  <div>
                    <span className="text-white font-semibold">{phones.length} Match{phones.length > 1 ? 'es' : ''} Found</span>
                    <span className="text-slate-400 ml-2 text-sm">
                      For <span className="text-indigo-400 font-medium">{lastQuery.brand}</span> Under{' '}
                      <span className="text-indigo-400 font-medium">₹{Number(lastQuery.budget).toLocaleString('en-IN')}</span>
                    </span>
                  </div>
                  <Sparkles size={16} className="text-indigo-400 ml-auto" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {phones.map((phone, i) => (
                    <PhoneCard key={i} phone={phone} index={i} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default App