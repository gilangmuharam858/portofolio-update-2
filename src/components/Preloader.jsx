import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

function Preloader({ onComplete }) {
  const containerRef = useRef(null)
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const counter = { val: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete()
      },
    })

    tl.to(counter, {
      val: 100,
      duration: 1.6,
      ease: 'power3.inOut',
      onUpdate: () => setPercent(Math.round(counter.val)),
    }).to(containerRef.current, {
      yPercent: -100,
      duration: 1.0,
      ease: 'expo.inOut',
    })

    return () => tl.kill()
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-[#08090a] text-[#f4f3ef] flex flex-col justify-between p-6 md:p-12"
    >
      <div className="flex justify-between items-center text-xs mono text-[#8e9299] uppercase tracking-widest">
        <span>GILANG MUHARAM — PORTFOLIO</span>
        <span>WEBGL / SHADER EXPERIENCE</span>
      </div>

      <div className="flex items-end justify-between">
        <span className="text-xs mono text-[#d97757] uppercase tracking-widest">
          [ INITIALIZING SYSTEM ]
        </span>
        <span className="text-6xl md:text-9xl font-semibold tracking-tighter leading-none tabular-nums">
          {percent < 10 ? `0${percent}` : percent}%
        </span>
      </div>
    </div>
  )
}

export default Preloader