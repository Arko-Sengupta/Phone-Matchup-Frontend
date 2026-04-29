import { motion } from 'framer-motion'

const SkeletonLine = ({ w = 'w-full', h = 'h-3' }) => {
  return <div className={`skeleton ${w} ${h} rounded-md`} />
}

const LoadingSingle = ({ delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="glass gradient-border rounded-2xl overflow-hidden p-5 flex flex-col gap-4"
    >
      <div className="flex items-start gap-3">
        <SkeletonLine w="w-20" h="h-5" />
        <SkeletonLine w="w-12" h="h-5" />
      </div>
      <SkeletonLine w="w-3/4" h="h-5" />
      <SkeletonLine w="w-1/2" h="h-3" />
      <div className="space-y-3 mt-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <SkeletonLine w="w-7" h="h-7" />
            <div className="flex-1 space-y-1.5">
              <SkeletonLine w="w-1/4" h="h-2.5" />
              <SkeletonLine w="w-2/3" h="h-3" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-4 space-y-3">
        <SkeletonLine w="w-full" h="h-14" />
        <SkeletonLine w="w-full" h="h-10" />
      </div>
    </motion.div>
  )
}

const LoadingCard = ({ count = 3 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <LoadingSingle key={i} delay={i * 0.1} />
      ))}
    </>
  )
}

export default LoadingCard