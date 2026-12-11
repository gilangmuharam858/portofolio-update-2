import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react'
import { FadeIn, Magnet } from './MotionPrimitives'

function Contact() {
  const [copied, setCopied] = useState(false)
  const email = 'gilangmuharam858@gmail.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const socials = [
    {
      label: 'GitHub',
      handle: '@gilangmuharam858',
      href: 'https://github.com/gilangmuharam858',
    },
    {
      label: 'Instagram',
      handle: '@glg_mhrm',
      href: 'https://instagram.com/glg_mhrm',
    },
    {
      label: 'Email Direct',
      handle: email,
      href: `mailto:${email}`,
    },
  ]

  return (
    <section
      id="contact"
      className="relative z-20 bg-[#0B0C0E] border-t border-white/10 px-6 md:px-12 pt-24 sm:pt-32 pb-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Tag & Headline */}
        <div className="grid lg:grid-cols-12 gap-10 items-end pb-16 border-b border-white/10">
          <div className="lg:col-span-8">
            <FadeIn delay={0} y={20}>
              <span className="mono text-xs uppercase tracking-[0.25em] text-[#D97757] mb-5 block">
                [ 04 — INITIATE CONTACT ]
              </span>
            </FadeIn>

            <FadeIn delay={0.1} y={35}>
              <h2
                style={{ fontSize: 'clamp(2.5rem, 7.5vw, 6rem)' }}
                className="font-display hero-heading font-bold uppercase leading-[0.95] tracking-tight"
              >
                Let&rsquo;s Build Something Structured.
              </h2>
            </FadeIn>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <FadeIn delay={0.2} y={25}>
              <Magnet padding={80} strength={4}>
                <a
                  href={`mailto:${email}`}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#F4F3EF] text-[#0B0C0E] font-semibold uppercase tracking-wider px-8 py-4 text-xs sm:text-sm transition-colors duration-300 hover:bg-[#D97757]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Kirim Email</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnet>
            </FadeIn>
          </div>
        </div>

        {/* Middle Grid: Quick Copy Email + Social Links */}
        <div className="grid md:grid-cols-12 gap-10 pt-14">
          {/* Kolom Kiri: Copy Email & Lokasi */}
          <FadeIn delay={0.15} y={25} className="md:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[#F4F3EF]/70 text-base sm:text-lg leading-relaxed max-w-md mb-6">
                Terbuka untuk peluang magang, kolaborasi analisis sistem, maupun pengembangan proyek web.
              </p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-white/15 bg-[#121418] hover:border-[#D97757] transition-colors cursor-pointer"
              >
                <span className="mono text-xs sm:text-sm text-[#F4F3EF]">{email}</span>
                <span className="text-[#D97757]">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </span>
                <span className="mono text-[10px] uppercase tracking-wider text-[#F4F3EF]/50">
                  {copied ? 'Copied' : 'Copy'}
                </span>
              </button>
            </div>

          </FadeIn>

          {/* Kolom Kanan: Editorial Social Rows */}
          <div className="md:col-span-6 flex flex-col">
            {socials.map((item, idx) => (
              <FadeIn key={item.label} delay={0.1 * (idx + 1)} y={20}>
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="group flex items-center justify-between py-5 border-b border-white/10 first:border-t hover:border-[#D97757] transition-colors"
                >
                  <div>
                    <span className="mono text-[11px] uppercase tracking-widest text-[#F4F3EF]/50 block mb-1">
                      {item.label}
                    </span>
                    <span className="font-display text-lg sm:text-xl font-medium text-[#F4F3EF] group-hover:text-[#D97757] transition-colors">
                      {item.handle}
                    </span>
                  </div>

                  <span className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#F4F3EF]/70 group-hover:border-[#D97757] group-hover:bg-[#D97757] group-hover:text-[#0B0C0E] transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact