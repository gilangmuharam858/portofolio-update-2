import profileImage from '../assets/profile-gilang.png'
import ShaderImage from './ShaderImage'
import { FadeIn, Magnet, ContactButton } from './MotionPrimitives'

function Hero() {
  const navItems = [
    { num: '01', label: 'About', href: '#about' },
    { num: '02', label: 'Experience', href: '#experience' },
    { num: '03', label: 'Capabilities', href: '#services' },
    { num: '04', label: 'Projects', href: '#projects' },
    { num: '05', label: 'Contact', href: '#contact' },
  ]

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between px-6 md:px-12 pt-6 md:pt-8 pb-12 bg-transparent overflow-hidden"
    >
      {/* Top Bar */}
      <FadeIn delay={0} y={-16} as="header" className="relative z-20 w-full">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-end gap-4 pb-5 border-b border-white/10">
          <nav className="flex flex-wrap items-center gap-4 sm:gap-8 md:gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex items-center gap-1.5 text-[#F4F3EF]/80 hover:text-[#D97757] font-medium uppercase tracking-wider text-xs sm:text-sm transition-colors"
              >
                <span className="mono text-[10px] text-[#D97757] opacity-70 group-hover:opacity-100">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </FadeIn>

      {/* Center Display Headline */}
      <div className="max-w-7xl mx-auto w-full my-auto pt-10 pb-8">
        <FadeIn delay={0.1} y={20}>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-6 max-w-full">
            <span className="w-2 h-2 rounded-full bg-[#D97757] shrink-0 animate-pulse" />
            <span className="mono text-[11px] uppercase tracking-widest text-[#F4F3EF]/80 truncate">
              Information Systems &amp; Business Process Analyst
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} y={35}>
          <h1
            style={{ fontSize: 'clamp(2.75rem, 9.5vw, 8rem)' }}
            className="font-display hero-heading font-bold uppercase tracking-tight leading-[0.98] mb-10 break-words"
          >
            Gilang Muharam
          </h1>
        </FadeIn>

        {/* Bottom 2-Column Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end pt-8 border-t border-white/10">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <FadeIn delay={0.35} y={20}>
              <p className="text-[#F4F3EF]/75 font-normal text-base sm:text-lg md:text-xl leading-relaxed max-w-xl">
                Mahasiswa Sistem Informasi Universitas Negeri Semarang (Semester 5) yang merancang
                pemetaan proses bisnis (AS-IS &amp; TO-BE), analisis kebutuhan sistem, dan antarmuka
                web modern untuk menyelesaikan masalah operasional nyata.
              </p>
            </FadeIn>

            <FadeIn delay={0.45} y={20} className="flex flex-wrap items-center gap-4">
              <ContactButton href="#contact" label="Hubungi Saya" />
              <a
                href="#projects"
                className="px-7 py-3.5 sm:py-4 rounded-full border border-white/15 text-[#F4F3EF] text-xs sm:text-sm font-medium uppercase tracking-wider hover:border-[#F4F3EF] transition-colors"
              >
                Lihat Studi Kasus ↓
              </a>
            </FadeIn>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <FadeIn delay={0.5} y={25} className="w-full max-w-[340px]">
              <Magnet padding={90} strength={4}>
                <div className="relative w-full aspect-[4/4.5] rounded-3xl overflow-hidden border border-white/15 bg-[#141619] shadow-2xl">
                  <ShaderImage
                    src={profileImage}
                    alt="Gilang Muharam"
                    className="w-full h-full"
                  />
                </div>
              </Magnet>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero