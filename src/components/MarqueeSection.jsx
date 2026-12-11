import { useRef } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
} from 'framer-motion'

const TRACK_1 = [
  'BUSINESS PROCESS ANALYSIS',
  'AS-IS & TO-BE MODELING',
  'SYSTEM REQUIREMENTS',
  'FIELD DATA RESEARCH',
]

const TRACK_2 = [
  'INFORMATION SYSTEMS',
  'REACT & TAILWIND CSS',
  'FLOWCHART ARCHITECTURE',
  'PROBLEM SOLVING',
]

// Helper agar posisi looping tidak pernah putus (seamless wrap)
const wrap = (min, max, v) => {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

function ParallaxText({ children, baseVelocity = -3 }) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  })

  // Wrap antara -25% sampai -50% karena konten diduplikasi 4 kali
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`)
  const directionFactor = useRef(1)

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000)

    // Ubah arah sedikit mengikuti arah scroll user
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get()
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap">
      <motion.div
        style={{ x, willChange: 'transform' }}
        className="flex flex-nowrap items-center"
      >
        {children}
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  )
}

function MarqueeSection() {
  return (
    <section className="relative z-10 py-14 sm:py-20 overflow-hidden border-y border-white/10 bg-[#0B0C0E]/85 backdrop-blur-xs select-none">
      <div className="flex flex-col gap-5">
        {/* Track 1: Jalan terus ke kiri */}
        <ParallaxText baseVelocity={-2.5}>
          <div className="flex items-center gap-8 pr-8">
            {TRACK_1.map((text, i) => (
              <div key={`t1-${i}`} className="flex items-center gap-8">
                <span className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[#F4F3EF]/90">
                  {text}
                </span>
                <span className="text-[#D97757] text-2xl">✦</span>
              </div>
            ))}
          </div>
        </ParallaxText>

        {/* Track 2: Jalan terus ke kanan (berlawanan arah) */}
        <ParallaxText baseVelocity={2.5}>
          <div className="flex items-center gap-8 pr-8">
            {TRACK_2.map((text, i) => (
              <div key={`t2-${i}`} className="flex items-center gap-8">
                <span className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(244,243,239,0.35)]">
                  {text}
                </span>
                <span className="mono text-xs text-[#D97757]">[ 0{i + 1} ]</span>
              </div>
            ))}
          </div>
        </ParallaxText>
      </div>
    </section>
  )
}

export default MarqueeSection