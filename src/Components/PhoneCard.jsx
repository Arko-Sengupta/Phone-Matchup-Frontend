import { motion } from 'framer-motion'
import { Star, Cpu, Monitor, Camera, Battery, Tag, ExternalLink, Palette, Info } from 'lucide-react'

const PLATFORM_STYLES = {
  flipkart: { label: 'Flipkart', color: '#2874f0', bg: 'rgba(40,116,240,0.12)', border: 'rgba(40,116,240,0.3)' },
  amazon: { label: 'Amazon', color: '#ff9900', bg: 'rgba(255,153,0,0.12)', border: 'rgba(255,153,0,0.3)' },
  croma: { label: 'Croma', color: '#a855f7', bg: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.3)' },
  reliance: { label: 'Reliance Digital', color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.3)' },
  vijay: { label: 'Vijay Sales', color: '#f97316', bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.3)' },
  tata: { label: 'Tata Cliq', color: '#14b8a6', bg: 'rgba(20,184,166,0.12)', border: 'rgba(20,184,166,0.3)' },
  poorvika: { label: 'Poorvika', color: '#ec4899', bg: 'rgba(236,72,153,0.12)', border: 'rgba(236,72,153,0.3)' },
  samsung: { label: 'Samsung Shop', color: '#1428a0', bg: 'rgba(20,40,160,0.15)', border: 'rgba(20,40,160,0.4)' },
}

const GetPlatform = (url = '') => {
  const u = url.toLowerCase()
  if (u.includes('flipkart')) return PLATFORM_STYLES.flipkart
  if (u.includes('amazon')) return PLATFORM_STYLES.amazon
  if (u.includes('croma')) return PLATFORM_STYLES.croma
  if (u.includes('reliancedigital')) return PLATFORM_STYLES.reliance
  if (u.includes('vijaysales')) return PLATFORM_STYLES.vijay
  if (u.includes('tatacliq')) return PLATFORM_STYLES.tata
  if (u.includes('poorvika')) return PLATFORM_STYLES.poorvika
  if (u.includes('samsung')) return PLATFORM_STYLES.samsung
  return { label: 'Online', color: '#64748b', bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.3)' }
}

const StarRating = ({ rating }) => {
  const stars = Math.round(rating * 2) / 2
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={13}
          fill={i <= stars ? '#f59e0b' : 'none'}
          color={i <= stars ? '#f59e0b' : '#475569'}
        />
      ))}
      <span className="text-amber-400 text-xs font-semibold ml-1">{rating}</span>
    </div>
  )
}

const SpecRow = ({ icon: Icon, label, value, color = '#6366f1' }) => {
  if (!value || value === 'None' || value === 'null') return null
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-white/5 last:border-0">
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
        style={{ background: `${color}20` }}
      >
        <Icon size={14} style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-sm text-slate-200 font-semibold mt-0.5 leading-snug">{value}</p>
      </div>
    </div>
  )
}

const PhoneCard = ({ phone, index }) => {
  const platform = GetPlatform(phone.url)
  const hasDiscount = phone.discount && phone.discount !== 'None' && phone.discount !== 'null'

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="glass gradient-border rounded-2xl overflow-hidden flex flex-col h-full"
    >
      <div className="p-5 pb-4 flex-1">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1 min-w-0">
            <span
              className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-2"
              style={{ background: platform.bg, color: platform.color, border: `1px solid ${platform.border}` }}
            >
              {platform.label}
            </span>
            <h3 className="text-base font-bold text-white leading-snug line-clamp-2">
              {phone.model || phone.title}
            </h3>
          </div>
          {hasDiscount && (
            <div className="flex-shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold"
              style={{ background: 'rgba(34,197,94,0.12)', color: '#4ade80', border: '1px solid rgba(34,197,94,0.25)' }}>
              <Tag size={11} />
              {phone.discount}% Off
            </div>
          )}
        </div>

        {phone.rating && <StarRating rating={phone.rating} />}

        <div className="mt-4 space-y-0">
          <SpecRow icon={Palette} label="Color" value={phone.color} color="#06b6d4" />
          <SpecRow icon={Cpu} label="Ram / Rom" value={phone['RAM/ROM']} color="#6366f1" />
          <SpecRow icon={Monitor} label="Display" value={phone.display} color="#8b5cf6" />
          <SpecRow icon={Camera} label="Camera" value={phone.camera} color="#ec4899" />
          <SpecRow icon={Battery} label="Battery" value={phone.battery} color="#22c55e" />
        </div>
      </div>

      <div className="p-5 pt-0">
        <div
          className="rounded-xl p-4 mb-4"
          style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}
        >
          <div className="flex items-end justify-between mb-2">
            <div>
              <p className="text-xs text-slate-500 font-medium mb-1">Est. Price</p>
              <p className="text-2xl font-black text-white">
                ~₹{Number(phone.price).toLocaleString('en-IN')}
              </p>
            </div>
            {hasDiscount && (
              <div className="text-right">
                <p className="text-xs text-slate-500 font-medium mb-1">Discount</p>
                <p className="text-sm text-green-400 font-semibold">{phone.discount}% Off</p>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <Info size={11} className="text-slate-600 flex-shrink-0" />
            <p className="text-xs text-slate-600">Price Is Estimated From Search. Verify On Site.</p>
          </div>
        </div>

        <a
          href={phone.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 no-underline"
          style={{ display: 'flex' }}
        >
          <span>View Deal</span>
          <ExternalLink size={14} />
        </a>
      </div>
    </motion.article>
  )
}

export default PhoneCard