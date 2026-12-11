import { useEffect, useRef, useState } from 'react'
import { FadeIn } from './MotionPrimitives'

const INITIAL_SKILLS = [
  // 1. System Analysis & Project Management
  {
    id: 'bpmn-modeling',
    name: 'Business Process Modeling (AS-IS & TO-BE)',
    short: 'AS-IS / TO-BE',
    category: 'System Analysis',
    sizeWeight: 3,
    accent: '#F59E0B',
    projects: ['PMB Mobile App', 'Laundyku System'],
    note: 'Pemetaan alur proses bisnis manual menuju sistem digital terintegrasi untuk mengurangi bottleneck operasional.',
  },
  {
    id: 'requirement-uat',
    name: 'Requirement Gathering & UAT',
    short: 'Req & UAT',
    category: 'System Analysis',
    sizeWeight: 3,
    accent: '#FB923C',
    projects: ['Masjid Al-Ikhlas', 'PMB Mobile App'],
    note: 'Penggalian kebutuhan stakeholder, dokumentasi fungsional sistem, serta penyusunan skenario User Acceptance Testing.',
  },
  {
    id: 'wbs-planning',
    name: 'Work Breakdown Structure (WBS) & Timeline',
    short: 'WBS & Planning',
    category: 'System Analysis',
    sizeWeight: 2,
    accent: '#FBBF24',
    projects: ['Masjid Al-Ikhlas'],
    note: 'Perencanaan struktur rincian kerja, pembagian peran tim, dan pengelolaan deliverable proyek.',
  },

  // 2. Full-Stack Web & Database Engineering
  {
    id: 'nextjs-react',
    name: 'React & Next.js (App Router)',
    short: 'React / Next.js',
    category: 'Web & Database',
    sizeWeight: 3,
    accent: '#38BDF8',
    projects: ['Laundyku System', 'Masjid Al-Ikhlas', 'Personal Portfolio'],
    note: 'Pengembangan antarmuka SPA & SSR modern, role-based dashboard petugas, serta interaksi dinamis.',
  },
  {
    id: 'php-pdo',
    name: 'PHP Native & PDO MySQL',
    short: 'PHP & PDO',
    category: 'Web & Database',
    sizeWeight: 2,
    accent: '#818CF8',
    projects: ['SPK Rekrutmen Karyawan'],
    note: 'Pemrosesan matriks perhitungan server-side, koneksi basis data aman berbasis PDO, dan modul impor CSV.',
  },
  {
    id: 'supabase-rls',
    name: 'Supabase PostgreSQL & RLS',
    short: 'PostgreSQL / RLS',
    category: 'Web & Database',
    sizeWeight: 3,
    accent: '#10B981',
    projects: ['Laundyku System'],
    note: 'Perancangan 15 tabel relasional, kebijakan Row-Level Security (RLS) berbasis peran, dan sinkronisasi real-time.',
  },
  {
    id: 'erd-3nf',
    name: 'ERD & Database Normalization (3NF)',
    short: 'ERD & 3NF',
    category: 'Web & Database',
    sizeWeight: 2,
    accent: '#34D399',
    projects: ['Laundyku System', 'SPK Rekrutmen Karyawan'],
    note: 'Pemodelan entitas-relasi, normalisasi skema basis data, serta optimasi query analitik.',
  },
  {
    id: 'tailwind-deploy',
    name: 'Tailwind CSS & Cloud Deployment',
    short: 'Tailwind & Deploy',
    category: 'Web & Database',
    sizeWeight: 2,
    accent: '#06B6D4',
    projects: ['Laundyku System', 'Masjid Al-Ikhlas', 'Personal Portfolio'],
    note: 'Implementasi antarmuka responsif lintas layar serta deployment ke Vercel, Gradio Spaces, dan hosting PHP/MySQL.',
  },

  // 3. Data Science, ML & Decision Modeling
  {
    id: 'ahp-cr',
    name: 'AHP & Consistency Ratio (CR)',
    short: 'AHP & CR',
    category: 'Data & Decision',
    sizeWeight: 3,
    accent: '#14B8A6',
    projects: ['SPK Rekrutmen Karyawan'],
    note: 'Matriks perbandingan berpasangan 6×6 resiprokal, kalkulasi vektor eigen, dan validasi konsistensi bobot kriteria.',
  },
  {
    id: 'saw-ranking',
    name: 'SAW Normalization & Ranking',
    short: 'SAW Engine',
    category: 'Data & Decision',
    sizeWeight: 2,
    accent: '#2DD4BF',
    projects: ['SPK Rekrutmen Karyawan'],
    note: 'Normalisasi atribut benefit & cost multi-skala serta perangkingan otomatis untuk ratusan kandidat.',
  },
  {
    id: 'nlp-stacking',
    name: 'Indonesian NLP, Sastrawi & Stacking Ensemble',
    short: 'NLP & Stacking',
    category: 'Data & Decision',
    sizeWeight: 3,
    accent: '#A855F7',
    projects: ['Shopee ABSA'],
    note: 'Normalisasi slang, stemming Sastrawi, TF-IDF sadar-negasi, SMOTE, dan ensemble model klasifikasi sentimen.',
  },
  {
    id: 'model-eval',
    name: 'Model Evaluation (Confusion Matrix & F1-Score)',
    short: 'Model Eval',
    category: 'Data & Decision',
    sizeWeight: 2,
    accent: '#FB7185',
    projects: ['Shopee ABSA', 'SPK Rekrutmen Karyawan'],
    note: 'Validasi performa model menggunakan Precision, Recall, F1-Score, serta evaluasi Top-K terhadap ground truth.',
  },

  // 4. UI/UX Design & Prototyping
  {
    id: 'figma-system',
    name: 'Figma Design Systems & Tokens',
    short: 'Design System',
    category: 'UI/UX Design',
    sizeWeight: 3,
    accent: '#D97757',
    projects: ['PMB Mobile App', 'Cozinha Recipe App'],
    note: 'Penyusunan komponen UI reusable, sistem palet warna, dan adaptasi tema Light & Dark Mode.',
  },
  {
    id: 'mobile-ux',
    name: 'End-to-End Mobile UX Prototyping',
    short: 'Mobile UX Flow',
    category: 'UI/UX Design',
    sizeWeight: 2,
    accent: '#E11D48',
    projects: ['PMB Mobile App', 'Cozinha Recipe App'],
    note: 'Perancangan alur autentikasi OTP/Google, pelacakan status pendaftaran, dan simulasi interaktif layar mobile.',
  },
]

const CATEGORIES = ['All', 'System Analysis', 'Web & Database', 'Data & Decision', 'UI/UX Design']

function Skills() {
  const arenaRef = useRef(null)
  const bubbleElsRef = useRef([])
  const bodiesRef = useRef([])
  const dragRef = useRef({
    idx: -1,
    offsetX: 0,
    offsetY: 0,
    lastX: 0,
    lastY: 0,
    moved: false,
  })
  const hoveredIdxRef = useRef(-1)

  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedSkill, setSelectedSkill] = useState(INITIAL_SKILLS[0])

  const filteredSkills =
    activeCategory === 'All'
      ? INITIAL_SKILLS
      : INITIAL_SKILLS.filter((s) => s.category === activeCategory)

  // Inisialisasi & simulasi fisika tumbukan gelembung
  useEffect(() => {
    const arena = arenaRef.current
    if (!arena) return

    const initBodies = () => {
      const rect = arena.getBoundingClientRect()
      const W = Math.max(300, rect.width)
      const H = Math.max(420, rect.height)
      const isMobile = W < 640

      // Variasi ukuran gelembung ditentukan dari bobot peran (sizeWeight: 2 atau 3)
      const minR = isMobile ? 38 : 50
      const maxR = isMobile ? 54 : 70

      bodiesRef.current = filteredSkills.map((skill, i) => {
        const norm = skill.sizeWeight >= 3 ? 1 : 0.35
        const r = minR + norm * (maxR - minR)

        const cols = Math.max(2, Math.ceil(Math.sqrt(filteredSkills.length)))
        const row = Math.floor(i / cols)
        const col = i % cols
        const cellW = W / cols
        const cellH = H / Math.ceil(filteredSkills.length / cols)

        const x = Math.min(W - r - 8, Math.max(r + 8, cellW * (col + 0.5) + (Math.random() - 0.5) * 24))
        const y = Math.min(H - r - 8, Math.max(r + 8, cellH * (row + 0.5) + (Math.random() - 0.5) * 24))

        const angle = Math.random() * Math.PI * 2
        const speed = 0.45 + Math.random() * 0.45

        return {
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r,
          mass: r * r,
        }
      })
    }

    initBodies()

    const handleResize = () => {
      const rect = arena.getBoundingClientRect()
      const W = rect.width
      const H = rect.height
      bodiesRef.current.forEach((b) => {
        b.x = Math.min(W - b.r, Math.max(b.r, b.x))
        b.y = Math.min(H - b.r, Math.max(b.r, b.y))
      })
    }

    window.addEventListener('resize', handleResize)

    let rafId = 0
    const step = () => {
      const rect = arena.getBoundingClientRect()
      const W = rect.width
      const H = rect.height
      const bodies = bodiesRef.current
      const n = bodies.length
      const dragIdx = dragRef.current.idx

      // 1. Update posisi & pantulan tepi arena
      for (let i = 0; i < n; i++) {
        const b = bodies[i]
        if (!b) continue

        if (i !== dragIdx) {
          const speed = Math.hypot(b.vx, b.vy)
          const minCruise = hoveredIdxRef.current === i ? 0.08 : 0.35
          const maxSpeed = 4.5

          if (speed < minCruise && speed > 0.001) {
            b.vx = (b.vx / speed) * minCruise
            b.vy = (b.vy / speed) * minCruise
          } else if (speed > maxSpeed) {
            b.vx *= 0.96
            b.vy *= 0.96
          } else {
            b.vx *= 0.996
            b.vy *= 0.996
          }

          b.x += b.vx
          b.y += b.vy

          if (b.x - b.r < 0) {
            b.x = b.r
            b.vx = Math.abs(b.vx) * 0.9
          } else if (b.x + b.r > W) {
            b.x = W - b.r
            b.vx = -Math.abs(b.vx) * 0.9
          }

          if (b.y - b.r < 0) {
            b.y = b.r
            b.vy = Math.abs(b.vy) * 0.9
          } else if (b.y + b.r > H) {
            b.y = H - b.r
            b.vy = -Math.abs(b.vy) * 0.9
          }
        }
      }

      // 2. Deteksi & resolusi tumbukan elastis antar gelembung
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const a = bodies[i]
          const b = bodies[j]
          if (!a || !b) continue

          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy)
          const minDist = a.r + b.r + 6

          if (dist < minDist && dist > 0.0001) {
            const nx = dx / dist
            const ny = dy / dist
            const overlap = minDist - dist

            const totalMass = a.mass + b.mass
            const ratioA = i === dragIdx ? 0 : b.mass / totalMass
            const ratioB = j === dragIdx ? 0 : a.mass / totalMass

            a.x -= nx * overlap * ratioA
            a.y -= ny * overlap * ratioA
            b.x += nx * overlap * ratioB
            b.y += ny * overlap * ratioB

            const rvx = b.vx - a.vx
            const rvy = b.vy - a.vy
            const velAlongNormal = rvx * nx + rvy * ny

            if (velAlongNormal < 0) {
              const restitution = 0.86
              const impulse = (-(1 + restitution) * velAlongNormal) / (1 / a.mass + 1 / b.mass)
              const ix = impulse * nx
              const iy = impulse * ny

              if (i !== dragIdx) {
                a.vx -= ix / a.mass
                a.vy -= iy / a.mass
              }
              if (j !== dragIdx) {
                b.vx += ix / b.mass
                b.vy += iy / b.mass
              }
            }
          }
        }
      }

      // 3. Terapkan transform langsung ke DOM
      for (let i = 0; i < n; i++) {
        const el = bubbleElsRef.current[i]
        const b = bodies[i]
        if (!el || !b) continue

        const d = b.r * 2
        el.style.width = `${d}px`
        el.style.height = `${d}px`
        el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px, ${(b.y - b.r).toFixed(1)}px, 0)`
      }

      rafId = requestAnimationFrame(step)
    }

    rafId = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
    }
  }, [activeCategory, filteredSkills.length])

  const handleBubblePointerDown = (e, idx, skill) => {
    e.stopPropagation()
    const arenaRect = arenaRef.current?.getBoundingClientRect()
    const b = bodiesRef.current[idx]
    if (!arenaRect || !b) return

    const px = e.clientX - arenaRect.left
    const py = e.clientY - arenaRect.top

    dragRef.current = {
      idx,
      offsetX: px - b.x,
      offsetY: py - b.y,
      lastX: px,
      lastY: py,
      moved: false,
    }
    b.vx = 0
    b.vy = 0
    setSelectedSkill(skill)
  }

  const handleArenaPointerMove = (e) => {
    const idx = dragRef.current.idx
    if (idx === -1) return

    const arenaRect = arenaRef.current?.getBoundingClientRect()
    const b = bodiesRef.current[idx]
    if (!arenaRect || !b) return

    const px = e.clientX - arenaRect.left
    const py = e.clientY - arenaRect.top

    const dx = px - dragRef.current.lastX
    const dy = py - dragRef.current.lastY
    if (Math.hypot(dx, dy) > 2) dragRef.current.moved = true

    b.x = Math.min(arenaRect.width - b.r, Math.max(b.r, px - dragRef.current.offsetX))
    b.y = Math.min(arenaRect.height - b.r, Math.max(b.r, py - dragRef.current.offsetY))
    b.vx = dx * 0.45
    b.vy = dy * 0.45

    dragRef.current.lastX = px
    dragRef.current.lastY = py
  }

  const handleArenaPointerUp = () => {
    dragRef.current.idx = -1
  }

  const shakeBubbles = () => {
    bodiesRef.current.forEach((b) => {
      const angle = Math.random() * Math.PI * 2
      const boost = 2.6 + Math.random() * 2.2
      b.vx = Math.cos(angle) * boost
      b.vy = Math.sin(angle) * boost
    })
  }

  return (
    <section
      id="skills"
      className="relative z-10 bg-[#0C0C0C]/90 text-[#D7E2EA] py-24 sm:py-32 overflow-hidden select-none"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[460px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(217,119,87,0.45) 0%, rgba(56,189,248,0.25) 55%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <FadeIn delay={0} y={18}>
            <span className="mono text-xs uppercase tracking-[0.28em] text-[#D97757] mb-3 block">
              SKILLS &amp; STACK
            </span>
          </FadeIn>

          <FadeIn delay={0.08} y={28}>
            <h2
              style={{ fontSize: 'clamp(2.2rem, 6vw, 4.9rem)' }}
              className="font-display hero-heading font-bold uppercase leading-none tracking-tight text-[#F4F3EF]"
            >
              Core Capabilities
            </h2>
          </FadeIn>

          <FadeIn delay={0.14} y={20}>
            <p className="text-sm sm:text-base text-[#D7E2EA]/70 mt-4 leading-relaxed">
              Tarik, lempar, atau klik setiap gelembung keahlian untuk melihat penerapannya di
              dalam studi kasus dan proyek.
            </p>
          </FadeIn>
        </div>

        {/* Category Filter & Scatter Controls */}
        <FadeIn delay={0.18} y={18}>
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`mono text-xs uppercase tracking-wider px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                    active
                      ? 'border-[#D97757] bg-[#D97757] text-[#0C0C0C] font-semibold shadow-[0_0_20px_rgba(217,119,87,0.4)]'
                      : 'border-white/15 bg-white/[0.03] text-[#D7E2EA]/80 hover:border-[#D97757]/60 hover:text-[#F4F3EF]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}

            <button
              type="button"
              onClick={shakeBubbles}
              title="Acak pergerakan gelembung"
              className="mono text-xs uppercase tracking-wider px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] text-[#D7E2EA]/75 hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              Shuffle ↻
            </button>
          </div>
        </FadeIn>

        {/* Interactive Crypto-Bubbles Physics Arena */}
        <div
          ref={arenaRef}
          onPointerMove={handleArenaPointerMove}
          onPointerUp={handleArenaPointerUp}
          onPointerLeave={handleArenaPointerUp}
          className="relative w-full h-[460px] sm:h-[540px] rounded-[32px] border border-white/12 bg-[#121419]/80 backdrop-blur-xl overflow-hidden shadow-[inset_0_0_60px_rgba(0,0,0,0.75)] touch-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          {filteredSkills.map((skill, idx) => {
            const isSelected = selectedSkill?.id === skill.id
            return (
              <div
                key={skill.id}
                ref={(el) => {
                  bubbleElsRef.current[idx] = el
                }}
                onPointerDown={(e) => handleBubblePointerDown(e, idx, skill)}
                onPointerEnter={() => {
                  hoveredIdxRef.current = idx
                }}
                onPointerLeave={() => {
                  if (hoveredIdxRef.current === idx) hoveredIdxRef.current = -1
                }}
                style={{
                  background: `radial-gradient(circle at 30% 28%, ${skill.accent}55 0%, ${skill.accent}22 52%, rgba(15,17,22,0.92) 100%)`,
                  borderColor: isSelected ? '#F4F3EF' : `${skill.accent}88`,
                  boxShadow: isSelected
                    ? `0 0 32px ${skill.accent}88, inset 0 0 22px ${skill.accent}55`
                    : `0 12px 28px -8px rgba(0,0,0,0.8), inset 0 0 18px ${skill.accent}33`,
                }}
                className="absolute top-0 left-0 rounded-full border-2 flex items-center justify-center text-center px-3 cursor-grab active:cursor-grabbing transition-shadow duration-300 will-change-transform"
              >
                {/* Specular Glass Highlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[12%] left-[18%] w-[34%] h-[18%] rounded-full bg-white/25 blur-[2px] -rotate-25"
                />

                <span className="font-display font-bold text-xs sm:text-sm md:text-base text-[#F4F3EF] leading-tight tracking-tight drop-shadow">
                  {skill.short}
                </span>
              </div>
            )
          })}
        </div>

        {/* Selected Bubble Inspector Bar */}
        {selectedSkill && (
          <div className="mt-6 rounded-2xl border border-white/12 bg-[#14161B]/90 backdrop-blur-md p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{
                    backgroundColor: selectedSkill.accent,
                    boxShadow: `0 0 12px ${selectedSkill.accent}`,
                  }}
                />
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F4F3EF]">
                  {selectedSkill.name}
                </h3>
                <span className="mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#D7E2EA]/75">
                  {selectedSkill.category}
                </span>
              </div>

              <p className="text-sm text-[#D7E2EA]/80 leading-relaxed">{selectedSkill.note}</p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <span className="mono text-[10px] uppercase tracking-widest text-[#D7E2EA]/45">
                Applied In
              </span>
              <div className="flex flex-wrap sm:justify-end gap-1.5">
                {selectedSkill.projects.map((projName) => (
                  <span
                    key={projName}
                    className="mono text-[11px] px-3 py-1 rounded-full border border-white/15 bg-[#0C0C0C]/80 text-[#F4F3EF]/85"
                  >
                    {projName}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Skills