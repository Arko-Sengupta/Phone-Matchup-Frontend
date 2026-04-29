import { motion } from 'framer-motion'
import { Smartphone } from 'lucide-react'

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="text-center pt-16 pb-10 px-4"
    >
      <motion.div
        className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 float"
        style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        <Smartphone size={30} color="white" />
      </motion.div>

      <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
        <span className="gradient-text">Phone</span>
        <span className="text-white"> Matchup</span>
      </h1>

      <p className="text-slate-400 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed">
        Discover The Perfect Smartphone Across Every Major Platform — Filtered To Your Budget, Ranked By Specs.
      </p>

      <motion.div
        className="flex flex-wrap items-center justify-center gap-2 mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {['Flipkart', 'Amazon', 'Croma', 'Reliance Digital', 'Vijay Sales', 'Tata Cliq', 'Poorvika', 'Samsung Shop'].map((p) => (
          <span
            key={p}
            className="text-xs px-3 py-1 rounded-full font-medium"
            style={{
              background: 'rgba(99,102,241,0.12)',
              border: '1px solid rgba(99,102,241,0.25)',
              color: '#a5b4fc',
            }}
          >
            {p}
          </span>
        ))}
      </motion.div>
    </motion.header>
  )
}

export default Header