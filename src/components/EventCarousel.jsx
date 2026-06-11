import { motion } from 'framer-motion'
import { content } from '../content'

const FieldLines = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.07]" viewBox="0 0 208 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect x="8" y="8" width="192" height="194" fill="none" stroke="white" strokeWidth="1.5"/>
    <line x1="0" y1="105" x2="208" y2="105" stroke="white" strokeWidth="1"/>
    <circle cx="104" cy="105" r="36" fill="none" stroke="white" strokeWidth="1.5"/>
    <rect x="8" y="74" width="38" height="62" fill="none" stroke="white" strokeWidth="1"/>
    <rect x="162" y="74" width="38" height="62" fill="none" stroke="white" strokeWidth="1"/>
    <circle cx="104" cy="105" r="2.5" fill="white"/>
  </svg>
)

function EventCard({ title, date, tag, img, grad }) {
  return (
    <div className="glass-card flex-none w-52 h-[210px] rounded-2xl overflow-hidden relative">
      {img ? <img src={img} alt={title} className="absolute inset-0 w-full h-full object-cover object-center" loading="lazy" draggable="false" /> : (<><div className={`absolute inset-0 bg-gradient-to-br ${grad}`} /><FieldLines /></>)}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/45 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="font-body text-[9px] font-semibold tracking-[0.2em] uppercase text-brand mb-1">{tag}</p>
        <h3 className="font-display text-ice leading-tight tracking-wide mb-1" style={{ fontSize: '1.1rem' }}>{title}</h3>
        <p className="font-body text-ice/50 text-[11px] leading-snug">{date}</p>
      </div>
    </div>
  )
}

export default function EventCarousel() {
  const events = content.events_list
  return (
    <section className="py-10 overflow-hidden">
      <div className="section-divider mb-8" />
      <motion.div className="text-center px-6 mb-7" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <h2 className="font-display text-ice tracking-wide" style={{ fontSize: 'clamp(2rem, 8vw, 3rem)' }}>{content.events.title}</h2>
      </motion.div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-ink via-ink/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-ink via-ink/80 to-transparent z-10 pointer-events-none" />
        <div className="marquee-track py-1">
          <div className="marquee-set">{events.map((ev, i) => <EventCard key={i} {...ev} />)}</div>
          <div className="marquee-set" aria-hidden="true">{events.map((ev, i) => <EventCard key={`b${i}`} {...ev} />)}</div>
          <div className="marquee-set" aria-hidden="true">{events.map((ev, i) => <EventCard key={`c${i}`} {...ev} />)}</div>
        </div>
      </div>
    </section>
  )
}
