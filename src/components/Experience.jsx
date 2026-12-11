import { useEffect, useRef, useState } from 'react'
import { FadeIn } from './MotionPrimitives'

const CHRONO_LOGS = [
  {
    id: 'exp-01',
    epoch: '2026 — PRESENT',
    year: '2026',
    category: 'Organizational Leadership',
    role: 'Ketua',
    organization: 'Pecinta Alam Ilmu Komputer (PALATIKOM) — UNNES',
    location: 'Semarang, Jawa Tengah',
    accent: '#D97757',
    gradient: 'from-[#D97757] via-[#F59E0B] to-[#D97757]',
    summary:
      'Memimpin koordinasi internal organisasi pecinta alam lingkungan Ilmu Komputer serta menjembatani kolaborasi eksternal dan pembekalan calon anggota baru.',
    highlights: [
      'Mengoordinasikan sekitar 50 anggota dalam kegiatan organisasi pecinta alam untuk mendukung kolaborasi dan koordinasi tim.',
      'Memfasilitasi kolaborasi antar organisasi pecinta alam guna mendukung komunikasi dan pelaksanaan kegiatan bersama.',
      'Mendukung penyampaian materi dasar kepada calon anggota sebagai bagian dari proses pengenalan dan pembekalan organisasi.',
    ],
    tags: ['50+ Members Managed', 'Inter-Org Collaboration', 'Member Onboarding', 'Leadership'],
  },
  {
    id: 'exp-02',
    epoch: '2026',
    year: '2026',
    category: 'Division Leadership',
    role: 'Kepala Divisi Seni dan Budaya',
    organization: 'Himpunan Mahasiswa Bekasi (HIMASI) Semarang',
    location: 'Semarang, Jawa Tengah',
    accent: '#F59E0B',
    gradient: 'from-[#F59E0B] via-[#D97757] to-[#EA580C]',
    summary:
      'Mengelola tim divisi seni dan budaya dalam merancang, mengoordinasikan, serta mengeksekusi rangkaian program kerja kreatif dan kebudayaan mahasiswa Bekasi di Semarang.',
    highlights: [
      'Mengoordinasikan 6 anggota divisi dalam mendukung pelaksanaan program kerja seni dan budaya.',
      'Berkontribusi dalam perencanaan dan pelaksanaan 5 acara di bidang seni dan budaya.',
      'Mendukung koordinasi tim dan pembagian tanggung jawab untuk menjaga kelancaran pelaksanaan kegiatan.',
    ],
    tags: ['6 Division Members', '5 Cultural Events', 'Event Planning', 'Team Coordination'],
  },
  {
    id: 'exp-03',
    epoch: '2025',
    year: '2025',
    category: 'Event Volunteer',
    role: 'Koordinator Lapangan (Volunteer)',
    organization: 'INTERFACE 2025 — Pengenalan Kehidupan Mahasiswa Baru Ilmu Komputer',
    location: 'FMIPA UNNES, Semarang',
    accent: '#38BDF8',
    gradient: 'from-[#38BDF8] via-[#2563EB] to-[#D97757]',
    summary:
      'Bertanggung jawab atas kendali operasional lapangan, mobilisasi peserta, dan ketepatan alur acara pada kegiatan penyambutan serta pengenalan kehidupan kampus mahasiswa baru Ilmu Komputer.',
    highlights: [
      'Mengoordinasikan pergerakan, barisan, dan mobilisasi ratusan mahasiswa baru selama rangkaian kegiatan berlangsung agar sesuai jadwal (rundown).',
      'Menjadi penghubung komunikasi langsung antara panitia acara, divisi keamanan, dan pemandu kelompok di lapangan untuk mengantisipasi kendala teknis.',
      'Memastikan kesiapan area kegiatan, sterilisasi jalur mobilisasi, serta kepatuhan peserta terhadap tata tertib dan protokol keselamatan acara.',
    ],
    tags: ['Field Coordination', 'Crowd & Flow Control', 'Real-Time Ops', 'Committee Volunteer'],
  },
  {
    id: 'exp-04',
    epoch: '2024 — SEKARANG',
    year: '2024',
    category: 'Facility & Operations',
    role: 'Staff Operasional',
    organization: 'Masjid Al Ikhlas Pomdam IV Diponegoro',
    location: 'Semarang, Jawa Tengah',
    accent: '#10B981',
    gradient: 'from-[#10B981] via-[#0F766E] to-[#38BDF8]',
    summary:
      'Menjaga kesiapan fasilitas, ketertiban, dan kelancaran operasional harian maupun agenda rutin keagamaan di lingkungan Masjid Al Ikhlas Pomdam IV Diponegoro.',
    highlights: [
      'Mendukung operasional harian masjid untuk menjaga ketertiban dan kesiapan fasilitas.',
      'Membantu memenuhi kebutuhan operasional serta mempersiapkan fasilitas untuk kegiatan rutin masjid.',
      'Menjalankan tugas operasional secara konsisten dan berkoordinasi untuk mendukung kelancaran kegiatan sehari-hari.',
    ],
    tags: ['Daily Operations', 'Facility Readiness', 'Logistics Support', 'Consistent Execution'],
  },
]

const EPOCH_YEARS = ['2026', '2025', '2024']

function ExperienceCard({ item, index, isActive, onHover }) {
  const cardRef = useRef(null)
  const [visible, setVisible] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 })

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    setTilt({
      x: (0.5 - py) * 7,
      y: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, gx: 50, gy: 50 })
  }

  const isEven = index % 2 === 0

  return (
    <div
      id={`epoch-item-${item.id}`}
      ref={cardRef}
      onMouseEnter={() => onHover(item)}
      className={`relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-12 blur-[6px]'
      }`}
    >
      {/* Center Chrono Node (Desktop) */}
      <div className="hidden lg:flex lg:col-span-2 justify-center relative z-20">
        <div className="relative flex items-center justify-center">
          <span
            className={`absolute w-12 h-12 rounded-full border transition-all duration-700 ${
              isActive ? 'scale-125 opacity-100 animate-ping' : 'scale-75 opacity-0'
            }`}
            style={{ borderColor: item.accent, animationDuration: '2.8s' }}
          />
          <span
            className="absolute w-9 h-9 rounded-full border border-white/15 bg-[#0C0C0C]/90 backdrop-blur-md transition-transform duration-500"
            style={{
              borderColor: isActive ? item.accent : 'rgba(255,255,255,0.16)',
              transform: isActive ? 'scale(1.15)' : 'scale(1)',
            }}
          />
          <span
            className="relative w-3.5 h-3.5 rounded-full transition-all duration-500"
            style={{
              backgroundColor: item.accent,
              boxShadow: isActive ? `0 0 18px ${item.accent}, 0 0 34px ${item.accent}` : 'none',
            }}
          />
        </div>
      </div>

      {/* Temporal Card */}
      <div
        className={`lg:col-span-5 ${
          isEven ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-8 lg:row-start-1'
        } pl-8 sm:pl-10 lg:pl-0`}
      >
        {/* Mobile Timeline Dot */}
        <div className="lg:hidden absolute left-[11px] top-7 z-20 flex items-center justify-center">
          <span
            className="w-3.5 h-3.5 rounded-full border-2 border-[#0C0C0C]"
            style={{
              backgroundColor: item.accent,
              boxShadow: `0 0 14px ${item.accent}`,
            }}
          />
        </div>

        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            transform: `perspective(1100px) rotateX(${tilt.x.toFixed(2)}deg) rotateY(${tilt.y.toFixed(
              2
            )}deg)`,
            transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.6s cubic-bezier(0.22,1,0.36,1)' : 'none',
          }}
          className="group relative rounded-3xl border border-white/12 bg-[#14161B]/90 backdrop-blur-xl p-6 sm:p-8 overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] hover:border-white/25 transition-colors"
        >
          {/* Dynamic Cursor Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, ${item.accent}22, transparent 65%)`,
            }}
          />

          {/* Top Gradient Accent Bar */}
          <div
            className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${item.gradient} opacity-80`}
          />

          {/* Meta Header */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="mono text-[11px] font-semibold tracking-wider uppercase text-[#D97757]">
              {item.epoch}
            </span>
            <span
              className="mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/15 bg-white/[0.04] text-[#D7E2EA]"
              style={{ borderColor: `${item.accent}55` }}
            >
              {item.category}
            </span>
          </div>

          {/* Role & Organization */}
          <div className="relative z-10 mb-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F3EF] leading-snug tracking-tight group-hover:text-[#D97757] transition-colors">
              {item.role}
            </h3>
            <p className="text-sm font-medium text-[#D7E2EA]/85 mt-1">{item.organization}</p>
            <p className="mono text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mt-1">
              {item.location}
            </p>
          </div>

          {/* Summary */}
          <p className="relative z-10 text-sm sm:text-[15px] text-[#D7E2EA]/80 leading-relaxed mb-5">
            {item.summary}
          </p>

          {/* Bullet Highlights */}
          <ul className="relative z-10 space-y-2.5 pt-4 border-t border-white/10 mb-5">
            {item.highlights.map((point, idx) => (
              <li key={idx} className="text-xs sm:text-sm text-[#D7E2EA]/80 flex items-start gap-2.5">
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent }}
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Chips */}
          <div className="relative z-10 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="mono text-[10px] px-2.5 py-1 rounded-full bg-[#0C0C0C]/80 border border-white/10 text-[#D7E2EA]/75 group-hover:border-white/20 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Opposite Side Temporal Year Display (Desktop) */}
      <div
        className={`hidden lg:flex lg:col-span-5 flex-col justify-center ${
          isEven
            ? 'lg:col-start-8 lg:row-start-1 items-start text-left pl-4'
            : 'lg:col-start-1 lg:row-start-1 items-end text-right pr-4'
        }`}
      >
        <div
          className="font-display text-4xl xl:text-5xl font-bold tracking-tighter bg-clip-text text-transparent select-none opacity-85"
          style={{
            backgroundImage: `linear-gradient(135deg, #F4F3EF 15%, ${item.accent} 90%)`,
          }}
        >
          {item.epoch}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="w-10 h-[1px]" style={{ backgroundColor: item.accent }} />
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-[#D7E2EA]/55">
            {item.location}
          </span>
        </div>
      </div>
    </div>
  )
}

function Experience() {
  const sectionRef = useRef(null)
  const beamRef = useRef(null)
  const sparkRef = useRef(null)
  const watermarkRef = useRef(null)

  const [activeLog, setActiveLog] = useState(CHRONO_LOGS[0])
  const [selectedYear, setSelectedYear] = useState('2026')

  useEffect(() => {
    let rafId = 0

    const updateChronoScroll = () => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const viewH = window.innerHeight
      const totalScrollable = Math.max(1, rect.height - viewH * 0.45)
      const scrolled = Math.min(Math.max(0, viewH * 0.55 - rect.top), totalScrollable)
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable))

      if (beamRef.current) {
        beamRef.current.style.transform = `scaleY(${progress.toFixed(4)})`
      }
      if (sparkRef.current) {
        sparkRef.current.style.top = `${(progress * 100).toFixed(2)}%`
        sparkRef.current.style.opacity = progress > 0.01 && progress < 0.995 ? '1' : '0'
      }
      if (watermarkRef.current) {
        const shiftY = (progress - 0.5) * 90
        watermarkRef.current.style.transform = `translate3d(-50%, calc(-50% + ${shiftY.toFixed(
          1
        )}px), 0)`
      }

      const approxIdx = Math.min(
        CHRONO_LOGS.length - 1,
        Math.floor(progress * CHRONO_LOGS.length)
      )
      const current = CHRONO_LOGS[approxIdx]
      if (current) {
        setActiveLog((prev) => (prev.id === current.id ? prev : current))
        setSelectedYear((prev) => (prev === current.year ? prev : current.year))
      }

      rafId = requestAnimationFrame(updateChronoScroll)
    }

    rafId = requestAnimationFrame(updateChronoScroll)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const jumpToYear = (yr) => {
    setSelectedYear(yr)
    const targetLog = CHRONO_LOGS.find((log) => log.year === yr)
    if (!targetLog) return
    setActiveLog(targetLog)
    const el = document.getElementById(`epoch-item-${targetLog.id}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 bg-[#0C0C0C]/85 text-[#D7E2EA] py-24 sm:py-32 overflow-hidden"
    >
      <style>{`
        @keyframes chronoOrbitSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes chronoOrbitReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .chrono-ring-cw {
          animation: chronoOrbitSlow 48s linear infinite;
        }
        .chrono-ring-ccw {
          animation: chronoOrbitReverse 36s linear infinite;
        }
      `}</style>

      {/* Ambient Temporal Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(217,119,87,0.55) 0%, rgba(245,158,11,0.25) 45%, rgba(56,189,248,0.15) 75%, transparent 100%)',
        }}
      />

      {/* Giant Parallax Year Watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none fixed lg:absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 select-none opacity-[0.045]"
      >
        <span className="font-display font-bold text-[28vw] leading-none tracking-tighter text-[#F4F3EF]">
          {activeLog.year}
        </span>
      </div>

      {/* Decorative Rotating Astrolabe / Time Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-[-140px] w-[420px] h-[420px] opacity-20 hidden md:block"
      >
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <circle
            cx="200"
            cy="200"
            r="185"
            fill="none"
            stroke="#D97757"
            strokeWidth="1"
            strokeDasharray="6 10"
            className="chrono-ring-cw origin-center"
          />
          <circle
            cx="200"
            cy="200"
            r="140"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="0.8"
            strokeDasharray="2 12"
            className="chrono-ring-ccw origin-center"
          />
        </svg>
      </div>

      {/* Section Header & Year Filter */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 mb-16 sm:mb-20">
        <div className="text-center max-w-3xl mx-auto">
          <FadeIn delay={0} y={18}>
            <span className="mono text-xs uppercase tracking-[0.28em] text-[#D97757] mb-3 block">
              EXPERIENCE
            </span>
          </FadeIn>

          <FadeIn delay={0.08} y={28}>
            <h2
              style={{ fontSize: 'clamp(2.2rem, 6vw, 4.9rem)' }}
              className="font-display hero-heading font-bold uppercase leading-none tracking-tight text-[#F4F3EF]"
            >
              Experience
            </h2>
          </FadeIn>

          <FadeIn delay={0.14} y={22}>
            <p className="text-sm sm:text-base text-[#D7E2EA]/70 mt-4 leading-relaxed">
              Rekam jejak kepemimpinan organisasi, kepanitiaan lapangan, dan operasional
              lintas tahun 2024 hingga 2026.
            </p>
          </FadeIn>
        </div>

        {/* Year Jump Buttons */}
        <FadeIn delay={0.2} y={20}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            {EPOCH_YEARS.map((yr) => {
              const active = selectedYear === yr
              return (
                <button
                  key={yr}
                  type="button"
                  onClick={() => jumpToYear(yr)}
                  className={`mono text-xs font-semibold tracking-[0.18em] px-5 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                    active
                      ? 'border-[#D97757] bg-gradient-to-r from-[#D97757] to-[#F59E0B] text-[#0C0C0C] shadow-[0_0_24px_rgba(217,119,87,0.45)] scale-105'
                      : 'border-white/15 bg-white/[0.03] text-[#D7E2EA]/80 hover:border-[#D97757]/60 hover:text-[#F4F3EF]'
                  }`}
                >
                  {yr}
                </button>
              )
            })}
          </div>
        </FadeIn>
      </div>

      {/* Main Temporal Conduit & Experience Milestones */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Base Track Line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[41px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-white/10"
        >
          {/* Animated Scroll-Driven Gradient Beam */}
          <div
            ref={beamRef}
            style={{
              transform: 'scaleY(0)',
              transformOrigin: 'top center',
              backgroundImage:
                'linear-gradient(180deg, #D97757 0%, #F59E0B 45%, #38BDF8 80%, #10B981 100%)',
            }}
            className="w-full h-full"
          />

          {/* Glowing Temporal Head Spark */}
          <div
            ref={sparkRef}
            style={{ top: '0%', opacity: 0 }}
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#F4F3EF] shadow-[0_0_16px_#D97757,0_0_32px_#F59E0B]"
          />
        </div>

        {/* Experience Cards Stack */}
        <div className="space-y-14 sm:space-y-20">
          {CHRONO_LOGS.map((item, idx) => (
            <ExperienceCard
              key={item.id}
              item={item}
              index={idx}
              isActive={activeLog.id === item.id}
              onHover={setActiveLog}
            />
          ))}
        </div>

        {/* Bottom Timeline Dot */}
        <div className="relative mt-20 flex flex-col items-center text-center">
          <div className="w-3 h-3 rounded-full bg-[#10B981] shadow-[0_0_18px_#10B981]" />
        </div>
      </div>
    </section>
  )
}

export default Experience