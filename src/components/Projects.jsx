import { useEffect, useRef, useState } from 'react'
import { FadeIn } from './MotionPrimitives'

const ARCHIVE_PROJECTS = [
  {
    id: 'pmb',
    code: 'PRJ-01',
    tagline: 'UNIVERSITAS Y // PROYEK-ANSI',
    title: 'PMB Mobile App',
    subtitle: 'Sistem Informasi Penerimaan Mahasiswa Baru',
    year: 2024,
    genre: 'UI/UX & Analysis',
    role: 'System Analyst & UI/UX',
    duration: 'End-to-End Flow',
    accent: '#4338CA',
    synopsis:
      'Menganalisis kebutuhan sistem dan merancang alur pengguna end-to-end serta prototipe interaktif aplikasi mobile PMB Universitas Y di Figma—mencakup autentikasi OTP, pelacakan progres pendaftaran 85%, unggah berkas, pembayaran Virtual Account, hingga kartu ujian.',
    responsibilities: [
      'Analisis Kebutuhan Sistem, Pemetaan User Flow & Arsitektur Informasi',
      'Penyusunan Design System Figma (Tokens, Dropdown, Progress Ring & Nav)',
      'Perancangan High-Fidelity UI & Interactive Prototype End-to-End',
    ],
    tools: ['System Analysis', 'UI/UX Design', 'Figma Prototyping', 'Design System', 'User Flow'],
    link: 'https://www.figma.com/proto/LmjAytLIrn9NqtNf2FBlzw/PROYEK-ANSI?node-id=0-1&t=cXuDRrpJBadM6bgc-1',
    buttonLabel: 'Open Prototype',
    previewUrl: null,
  },
  {
    id: 'resep-makanan',
    code: 'PRJ-02',
    tagline: 'CULINARY MOBILE UI // FIGMA',
    title: 'Resep Makanan App',
    subtitle: 'Mobile Culinary Discovery & Recipe Book UI/UX Design',
    year: 2024,
    genre: 'UI/UX Design',
    role: 'UI/UX Designer',
    duration: 'Mobile App Design',
    accent: '#E11D48',
    synopsis:
      'Merancang antarmuka aplikasi mobile resep makanan dan buku masak digital di Figma untuk perangkat iOS (iPhone 14 & iPhone 11 Pro)—mencakup alur masuk dengan akun Google, eksplorasi koleksi Recipe Book, penyimpanan daftar Favourites, unduh resep offline, hingga pengaturan profil, bahasa, dan mode tampilan.',
    responsibilities: [
      'Perancangan High-Fidelity Mobile Screens (Onboarding, Google Sign-In & Katalog Resep)',
      'Desain Alur Manajemen Koleksi Pengguna (Recipe Book, Favourites & Offline Download)',
      'Penyusunan Komponen Profil & Preferensi Aplikasi (Edit Profile, Languages & Display Mode)',
    ],
    tools: ['Figma', 'Mobile UI Design', 'iOS Guidelines', 'Component Library', 'User Experience'],
    link: 'https://www.figma.com/design/1SX8x4xQMiHVhxXG2EyVcI/Resep-makanan--Community-?node-id=0-1&t=CGpTIm2XXIgPmsEz-1',
    buttonLabel: 'Open Figma Design',
    previewUrl: '/projects/resep-makanan.png',
  },
  {
    id: 'masjid',
    code: 'PRJ-03',
    tagline: 'MASJID AL-IKHLAS // VERCEL',
    title: 'Masjid Al-Ikhlas',
    subtitle: 'Pomdam IV Diponegoro — Community Web Platform',
    year: 2025,
    genre: 'Project Mgmt',
    role: 'Project Manager',
    duration: 'Production Live',
    accent: '#2D6A4F',
    synopsis:
      'Memimpin perencanaan dan eksekusi portal informasi Masjid Al-Ikhlas Semarang mulai dari requirement gathering bersama pengurus takmir, penyusunan WBS & timeline, koordinasi fitur jadwal shalat real-time, infaq QRIS, hingga UAT dan deployment ke Vercel.',
    responsibilities: [
      'Requirement Gathering & Stakeholder Alignment dengan pengurus masjid',
      'Perencanaan Scope, Work Breakdown Structure (WBS) & Timeline',
      'Quality Assurance (UAT) & Production Deployment ke Vercel',
    ],
    tools: ['Project Management', 'Requirement Analysis', 'UAT & QA', 'React', 'Vercel'],
    link: 'https://masjid-pomdam-iv.vercel.app/',
    buttonLabel: 'Open Live Site',
    previewUrl:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fmasjid-pomdam-iv.vercel.app%2F?w=960&h=1200',
  },
  {
    id: 'absa',
    code: 'PRJ-04',
    tagline: 'ULTRA-HYBRID STACKING // NLP',
    title: 'Shopee ABSA',
    subtitle: 'Optimasi Klasifikasi Sentimen Ulasan E-Commerce',
    year: 2025,
    genre: 'Machine Learning',
    role: 'ML Pipeline Engineer',
    duration: '96.79% Acc',
    accent: '#B45309',
    synopsis:
      'Merancang pipeline pra-pemrosesan teks sadar-negasi dan arsitektur Ultra-Hybrid Stacking Ensemble (LinearSVC + SGDClassifier dengan meta-learner Logistic Regression) yang diperkuat Back-Translation dan SMOTE pada 1.400 ulasan Shopee hingga akurasi 96,79%.',
    responsibilities: [
      'Arsitektur Text Pre-processing (Slang Normalization, Sastrawi, Negation-Aware TF-IDF)',
      'Desain Metodologi Ultra-Hybrid Stacking, SMOTE & Back-Translation',
      'Kurasi Dataset 1.400 Ulasan & Deployment Model via Gradio Spaces',
    ],
    tools: ['Python', 'Scikit-Learn', 'Sastrawi NLP', 'SMOTE', 'Gradio / HF Spaces'],
    link: 'https://huggingface.co/spaces/yusri22/ABSA-Shopee-Kel-3',
    buttonLabel: 'Open Live Space',
    previewUrl: null,
  },
  {
    id: 'spk-recruitment',
    code: 'PRJ-05',
    tagline: 'HYBRID AHP-SAW // PHP & MYSQL',
    title: 'SPK Rekrutmen Karyawan',
    subtitle: 'Sistem Pendukung Keputusan Seleksi Penerimaan Karyawan Baru',
    year: 2025,
    genre: 'Decision Support',
    role: 'Data & AHP-SAW Engine',
    duration: '614 Candidates / CR 0.00',
    accent: '#0F766E',
    synopsis:
      'Merancang sistem pendukung keputusan seleksi penerimaan karyawan baru berbasis web dengan kombinasi metode Analytical Hierarchy Process (AHP) untuk pembobotan prioritas kriteria yang teruji konsisten (CR = 0,000000) dan Simple Additive Weighting (SAW) untuk perangkingan kandidat berbasis 614 data pelamar Recruitment Data Kaggle pada 6 kriteria evaluasi (Score, Experience Years, Python Experience, Education, Internship, dan Salary).',
    responsibilities: [
      'Preprocessing & Encoding Dataset 614 Kandidat (Pembersihan Missing Value, Skala Ordinal & Biner 6 Kriteria Benefit/Cost)',
      'Perancangan Model AHP (Matriks Perbandingan Berpasangan 6×6, Normalisasi Bobot Prioritas & Uji Konsistensi CI/CR)',
      'Implementasi Mesin Perangkingan SAW (Normalisasi Matriks Keputusan Benefit/Cost & Perhitungan Nilai Preferensi Akhir)',
    ],
    tools: ['PHP Native', 'MySQL', 'AHP Method', 'SAW Method', 'Data Preprocessing'],
    link: 'http://spk-rekrutmen-gilang.infinityfreeapp.com/',
    buttonLabel: 'Open Live App',
    previewUrl: null,
  },
  {
    id: 'laundyku',
    code: 'PRJ-06',
    tagline: 'LAUNDYKU // NEXT.JS & SUPABASE',
    title: 'Laundyku System',
    subtitle: 'Sistem Informasi Manajemen & Pemesanan Laundry',
    year: 2026,
    genre: 'Full-Stack Web',
    role: 'Full-Stack & DB Eng',
    duration: '15 Tables / RLS',
    accent: '#1D4ED8',
    synopsis:
      'Mengembangkan modul operasional petugas (Front Office, Pencuci, Penyetrika) serta integrasi autentikasi dan PostgreSQL pada platform manajemen laundry berbasis Next.js 16 dan Supabase dengan antrean real-time, penimbangan, RBAC/RLS, serta QRIS Midtrans.',
    responsibilities: [
      'Modul Petugas: Dashboard Front Office, Penimbangan, Pencuci & Penyetrika',
      'Integrasi Supabase Auth & PostgreSQL (Role-Based Guard & Real-time Queue)',
      'Implementasi Antarmuka & Navigasi Responsif Lintas Perangkat',
    ],
    tools: ['Next.js 16', 'React 19', 'Supabase PostgreSQL', 'Tailwind CSS', 'Vercel'],
    link: 'https://washes-umber.vercel.app/',
    buttonLabel: 'Open Live App',
    previewUrl:
      'https://s0.wp.com/mshots/v1/https%3A%2F%2Fwashes-umber.vercel.app%2F?w=960&h=1200',
  },
]

const N_PROJECTS = ARCHIVE_PROJECTS.length
const START_INDEX = 2
const MIN_YEAR = 2024
const MAX_YEAR = 2026
const PERSPECTIVE = 1400

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t))
  return c * c * (3 - 2 * c)
}

function clampIndex(val) {
  return Math.max(0, Math.min(N_PROJECTS - 1, val))
}

function Projects() {
  const sectionRef = useRef(null)
  const shelfRef = useRef(null)
  const probeRef = useRef(null)
  const tapeElsRef = useRef([])
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const detailRef = useRef(null)
  const inkCirclesRef = useRef([])
  const detailLinesRef = useRef([])

  const [activeIdx, setActiveIdx] = useState(START_INDEX)
  const [captionDir, setCaptionDir] = useState(1)
  const [captionKey, setCaptionKey] = useState(0)
  const [detailProject, setDetailProject] = useState(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const stateRef = useRef({
    s: START_INDEX,
    T: START_INDEX,
    lastActive: START_INDEX,
    dragging: false,
    dragStartX: 0,
    dragStartT: START_INDEX,
    moved: false,
    hoveredV: -1,
    lifts: new Float32Array(N_PROJECTS),
    mx: 0,
    my: 0,
    tiltX: 0,
    tiltY: 0,
    smoothYear: ARCHIVE_PROJECTS[START_INDEX].year,
    wheelTimer: null,
    detailOpen: false,
    activeCoverEl: null,
  })

  useEffect(() => {
    stateRef.current.detailOpen = isDetailOpen
  }, [isDetailOpen])

  useEffect(() => {
    let rafId = 0
    let lastTime = performance.now()

    const handlePointerMove = (e) => {
      stateRef.current.mx = e.clientX
      stateRef.current.my = e.clientY

      if (stateRef.current.dragging) {
        const dx = e.clientX - stateRef.current.dragStartX
        if (Math.abs(dx) > 5) stateRef.current.moved = true
        const H = probeRef.current ? probeRef.current.offsetHeight || 360 : 360
        const ws = (H * 142) / 840
        const gap = H * 0.05
        const rawT = stateRef.current.dragStartT - dx / (ws + gap)
        stateRef.current.T = Math.max(-0.25, Math.min(N_PROJECTS - 0.75, rawT))
      }
    }

    const handlePointerUp = () => {
      if (stateRef.current.dragging) {
        stateRef.current.dragging = false
        stateRef.current.T = clampIndex(Math.round(stateRef.current.T))
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && stateRef.current.detailOpen) {
        closeDetail()
        return
      }
      if (stateRef.current.detailOpen) return
      if (e.key === 'ArrowRight') {
        stateRef.current.T = clampIndex(Math.round(stateRef.current.T) + 1)
      } else if (e.key === 'ArrowLeft') {
        stateRef.current.T = clampIndex(Math.round(stateRef.current.T) - 1)
      } else if (e.key === 'Enter') {
        const rect = shelfRef.current?.getBoundingClientRect()
        if (rect && rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25) {
          openDetail(ARCHIVE_PROJECTS[clampIndex(Math.round(stateRef.current.s))])
        }
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('keydown', handleKeyDown)

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const st = stateRef.current

      const H = probeRef.current ? probeRef.current.offsetHeight || 360 : 360
      const ws = (H * 142) / 840
      const d = (H * 540) / 900
      const gap = H * 0.05
      const isMobile = window.innerWidth <= 767
      const U = isMobile ? H * 1.15 : H * 1.45

      const maxU = U * 3
      const steps = Math.ceil(maxU / 2) + 2
      const XS = new Float32Array(steps)
      let acc = 0
      for (let i = 1; i < steps; i++) {
        const uVal = i * 2
        acc += 2 / (1 + Math.pow(uVal / U, 1.5))
        XS[i] = acc
      }
      const xsc = (u) => {
        const au = Math.abs(u)
        const idx = Math.min(steps - 1, Math.floor(au / 2))
        return Math.sign(u) * XS[idx]
      }

      const kSpring = st.dragging ? 18 : 5.5
      st.s += (st.T - st.s) * (1 - Math.exp(-kSpring * dt))

      const currentActive = clampIndex(Math.round(st.s))
      if (currentActive !== st.lastActive) {
        const dir = Math.sign(st.T - st.s) || 1
        st.lastActive = currentActive
        setCaptionDir(dir)
        setActiveIdx(currentActive)
        setCaptionKey((prev) => prev + 1)
      }

      const floorIdx = Math.max(0, Math.min(N_PROJECTS - 2, Math.floor(st.s)))
      const frac = Math.max(0, Math.min(1, st.s - floorIdx))
      const yA = ARCHIVE_PROJECTS[floorIdx].year
      const yB = ARCHIVE_PROJECTS[floorIdx + 1].year
      const targetYear = yA + (yB - yA) * frac

      st.smoothYear += (targetYear - st.smoothYear) * (1 - Math.exp(-14 * dt))
      if (dotRef.current) {
        const pct = Math.max(0, Math.min(1, (st.smoothYear - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)))
        dotRef.current.style.left = `${pct * 100}%`
      }

      const shelfRect = shelfRef.current?.getBoundingClientRect()
      const W = window.innerWidth
      const cy = shelfRect ? shelfRect.top + shelfRect.height / 2 : window.innerHeight * 0.45
      const settled = Math.abs(st.T - st.s) < 0.3 && !st.detailOpen
      const onCover =
        settled &&
        Math.abs(st.mx - W / 2) < 0.55 * d &&
        Math.abs(st.my - cy) < 0.55 * H

      const targetTiltY = onCover
        ? ((st.mx - W / 2) / (0.55 * d)) * 8
        : ((st.mx - W / 2) / Math.max(1, W)) * 4
      const targetTiltX = onCover ? -((st.my - cy) / (H / 2)) * 5 : 0
      const tiltEase = 1 - Math.exp(-7 * dt)
      st.tiltY += (targetTiltY - st.tiltY) * tiltEase
      st.tiltX += (targetTiltX - st.tiltX) * tiltEase

      if (ringRef.current) {
        const ringScale = st.detailOpen ? 0 : smoothstep(Math.max(0, 1 - Math.abs(st.T - st.s) * 3))
        ringRef.current.style.transform = `translate(-50%, -50%) scale(${ringScale.toFixed(3)})`
        ringRef.current.style.opacity = ringScale > 0.02 ? '1' : '0'
        ringRef.current.style.left = `calc(50% - ${d * 0.46}px)`
        ringRef.current.style.top = `calc(50% + ${H * 0.35}px)`
      }

      const liftEase = 1 - Math.exp(-12 * dt)
      for (let v = 0; v < N_PROJECTS; v++) {
        const el = tapeElsRef.current[v]
        if (!el) continue

        const r = v - st.s
        const absR = Math.abs(r)
        const o = smoothstep(Math.max(0, 1 - absR))
        const B = absR < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5
        const u = r * (ws + gap) + (d - ws + 1.5 * gap) * B

        const sc = 1 / (1 + Math.pow(Math.abs(u) / U, 1.5))
        const k = 1 / sc

        const targetLift = st.hoveredV === v && absR > 0.5 ? 1 : 0
        st.lifts[v] += (targetLift - st.lifts[v]) * liftEase
        const lift = st.lifts[v]

        const z = PERSPECTIVE * (1 - k) + o * H * 0.1
        const x = xsc(u) * k
        const y = (H * 0.5 * (1 - sc) * 0.42 + o * H * 0.012 - lift * H * 0.05) * k

        const rotY = Math.sign(u) * Math.min(1, Math.abs(u) / U) * 24 * (1 - o) - 90 * o + st.tiltY * o
        const rotX = st.tiltX * o

        el.style.width = `${ws}px`
        el.style.height = `${H}px`
        el.style.marginLeft = `${-ws / 2}px`
        el.style.marginTop = `${-H / 2}px`
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`
        el.style.zIndex = `${Math.round(3000 + z)}`

        const spineShade = Math.min(0.55, o * 0.5 + (1 - sc) * 0.3)
        const coverShade = (1 - o) * 0.82
        el.style.setProperty('--ws', `${ws}px`)
        el.style.setProperty('--d', `${d}px`)
        el.style.setProperty('--h', `${H}px`)
        el.style.setProperty('--sp-shade', spineShade.toFixed(3))
        el.style.setProperty('--cv-shade', coverShade.toFixed(3))

        if (o > 0.85) {
          st.activeCoverEl = el.querySelector('[data-cover-face]')
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const openDetail = (proj) => {
    const st = stateRef.current
    st.T = clampIndex(Math.round(st.T))
    st.s = st.T
    setDetailProject(proj)
    setIsDetailOpen(true)

    requestAnimationFrame(() => {
      const sheet = detailRef.current
      if (!sheet) return

      const coverEl = st.activeCoverEl
      const rect = coverEl
        ? coverEl.getBoundingClientRect()
        : {
            top: window.innerHeight * 0.25,
            left: window.innerWidth * 0.38,
            right: window.innerWidth * 0.62,
            bottom: window.innerHeight * 0.72,
          }

      const top = Math.max(0, rect.top)
      const left = Math.max(0, rect.left)
      const right = Math.max(0, window.innerWidth - rect.right)
      const bottom = Math.max(0, window.innerHeight - rect.bottom)

      sheet.getAnimations().forEach((a) => a.cancel())
      sheet.animate(
        [
          { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 4px)` },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        ],
        {
          duration: 950,
          easing: 'cubic-bezier(.76,0,.18,1)',
          fill: 'both',
        }
      )

      detailLinesRef.current.forEach((lineEl, i) => {
        if (!lineEl) return
        lineEl.getAnimations().forEach((a) => a.cancel())
        lineEl.animate(
          [{ transform: 'translateY(110%)' }, { transform: 'translateY(0%)' }],
          {
            duration: 850,
            delay: 520 + i * 70,
            easing: 'cubic-bezier(.2,.8,.2,1)',
            fill: 'both',
          }
        )
      })

      const circleDelays = [0, 110, 200, 280, 340, 400, 160]
      inkCirclesRef.current.forEach((circleEl, idx) => {
        if (!circleEl) return
        circleEl.getAnimations().forEach((a) => a.cancel())
        circleEl.animate([{ r: 0 }, { r: 720 }], {
          duration: 1200,
          delay: 460 + (circleDelays[idx] || 0),
          easing: 'cubic-bezier(.22,1,.36,1)',
          fill: 'both',
        })
      })
    })
  }

  const closeDetail = () => {
    const sheet = detailRef.current
    const st = stateRef.current
    if (!sheet) {
      setIsDetailOpen(false)
      return
    }

    const coverEl = st.activeCoverEl
    const rect = coverEl
      ? coverEl.getBoundingClientRect()
      : {
          top: window.innerHeight * 0.25,
          left: window.innerWidth * 0.38,
          right: window.innerWidth * 0.62,
          bottom: window.innerHeight * 0.72,
        }

    const top = Math.max(0, rect.top)
    const left = Math.max(0, rect.left)
    const right = Math.max(0, window.innerWidth - rect.right)
    const bottom = Math.max(0, window.innerHeight - rect.bottom)

    const anim = sheet.animate(
      [
        { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
        { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round 4px)` },
      ],
      {
        duration: 750,
        easing: 'cubic-bezier(.76,0,.18,1)',
        fill: 'both',
      }
    )
    anim.onfinish = () => {
      setIsDetailOpen(false)
      sheet.getAnimations().forEach((a) => a.cancel())
    }
  }

  const handleShelfPointerDown = (e) => {
    stateRef.current.dragging = true
    stateRef.current.moved = false
    stateRef.current.dragStartX = e.clientX
    stateRef.current.dragStartT = stateRef.current.T
  }

  const handleShelfWheel = (e) => {
    if (stateRef.current.detailOpen) return
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
    if (Math.abs(delta) < 4) return

    e.preventDefault()
    const H = probeRef.current ? probeRef.current.offsetHeight || 360 : 360
    const ws = (H * 142) / 840
    const gap = H * 0.05

    const nextT = stateRef.current.T + (delta / (ws + gap)) * 0.45
    stateRef.current.T = Math.max(-0.25, Math.min(N_PROJECTS - 0.75, nextT))
    clearTimeout(stateRef.current.wheelTimer)
    stateRef.current.wheelTimer = setTimeout(() => {
      stateRef.current.T = clampIndex(Math.round(stateRef.current.T))
    }, 160)
  }

  const handleTapeClick = (v, proj) => {
    if (stateRef.current.moved) return
    const r = v - stateRef.current.s
    if (Math.abs(r) < 0.45) {
      openDetail(proj)
    } else {
      stateRef.current.T = clampIndex(v)
    }
  }

  const handleTimelineClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const clickedYear = MIN_YEAR + pct * (MAX_YEAR - MIN_YEAR)

    let bestIdx = 0
    let bestDiff = Infinity
    ARCHIVE_PROJECTS.forEach((p, idx) => {
      const diff = Math.abs(p.year - clickedYear)
      if (diff < bestDiff) {
        bestDiff = diff
        bestIdx = idx
      }
    })

    stateRef.current.T = bestIdx
  }

  const currentProject = ARCHIVE_PROJECTS[activeIdx]

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative z-10 bg-[#0B0C0E] rounded-t-[40px] sm:rounded-t-[56px] -mt-10 pt-20 sm:pt-28 pb-24 overflow-hidden select-none"
    >
      <style>{`
        @keyframes vhsSlideIn {
          from { transform: translateY(var(--slide-from, 105%)); }
          to { transform: translateY(0%); }
        }
        .vhs-mask-enter {
          animation: vhsSlideIn 650ms cubic-bezier(.2,.8,.2,1) both;
        }
        .vhs-probe {
          height: min(46vh, 32vw);
        }
        @media (max-width: 767px) {
          .vhs-probe {
            height: min(66vw, 38svh);
          }
        }
        .vhs-tape {
          position: absolute;
          left: 50%;
          top: 50%;
          transform-style: preserve-3d;
          cursor: pointer;
        }
        .vhs-face {
          position: absolute;
          top: 0;
          left: 0;
          height: var(--h);
          backface-visibility: hidden;
          border-radius: 6px;
          overflow: hidden;
        }
        .vhs-spine {
          width: var(--ws);
          transform: translateZ(calc(var(--d) / 2));
        }
        .vhs-spine::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #000;
          opacity: var(--sp-shade, 0);
          pointer-events: none;
        }
        .vhs-cover {
          width: var(--d);
          transform: rotateY(90deg) translateZ(calc(var(--ws) / 2));
          transform-origin: left center;
          box-shadow: 0 34px 60px -24px rgba(0, 0, 0, 0.85);
        }
        .vhs-cover::after {
          content: '';
          position: absolute;
          inset: 0;
          background: #000;
          opacity: var(--cv-shade, 0);
          pointer-events: none;
        }
      `}</style>

      <div ref={probeRef} className="vhs-probe fixed pointer-events-none opacity-0 -z-50" aria-hidden="true" />

      {/* Section Header */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 mb-6 sm:mb-8 text-center">
        <FadeIn delay={0} y={20}>
          <span className="mono text-xs uppercase tracking-[0.25em] text-[#D97757] mb-3 block">
            [ 03 — PROJECT ARCHIVE ]
          </span>
        </FadeIn>
        <FadeIn delay={0.08} y={30}>
          <h2
            style={{ fontSize: 'clamp(2.2rem, 6.5vw, 5.2rem)' }}
            className="font-display hero-heading font-bold uppercase leading-none tracking-tight"
          >
            Selected Works
          </h2>
        </FadeIn>
      </div>

      {/* 3D Curved Archive Shelf Stage */}
      <div
        ref={shelfRef}
        onPointerDown={handleShelfPointerDown}
        onWheel={handleShelfWheel}
        className="relative z-10 w-full flex items-center justify-center touch-pan-y"
        style={{
          height: 'calc(min(46vh, 32vw) + 96px)',
          perspective: `${PERSPECTIVE}px`,
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2"
          style={{
            top: 'calc(50% + min(46vh, 32vw) * 0.46)',
            width: 'min(85vw, 760px)',
            height: '86px',
            background:
              'radial-gradient(50% 50% at 50% 40%, rgba(217,119,87,0.18), rgba(0,0,0,0.55) 55%, transparent 74%)',
          }}
        />

        <div className="relative w-0 h-0" style={{ transformStyle: 'preserve-3d' }}>
          {ARCHIVE_PROJECTS.map((proj, v) => (
            <div
              key={proj.id}
              ref={(el) => {
                tapeElsRef.current[v] = el
              }}
              onPointerEnter={() => {
                stateRef.current.hoveredV = v
              }}
              onPointerLeave={() => {
                if (stateRef.current.hoveredV === v) stateRef.current.hoveredV = -1
              }}
              onClick={() => handleTapeClick(v, proj)}
              className="vhs-tape"
            >
              {/* SPINE FACE */}
              <div
                className="vhs-face vhs-spine border border-white/15 bg-[#15171C] flex flex-col items-center justify-between py-3.5 px-1.5"
                style={{
                  backgroundImage: `linear-gradient(180deg, ${proj.accent}44 0%, #14161B 28%, #101216 100%)`,
                }}
              >
                <span
                  className="w-4 h-4 rounded-sm border border-white/25 flex items-center justify-center mono text-[8px] font-bold text-[#F4F3EF]"
                  style={{ backgroundColor: proj.accent }}
                >
                  0{v + 1}
                </span>

                <span
                  className="font-display font-bold uppercase tracking-wider text-[11px] text-[#F4F3EF]/90 whitespace-nowrap"
                  style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
                >
                  {proj.title}
                </span>

                <div className="flex flex-col items-center gap-1">
                  <span className="mono text-[7px] tracking-widest text-[#D97757] font-semibold">
                    GILANG
                  </span>
                  <span className="mono text-[7px] px-1 py-0.5 border border-white/30 text-[#F4F3EF]/80 leading-none">
                    {proj.year}
                  </span>
                </div>
              </div>

              {/* FRONT COVER FACE */}
              <div
                data-cover-face
                className="vhs-face vhs-cover border border-white/20 bg-[#14161B] flex flex-col justify-between p-3.5"
                style={{
                  backgroundImage: `radial-gradient(circle at 85% 12%, ${proj.accent}55 0%, transparent 50%), linear-gradient(165deg, #1A1D24 0%, #0E1014 100%)`,
                }}
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10 shrink-0">
                  <span className="mono text-[9px] font-bold tracking-widest text-[#D97757]">
                    {proj.code}
                  </span>
                  <span className="mono text-[9px] px-1.5 py-0.5 rounded bg-white/[0.06] text-[#F4F3EF]/80">
                    {proj.year}
                  </span>
                </div>

                <div className="relative my-2.5 flex-1 rounded-xl border border-white/15 overflow-hidden bg-[#0B0C0E] flex flex-col justify-between p-2.5">
                  {proj.previewUrl ? (
                    <>
                      <img
                        src={proj.previewUrl}
                        alt={proj.title}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/85 via-transparent to-[#0B0C0E]/35" />
                    </>
                  ) : (
                    <div
                      className="absolute inset-0 opacity-35"
                      style={{
                        backgroundImage: `repeating-linear-gradient(-45deg, ${proj.accent}55 0px, ${proj.accent}55 2px, transparent 2px, transparent 10px)`,
                      }}
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-1">
                    <span
                      className="mono text-[8px] uppercase tracking-wider px-2 py-0.5 rounded text-[#F4F3EF] truncate"
                      style={{ backgroundColor: `${proj.accent}E6` }}
                    >
                      {proj.genre}
                    </span>
                  </div>

                  <div className="relative z-10 self-start">
                    <span className="mono text-[8px] text-[#F4F3EF]/85 bg-[#0B0C0E]/85 border border-white/10 px-2 py-0.5 rounded">
                      {proj.duration}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 pt-1">
                  <h4 className="font-display text-sm sm:text-base font-bold leading-snug text-[#F4F3EF] truncate mb-1">
                    {proj.title}
                  </h4>
                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-white/10">
                    <span className="mono text-[8px] uppercase tracking-wider text-[#F4F3EF]/60 truncate">
                      {proj.role}
                    </span>
                    <span className="mono text-[8px] font-bold px-1.5 py-0.5 rounded border border-[#D97757]/60 text-[#D97757] shrink-0 whitespace-nowrap">
                      OPEN ↗
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Inspect Ring on Active Cover Lower-Left */}
        <button
          ref={ringRef}
          type="button"
          onClick={() => openDetail(currentProject)}
          aria-label={`Open ${currentProject.title} details`}
          className="absolute z-[3500] w-10 h-10 rounded-full border border-[#D97757] bg-[#0B0C0E]/90 backdrop-blur-sm flex items-center justify-center text-[#D97757] hover:bg-[#D97757] hover:text-[#0B0C0E] transition-colors cursor-pointer"
        >
          <svg width="11" height="13" viewBox="0 0 12 14" fill="currentColor">
            <path d="M1 1.5L11 7L1 12.5V1.5Z" />
          </svg>
        </button>
      </div>

      {/* Active Caption + Left/Right Navigation Arrows */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 mt-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            stateRef.current.T = clampIndex(Math.round(stateRef.current.T) - 1)
          }}
          disabled={activeIdx === 0}
          aria-label="Previous project"
          className="w-11 h-11 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#D97757] hover:text-[#D97757] disabled:opacity-30 disabled:pointer-events-none text-[#F4F3EF] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <svg width="22" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M6 1L1 6l5 5M1 6h23" />
          </svg>
        </button>

        <div
          onClick={() => openDetail(currentProject)}
          className="flex-1 text-center cursor-pointer group"
        >
          <div className="overflow-hidden">
            <h3
              key={`title-${captionKey}`}
              style={{
                '--slide-from': `${captionDir * 105}%`,
                fontSize: 'clamp(1.6rem, 3.3vw, 2.85rem)',
              }}
              className="vhs-mask-enter font-display font-bold tracking-tight text-[#D97757] group-hover:underline decoration-1 underline-offset-4"
            >
              {currentProject.title}
            </h3>
          </div>

          <div className="overflow-hidden mt-1.5">
            <p
              key={`sub-${captionKey}`}
              style={{ '--slide-from': `${captionDir * 105}%` }}
              className="vhs-mask-enter mono text-[10px] tracking-[0.24em] uppercase text-[#F4F3EF]/75"
            >
              {currentProject.tagline}
            </p>
          </div>

          <div className="w-5 h-[1px] bg-[#D97757] mx-auto my-2.5" />

          <div className="overflow-hidden">
            <p
              key={`meta-${captionKey}`}
              style={{ '--slide-from': `${captionDir * 105}%` }}
              className="vhs-mask-enter mono text-[11px] tracking-[0.12em] uppercase text-[#F4F3EF]/60"
            >
              {currentProject.year} — {currentProject.genre} ({currentProject.role})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            stateRef.current.T = clampIndex(Math.round(stateRef.current.T) + 1)
          }}
          disabled={activeIdx === N_PROJECTS - 1}
          aria-label="Next project"
          className="w-11 h-11 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#D97757] hover:text-[#D97757] disabled:opacity-30 disabled:pointer-events-none text-[#F4F3EF] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <svg width="22" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M18 1l5 5-5 5M23 6H0" />
          </svg>
        </button>
      </div>

      {/* Bottom Interactive Timeline Ruler (2024 - 2026) */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 md:px-12 mt-10">
        <div
          onClick={handleTimelineClick}
          className="relative h-10 cursor-pointer flex items-center"
          title="Click along timeline to jump to project year"
        >
          <div className="absolute left-0 right-0 top-3 h-[1px] bg-[#D97757]/65" />

          {[2024, 2025, 2026].map((yr, idx, arr) => {
            const pct = ((yr - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * 100
            return (
              <div
                key={yr}
                style={{ left: `${pct}%` }}
                className="absolute top-3 -translate-x-1/2 flex flex-col items-center"
              >
                <span className="w-[1px] h-3 bg-[#D97757]/80 block" />
                <span
                  className={`mono text-[10px] text-[#D97757] mt-1.5 ${
                    idx === 0 ? 'translate-x-2' : idx === arr.length - 1 ? '-translate-x-2' : ''
                  }`}
                >
                  {yr}
                </span>
              </div>
            )
          })}

          <div
            ref={dotRef}
            style={{ left: '50%' }}
            className="absolute top-3 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#D97757] shadow-[0_0_12px_#D97757]"
          />
        </div>
      </div>

      {/* Full-Screen Expandable Detail Sheet */}
      {isDetailOpen && detailProject && (
        <div
          ref={detailRef}
          className="fixed inset-0 z-[100] bg-[#121418] text-[#F4F3EF] overflow-y-auto"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12 pt-7 pb-4 flex items-center justify-between">
            <button
              type="button"
              onClick={closeDetail}
              className="mono text-[11px] font-semibold uppercase tracking-[0.16em] px-4 py-2 border border-white/25 hover:border-[#D97757] hover:text-[#D97757] transition-colors cursor-pointer"
            >
              CLOSE
            </button>

            <div className="hidden sm:flex items-center gap-3 mono text-[11px] uppercase tracking-[0.16em] text-[#D97757]">
              <span>GILANG MUHARAM</span>
              <span className="w-8 h-[1px] bg-[#D97757]" />
              <span>PROJECT ARCHIVE</span>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-12 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="overflow-hidden">
                <p
                  ref={(el) => {
                    detailLinesRef.current[0] = el
                  }}
                  className="mono text-xs uppercase tracking-[0.22em] text-[#D97757]"
                >
                  {detailProject.tagline}
                </p>
              </div>

              <div className="overflow-hidden">
                <h2
                  ref={(el) => {
                    detailLinesRef.current[1] = el
                  }}
                  style={{ fontSize: 'clamp(2.25rem, 4.8vw, 4.4rem)' }}
                  className="font-display font-bold leading-[1.04] tracking-tight text-[#F4F3EF]"
                >
                  {detailProject.title}
                </h2>
              </div>

              <div className="overflow-hidden">
                <p
                  ref={(el) => {
                    detailLinesRef.current[2] = el
                  }}
                  className="mono text-xs uppercase tracking-widest text-[#F4F3EF]/60"
                >
                  {detailProject.year} / {detailProject.genre} / {detailProject.duration}
                </p>
              </div>

              <div className="overflow-hidden">
                <p
                  ref={(el) => {
                    detailLinesRef.current[3] = el
                  }}
                  className="text-base sm:text-lg text-[#F4F3EF]/85 leading-relaxed max-w-2xl"
                >
                  {detailProject.synopsis}
                </p>
              </div>

              <div className="overflow-hidden">
                <div
                  ref={(el) => {
                    detailLinesRef.current[4] = el
                  }}
                  className="space-y-2 pt-2 border-t border-white/10"
                >
                  <span className="mono text-[10px] uppercase tracking-widest text-[#D97757] block">
                    Key Responsibilities — {detailProject.role}
                  </span>
                  {detailProject.responsibilities.map((item, i) => (
                    <p key={i} className="text-sm text-[#F4F3EF]/80 flex items-start gap-2">
                      <span className="text-[#D97757]">▪</span>
                      <span>{item}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden pt-2">
                <div
                  ref={(el) => {
                    detailLinesRef.current[5] = el
                  }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <a
                    href={detailProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mono text-xs font-semibold uppercase tracking-[0.16em] px-6 py-3.5 border border-[#D97757] bg-[#D97757] text-[#0B0C0E] hover:bg-transparent hover:text-[#D97757] transition-colors"
                  >
                    {detailProject.buttonLabel} ↗
                  </a>

                  <div className="flex flex-wrap gap-1.5">
                    {detailProject.tools.map((t) => (
                      <span
                        key={t}
                        className="mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#F4F3EF]/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <svg
                viewBox="0 0 474 720"
                className="w-full max-w-[380px] h-auto rounded-2xl border border-white/15 shadow-2xl bg-[#0B0C0E]"
              >
                <defs>
                  <filter id="vhs-ink-bleed">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.012"
                      numOctaves="3"
                      seed="7"
                      result="noise"
                    />
                    <feDisplacementMap
                      in="SourceGraphic"
                      in2="noise"
                      scale="110"
                      xChannelSelector="R"
                      yChannelSelector="G"
                    />
                  </filter>
                  <mask id="vhs-ink-mask">
                    <g filter="url(#vhs-ink-bleed)">
                      {[
                        [150, 260],
                        [340, 480],
                        [250, 110],
                        [95, 610],
                        [395, 210],
                        [260, 680],
                        [235, 380],
                      ].map(([cx, cy], idx) => (
                        <circle
                          key={idx}
                          ref={(el) => {
                            inkCirclesRef.current[idx] = el
                          }}
                          cx={cx}
                          cy={cy}
                          r="0"
                          fill="#ffffff"
                        />
                      ))}
                    </g>
                  </mask>
                  <linearGradient id="poster-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={detailProject.accent} stopOpacity="0.65" />
                    <stop offset="55%" stopColor="#0B0C0E" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0B0C0E" stopOpacity="0.95" />
                  </linearGradient>
                </defs>

                <g mask="url(#vhs-ink-mask)">
                  <rect width="474" height="720" fill="#14161B" />
                  {detailProject.previewUrl && (
                    <image
                      href={detailProject.previewUrl}
                      x="0"
                      y="0"
                      width="474"
                      height="720"
                      preserveAspectRatio="xMidYMin slice"
                    />
                  )}
                  <rect width="474" height="720" fill="url(#poster-grad)" opacity="0.72" />

                  <text
                    x="32"
                    y="54"
                    fill="#F4F3EF"
                    fontSize="13"
                    fontFamily="monospace"
                    letterSpacing="3"
                  >
                    {detailProject.code} // {detailProject.year}
                  </text>
                  <text
                    x="32"
                    y="580"
                    fill="#D97757"
                    fontSize="14"
                    fontFamily="monospace"
                    letterSpacing="3"
                  >
                    {detailProject.genre.toUpperCase()}
                  </text>
                  <text
                    x="32"
                    y="625"
                    fill="#F4F3EF"
                    fontSize="32"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {detailProject.title}
                  </text>
                  <text
                    x="32"
                    y="665"
                    fill="#F4F3EF"
                    opacity="0.7"
                    fontSize="14"
                    fontFamily="monospace"
                  >
                    {detailProject.role}
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects