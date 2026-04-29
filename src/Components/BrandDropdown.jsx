import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Search, X } from 'lucide-react'

const BRANDS = [
  'Apple',
  'Samsung',
  'OnePlus',
  'Xiaomi',
  'Realme',
  'Vivo',
  'OPPO',
  'Motorola',
  'Nokia',
  'Google Pixel',
  'iQOO',
  'Nothing',
  'POCO',
  'Infinix',
  'Tecno',
  'Lava',
]

const BrandDropdown = ({ value, onChange, onClear }) => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  const filtered = query.trim()
    ? BRANDS.filter((b) => b.toLowerCase().includes(query.toLowerCase()))
    : BRANDS

  useEffect(() => {
    const HandleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', HandleClickOutside)
    return () => document.removeEventListener('mousedown', HandleClickOutside)
  }, [])

  useEffect(() => {
    if (open && inputRef.current) inputRef.current.focus()
  }, [open])

  const Select = (brand) => {
    onChange(brand)
    setOpen(false)
    setQuery('')
  }

  const HandleClear = (e) => {
    e.stopPropagation()
    onClear()
    setQuery('')
    setOpen(false)
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-4 py-4 rounded-xl text-base font-medium transition-all duration-200"
        style={{
          background: open ? 'rgba(99,102,241,0.08)' : 'rgba(255,255,255,0.05)',
          border: open ? '1px solid rgba(99,102,241,0.6)' : '1px solid rgba(255,255,255,0.1)',
          boxShadow: open ? '0 0 0 3px rgba(99,102,241,0.15)' : 'none',
          color: value ? '#e2e8f0' : '#64748b',
        }}
      >
        <span className="flex items-center gap-2 truncate">
          {value
            ? <span className="text-slate-100">{value}</span>
            : <span>Select A Brand…</span>
          }
        </span>
        <span className="flex items-center gap-1 flex-shrink-0 ml-2">
          {value && (
            <span
              onClick={HandleClear}
              className="p-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={14} className="text-slate-400" />
            </span>
          )}
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={16} className="text-slate-400" />
          </motion.span>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute z-50 w-full mt-2 rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(15, 15, 35, 0.97)',
              border: '1px solid rgba(99,102,241,0.25)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(99,102,241,0.1)',
            }}
          >
            <div className="p-2 border-b border-white/5">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Brand…"
                  className="w-full pl-8 pr-3 py-2 rounded-lg text-sm"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#e2e8f0' }}
                />
              </div>
            </div>

            <ul className="max-h-52 overflow-y-auto py-1.5">
              {filtered.length === 0 && (
                <li className="px-4 py-3 text-sm text-slate-500 text-center">No Brand Found</li>
              )}
              {filtered.map((brand) => (
                <li key={brand}>
                  <button
                    type="button"
                    onClick={() => Select(brand)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left transition-colors duration-150"
                    style={{
                      background: value === brand ? 'rgba(99,102,241,0.15)' : 'transparent',
                      color: value === brand ? '#a5b4fc' : '#cbd5e1',
                    }}
                    onMouseEnter={(e) => { if (value !== brand) e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                    onMouseLeave={(e) => { if (value !== brand) e.currentTarget.style.background = 'transparent' }}
                  >
                    <span className="font-medium">{brand}</span>
                    {value === brand && (
                      <span className="ml-auto text-xs text-indigo-400">Selected</span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BrandDropdown