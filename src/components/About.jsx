import { FadeIn, AnimatedText, ContactButton } from './MotionPrimitives'

function About() {
  const pillars = [
    { code: 'SYS.01', label: 'AS-IS & TO-BE Mapping' },
    { code: 'SYS.02', label: 'Empirical Field Research' },
    { code: 'SYS.03', label: 'React & Web Architecture' },
  ]

  return (
    <section
      id="about"
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 md:px-12 py-28 bg-transparent border-t border-white/10"
    >
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center">
        <FadeIn delay={0} y={20}>
          <span className="mono text-xs uppercase tracking-[0.25em] text-[#D97757] mb-6 block">
            [ 01 — PROFILE &amp; APPROACH ]
          </span>
        </FadeIn>

        <FadeIn delay={0.1} y={30}>
          <h2
            style={{ fontSize: 'clamp(2.5rem, 8vw, 6.5rem)' }}
            className="font-display hero-heading font-bold uppercase leading-none tracking-tight mb-12"
          >
            About Me
          </h2>
        </FadeIn>

        <AnimatedText
          text="Berfokus pada jembatan antara kebutuhan bisnis dan solusi teknologi. Melalui pendekatan analisis proses bisnis, pengumpulan data lapangan, serta pengembangan antarmuka web yang terstruktur, saya membantu mengubah alur kerja yang kompleks menjadi sistem yang efisien dan mudah digunakan."
          style={{ fontSize: 'clamp(1.1rem, 2.2vw, 1.65rem)' }}
          className="text-[#F4F3EF] font-medium text-center leading-relaxed max-w-3xl"
        />

        {/* 3 Pilar Keahlian Tanpa Tumpang Tindih */}
        <FadeIn
          delay={0.25}
          y={20}
          className="grid sm:grid-cols-3 gap-4 w-full max-w-3xl mt-14"
        >
          {pillars.map((item) => (
            <div
              key={item.code}
              className="px-5 py-4 rounded-2xl border border-white/10 bg-[#121417]/80 backdrop-blur-xs text-left"
            >
              <span className="mono text-xs text-[#D97757] block mb-1">{item.code}</span>
              <span className="text-sm font-medium text-[#F4F3EF]">{item.label}</span>
            </div>
          ))}
        </FadeIn>

        <div className="mt-14">
          <ContactButton href="#contact" label="Diskusi Project" />
        </div>
      </div>
    </section>
  )
}

export default About