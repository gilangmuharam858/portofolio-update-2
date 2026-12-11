import { FadeIn } from './MotionPrimitives'

const SERVICES = [
  {
    num: '01',
    name: 'Business Process Analysis',
    desc: 'Mapping current workflows (AS-IS), identifying operational bottlenecks, and designing structured process improvements (TO-BE).',
  },
  {
    num: '02',
    name: 'System Modeling & Requirements',
    desc: 'Translating user needs into clear system documentation, flowcharts, and functional specifications ready for development.',
  },
  {
    num: '03',
    name: 'Field Research & Data Collection',
    desc: 'Conducting structured questionnaires, user interviews, and empirical observations to validate real-world problems.',
  },
  {
    num: '04',
    name: 'Frontend Web Development',
    desc: 'Building responsive, interactive web interfaces using React, JavaScript, and Tailwind CSS with clean component architecture.',
  },
  {
    num: '05',
    name: 'UI/UX & Digital Prototyping',
    desc: 'Designing intuitive layouts and user flows that prioritize clarity, usability, and modern visual hierarchy.',
  },
]

function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-10 bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28"
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((item, i) => (
          <FadeIn
            key={item.num}
            delay={i * 0.1}
            y={30}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 first:border-t"
          >
            <span
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              className="font-black leading-none text-[#0C0C0C] shrink-0"
            >
              {item.num}
            </span>

            <div className="flex flex-col gap-2 md:max-w-2xl w-full">
              <h3
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                className="font-medium uppercase tracking-tight text-[#0C0C0C]"
              >
                {item.name}
              </h3>
              <p
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]/60"
              >
                {item.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection