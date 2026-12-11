import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 28,
  className = '',
  as = 'div',
}) {
  const Component = motion[as] || motion.div

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '40px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  )
}

export function Magnet({
  children,
  padding = 100,
  strength = 4,
  className = '',
}) {
  const ref = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isActive, setIsActive] = useState(false)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distX = Math.abs(e.clientX - centerX)
    const distY = Math.abs(e.clientY - centerY)

    if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
      setIsActive(true)
      setPosition({
        x: (e.clientX - centerX) / strength,
        y: (e.clientY - centerY) / strength,
      })
    } else if (isActive) {
      setIsActive(false)
      setPosition({ x: 0, y: 0 })
    }
  }

  const handleMouseLeave = () => {
    setIsActive(false)
    setPosition({ x: 0, y: 0 })
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <div
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
          transition: isActive ? 'transform 0.25s ease-out' : 'transform 0.55s ease-in-out',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  )
}

function Char({ char, progress, range }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <span className="relative inline-block">
      <span className="opacity-0 pointer-events-none select-none">
        {char === ' ' ? '\u00A0' : char}
      </span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  )
}

export function AnimatedText({ text, className = '', style = {} }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.25'],
  })

  const words = text.split(' ')
  const totalChars = text.length
  let charIndex = 0

  return (
    <p ref={containerRef} style={style} className={className}>
      {words.map((word, wIdx) => {
        const wordChars = word.split('')
        const wordElement = (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {wordChars.map((char, cIdx) => {
              const start = charIndex / totalChars
              const end = (charIndex + 1) / totalChars
              charIndex++
              return (
                <Char
                  key={cIdx}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              )
            })}
          </span>
        )
        charIndex++
        return (
          <span key={wIdx}>
            {wordElement}
            {wIdx < words.length - 1 && ' '}
          </span>
        )
      })}
    </p>
  )
}

export function ContactButton({ href = '#contact', label = 'Start a Conversation' }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 rounded-full bg-[#F4F3EF] text-[#0B0C0E] font-semibold uppercase tracking-wider px-7 py-3.5 sm:px-9 sm:py-4 text-xs sm:text-sm transition-all duration-300 hover:bg-[#D97757] hover:text-[#0B0C0E]"
    >
      <span>{label}</span>
      <span className="w-6 h-6 rounded-full bg-[#0B0C0E] text-[#F4F3EF] flex items-center justify-center text-xs transition-transform duration-300 group-hover:rotate-45">
        ↗
      </span>
    </a>
  )
}

export function LiveProjectButton({ href = '#projects', label = 'Live Project' }) {
  const isExternal = href.startsWith('http')

  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-[#F4F3EF]/25 text-[#F4F3EF] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm transition-colors duration-300 hover:border-[#D97757] hover:text-[#D97757]"
    >
      <span>{label}</span>
      <span>↗</span>
    </a>
  )
}