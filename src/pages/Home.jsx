import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Phone, MessageCircle, Truck, Plane, Globe2, Cpu, Leaf, ClipboardList, PackageCheck, FileCheck2, Ship, MapPin, Earth, Award, Plus, ChevronLeft, ChevronRight, Warehouse, Check } from 'lucide-react';
import { company, about, services, reefer, whyChoose, faqs } from '../data/site';
import { Img, Video, VideoPanel, Badge, Tilt, FloatingIcons, ServiceOrbit, Button, Reveal, MaskText, TextFill, SectionHead, Icon, Seo, CtaBand, TextLink, ease, fadeUp, stagger } from '../components/ui';
import WorldMap from '../components/WorldMap';
import worldDots from '../data/worldDots.json';
import ShippingGuide from '../components/ShippingGuide';
import FaqSearch from '../components/FaqSearch';
import { WhatsAppIcon } from '../components/Social';

/* ================= HERO ================= */
function QuickQuote() {
  const nav = useNavigate();
  const modes = [['sea', 'By Sea', Ship], ['air', 'By Air', Plane], ['road', 'By Road', Truck]];
  const [mode, setMode] = useState('sea');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const go = (e) => { e.preventDefault(); nav(`/quote?mode=${mode}&pol=${encodeURIComponent(from)}&pod=${encodeURIComponent(to)}`); };
  return (
    <motion.form onSubmit={go} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 1, ease }}
      className="relative rounded-[28px] bg-white p-1 sm:p-2">
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <p className="text-sm font-bold text-ink">Get a free freight quote</p>
        <div role="radiogroup" aria-label="Shipment mode" className="flex rounded-full bg-mist p-1">
          {modes.map(([v, l, I]) => (
            <button key={v} type="button" role="radio" aria-checked={mode === v} onClick={() => setMode(v)} className={`relative flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition sm:text-sm ${mode === v ? 'text-white' : 'text-ink/70 hover:text-ink'}`}>
              {mode === v && <motion.span layoutId="qq-mode" className="absolute inset-0 rounded-full bg-brand shadow-glow" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <I className="relative size-3.5" /><span className="relative">{l.replace('By ', '')}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
        <label className="relative block"><span className="sr-only">From</span><MapPin className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-heading" /><input value={from} onChange={(e) => setFrom(e.target.value)} placeholder={mode === 'road' ? 'Pickup city' : 'From (port / city)'} className="h-14 w-full rounded-2xl border border-line bg-white pl-10 pr-3 text-[16px] text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15" /></label>
        <label className="relative block"><span className="sr-only">To</span><MapPin className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-indigo" /><input value={to} onChange={(e) => setTo(e.target.value)} placeholder={mode === 'road' ? 'Delivery city' : 'To (port / city)'} className="h-14 w-full rounded-2xl border border-line bg-white pl-10 pr-3 text-[16px] text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15" /></label>
        <button className="group inline-flex h-14 items-center justify-center gap-2 rounded-2xl btn-logo px-6 font-semibold text-white transition">Get Quote<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></button>
      </div>
    </motion.form>
  );
}

/* ---- Hero media slider: HD video + Ken Burns photo slides, synced with the service ticker ---- */
/* ================= HERO: full-background image slider with short content ================= */
const slides = [
  { type: 'video', k: 'hero', icon: Ship, label: 'Our Services', points: ['Ocean & Air Freight', 'Road Transport & Custom Clearance', 'Warehousing & Reefer'],  kicker: 'Enabling Cargo Worldwide', t1: 'Your Container Cargo', t2: 'Is in Our Hands', text: 'Precision logistics from origin to destination.', to: '/services', cta: 'Our Services' },
  { type: 'img', k: 'air', icon: Plane, label: 'Air Freight', points: ['Competitive Rates with Trusted Airlines', 'Committed Transit Time', 'Door-to-Door Services'],  kicker: 'Air Freight', t1: 'Air Freight,', t2: 'Delivered Worldwide', text: 'Trusted airlines. Committed transit times.', to: '/services/air-freight', cta: 'Explore Air Freight' },
  { type: 'img', k: 'road', icon: Truck, label: 'Road Transport', points: ['Transport by Road & Rail', '24/7 Pickup with Own Fleet', 'Final Delivery of Cargo'],  kicker: 'Road Transport', t1: 'Road Transport', t2: 'With 24/7 Pickup', text: 'Our own fleet — from first pickup to last mile.', to: '/services/road-transport', cta: 'Explore Road Transport' },
  { type: 'img', k: 'portAerial', icon: FileCheck2, label: 'Custom Clearance', points: ['Custom Documentation', 'Easy Cargo Clearance', 'Shipment Examination'],  kicker: 'Custom Clearance', t1: 'Hassle-Free', t2: 'Custom Clearance', text: 'Compliance experts. Fewer delays.', to: '/services/customs-clearance', cta: 'Explore Custom Clearance' },
  { type: 'img', k: 'warehouse', icon: Warehouse, label: 'Warehousing', points: ['Advanced Technology Integration', 'Flexible Storage Options', 'Enhanced Security Measures'],  kicker: 'Warehousing', t1: 'Smart, Secure', t2: 'Warehousing', text: 'Strategic locations. Advanced inventory technology.', to: '/services/warehousing', cta: 'Explore Warehousing' },
];
const DUR = 6;

function Hero() {
  const [[i, dir], setState] = useState([0, 1]);
  const reduce = useReducedMotion();
  const go = (n, d) => setState(([cur]) => [((n % slides.length) + slides.length) % slides.length, d ?? (n >= cur ? 1 : -1)]);
  useEffect(() => { if (reduce) return undefined; const t = setTimeout(() => go(i + 1, 1), DUR * 1000); return () => clearTimeout(t); }, [i, reduce]);
  const s = slides[i];
  const nextS = slides[(i + 1) % slides.length];
  const word = (w, k, d0) => (
    <span key={k} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span className="inline-block" variants={{ hidden: { y: '110%', rotate: 3 }, show: { y: '0%', rotate: 0, transition: { duration: 1, ease, delay: d0 + k * 0.06 } } }}>{w}&nbsp;</motion.span>
    </span>
  );

  return (
    <section data-no-reveal className="relative isolate flex min-h-[110svh] items-center overflow-hidden pb-52 pt-40 lg:min-h-[118svh]">
      <h1 className="sr-only">{company.heroTitle} — Shipal, freight forwarding company in India</h1>

      {/* background: slides glide in sideways with a slow zoom */}
      <div className="absolute inset-0 -z-20 bg-indigo">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div key={i} custom={dir} className="absolute inset-0 overflow-hidden"
            variants={{
              enter: (d) => ({ x: d > 0 ? '100%' : '-100%', zIndex: 2 }),
              center: { x: '0%', zIndex: 2 },
              exit: (d) => ({ x: d > 0 ? '-30%' : '30%', zIndex: 1, filter: 'brightness(.6)' }),
            }}
            initial="enter" animate="center" exit="exit" transition={{ duration: 1.2, ease }}>
            <motion.div className="h-full w-full" initial={{ scale: 1.25 }} animate={{ scale: 1.02 }} transition={{ duration: DUR + 1.5, ease: 'linear' }}>
              {s.type === 'video' ? <Video k={s.k} priority className="h-full w-full" /> : <Img k={s.k} priority className="h-full w-full" />}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
      {/* lighter brand shade: photo stays bright, text stays readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(30_33_86/.72)_0%,rgb(60_65_130/.35)_42%,transparent_72%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-page to-transparent" />

      <div className="wrap relative grid items-center gap-10 xl:grid-cols-[1fr_380px] 2xl:grid-cols-[1fr_410px]">
        <div className="min-w-0">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial="hidden" animate="show" exit="out" className="max-w-4xl"
            variants={{ hidden: {}, show: {}, out: { opacity: 0, x: -30, transition: { duration: 0.4 } } }}>
            <motion.p variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } } }} className="inline-flex items-center gap-3 rounded-full bg-white/15 py-1.5 pl-1.5 pr-4 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur-md">
              <span className="grid size-7 place-items-center rounded-full bg-white font-display text-[13px] font-bold text-brand">{String(i + 1).padStart(2, '0')}</span>{s.kicker}
            </motion.p>
            <p className="mt-6 font-display text-[46px] font-bold leading-[0.98] text-white drop-shadow-[0_4px_24px_rgb(20_22_60/.35)] sm:text-[72px] lg:text-[clamp(64px,11vh,100px)]">
              <span className="block">{s.t1.split(' ').map((w, k) => word(w, k, 0.1))}</span>
              <span className="block text-[#BFE9FB]">{s.t2.split(' ').map((w, k) => word(w, k, 0.3))}</span>
            </p>
            <motion.p variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.55 } } }} className="mt-6 text-lg text-white/90 sm:text-xl">{s.text}</motion.p>
            <motion.div variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.7 } } }} className="mt-9 flex flex-wrap gap-3">
              <Link to="/quote" className="hero-btn group relative inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full bg-gradient-to-b from-white to-[#E8F4FC] pl-7 pr-2 font-semibold text-brand shadow-[0_18px_40px_-14px_rgb(255_255_255/.55),inset_0_-2px_0_rgb(60_65_130/.08)] ring-1 ring-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-14px_rgb(2_161_220/.6)]">
                <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-sky/25 to-transparent [animation:sweep_3.5s_ease-in-out_infinite]" />
                <span className="relative">Get a Quote</span>
                <span className="relative grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand to-sky text-white transition-transform duration-500 group-hover:rotate-[-45deg]"><ArrowRight className="size-4" /></span>
              </Link>
              <Link to={s.to} className="group inline-flex min-h-14 items-center gap-2 rounded-full bg-white/10 px-7 font-semibold text-white ring-1 ring-white/60 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:bg-white/20 hover:ring-white">{s.cta}<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></Link>
            </motion.div>
          </motion.div>
        </AnimatePresence>
        {/* slide controls (in flow, never overlaps navbar) */}
        <div className="mt-10 flex items-center gap-4">
          <button type="button" onClick={() => go(i - 1, -1)} aria-label="Previous slide" className="grid size-12 place-items-center rounded-full bg-white/15 text-white ring-1 ring-white/40 backdrop-blur-md transition hover:bg-white hover:text-brand"><ChevronLeft className="size-5" /></button>
          <div className="flex items-baseline gap-1.5 font-display font-bold text-white" aria-live="polite">
            <span className="relative inline-block h-[44px] w-[44px] overflow-hidden text-[40px] leading-[44px]">
              <AnimatePresence initial={false} custom={dir}>
                <motion.span key={i} custom={dir} className="absolute inset-0 text-center"
                  variants={{ a: (d) => ({ y: d > 0 ? '100%' : '-100%' }), b: { y: '0%' }, c: (d) => ({ y: d > 0 ? '-100%' : '100%' }) }}
                  initial="a" animate="b" exit="c" transition={{ duration: 0.6, ease }}>{String(i + 1).padStart(2, '0')}</motion.span>
              </AnimatePresence>
            </span>
            <span className="text-lg text-white/60">/ {String(slides.length).padStart(2, '0')}</span>
          </div>
          <button type="button" onClick={() => go(i + 1, 1)} aria-label="Next slide" className="relative grid size-14 place-items-center rounded-full bg-white text-brand shadow-lift transition hover:scale-105">
            <svg viewBox="0 0 56 56" className="absolute inset-0 size-full -rotate-90" aria-hidden>
              <circle cx="28" cy="28" r="26" fill="none" stroke="rgb(60 65 130 / .15)" strokeWidth="2.5" />
              <motion.circle key={i} cx="28" cy="28" r="26" fill="none" stroke="#3C4182" strokeWidth="2.5" strokeLinecap="round" pathLength="1"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : DUR, ease: 'linear' }} />
            </svg>
            <ChevronRight className="relative size-5" />
          </button>
        </div>
        </div>

        {/* right: floating glass service card (desktop) */}
        <HeroCard s={s} next={nextS} onNext={() => go(i + 1, 1)} i={i} reduce={reduce} />
      </div>

    </section>
  );
}


function HeroCard({ s, next, onNext, i, reduce }) {
  const Ico = s.icon;
  return (
    <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, ease, delay: 0.4 }} className="relative hidden xl:mr-14 xl:block 2xl:mr-6">
      <motion.div animate={reduce ? {} : { y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
        <Tilt>
          <div className="relative overflow-hidden rounded-[32px] bg-[rgb(30_33_86/.4)] px-6 pb-6 pt-12 text-white shadow-[0_40px_90px_-30px_rgb(10_12_40/.6)] ring-1 ring-white/30 backdrop-blur-xl">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-sky/30 blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div key={i} initial="h" animate="v" exit="x" variants={{ h: {}, v: { transition: { staggerChildren: 0.08 } }, x: { opacity: 0, transition: { duration: 0.25 } } }} className="relative">
                <motion.div variants={{ h: { opacity: 0, y: 12 }, v: { opacity: 1, y: 0 } }} className="flex items-center gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand shadow-lift"><Ico className="size-6" /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[.18em] text-white/70">What we deliver</p>
                    <p className="font-display text-[28px] font-bold leading-tight">{s.label}</p>
                  </div>
                </motion.div>
                <ul className="mt-5 space-y-2.5">
                  {s.points.map((t) => (
                    <motion.li key={t} variants={{ h: { opacity: 0, x: 16 }, v: { opacity: 1, x: 0, transition: { duration: 0.5, ease } } }} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-2.5 text-[15px] font-medium ring-1 ring-white/15">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sky text-white"><Check className="size-3.5" /></span>{t}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={onNext} className="group relative mt-5 flex w-full items-center gap-4 rounded-2xl bg-white p-2.5 pr-4 text-left text-ink transition hover:-translate-y-0.5">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-indigo">
                <AnimatePresence initial={false}><motion.span key={next.k} initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0"><Img k={next.k === 'hero' ? 'ocean' : next.k} className="h-full w-full" /></motion.span></AnimatePresence>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-[.16em] text-muted">Up next</span>
                <span className="block truncate font-display text-lg font-bold text-heading">{next.label}</span>
              </span>
              <span className="grid size-10 place-items-center rounded-full bg-brand text-white transition group-hover:translate-x-1"><ArrowRight className="size-4" /></span>
            </button>
          </div>
        </Tilt>
      </motion.div>
      <motion.div animate={reduce ? {} : { y: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -left-8 -top-5 flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-4 text-sm font-semibold text-heading shadow-lift">
        <span className="grid size-8 place-items-center rounded-full bg-mist text-heading"><MapPin className="size-4" /></span>
        Mumbai · Delhi-NCR · Chennai · Thailand
      </motion.div>
    </motion.div>
  );
}

/* ================= SECTION 2: quick quote + highlights ================= */
function QuoteStrip() {
  return (
    <section className="relative z-10 -mt-16 sm:-mt-20">
      <div className="wrap">
        <Reveal>
          <div className="grid gap-5 rounded-[36px] border border-white bg-white/90 p-4 shadow-[0_40px_90px_-40px_rgb(2_161_220/.6)] backdrop-blur-xl sm:p-6 lg:grid-cols-[1.25fr_1fr] lg:p-7">
            <QuickQuote />
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <Tilt max={7}><div className="h-full rounded-3xl bg-mist/70 p-4">
                <p className="text-xs font-semibold text-muted">Door-to-door journey</p>
                <div className="mt-2 flex items-center justify-between text-sm font-bold text-ink"><span>Mumbai</span><Ship className="size-4 text-heading" /><span>World</span></div>
                <div className="relative mt-3 h-1.5 overflow-hidden rounded-full bg-white"><motion.span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand to-[#7FD0F2]" animate={{ width: ['8%', '100%'] }} transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }} /></div>
              </div></Tilt>
              <Tilt max={7}><div className="flex h-full items-center gap-3 rounded-3xl bg-mist/70 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-heading shadow-soft"><Truck className="size-5" /></span>
                <span><span className="block text-sm font-bold text-ink">24/7 Pickup</span><span className="block text-xs text-muted">With our own fleet</span></span>
              </div></Tilt>
              <Tilt max={7}><div className="flex h-full items-center gap-3 rounded-3xl bg-mist/70 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-heading shadow-soft"><MapPin className="size-5" /></span>
                <span><span className="block text-sm font-bold text-ink">4 offices</span><span className="block text-xs text-muted">Mumbai · Delhi-NCR · Chennai · Bangkok</span></span>
              </div></Tilt>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-body">
          <a href="tel:+912244553345" className="inline-flex items-center gap-2 font-semibold text-ink hover:text-heading"><span className="grid size-8 place-items-center rounded-full bg-white text-heading shadow-soft"><Phone className="size-4" /></span>+022-44553345</a>
          <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-ink hover:text-heading"><span className="grid size-8 place-items-center rounded-full bg-white text-[#1DAA61] shadow-soft"><WhatsAppIcon className="size-4" /></span>WhatsApp {company.whatsappDisplay}</a>
          <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 font-semibold text-ink hover:text-heading"><span className="grid size-8 place-items-center rounded-full bg-white text-heading shadow-soft"><ArrowUpRight className="size-4" /></span>{company.email}</a>
        </Reveal>
      </div>
    </section>
  );
}

function Marquee() {
  const row = [...services.map((s) => s.name), reefer.name, 'Freight Forwarding'];
  return (
    <section aria-hidden className="overflow-hidden py-6 sm:py-8">
      {[0, 1].map((r) => (
        <div key={r} className={`flex w-max gap-8 whitespace-nowrap ${r ? 'animate-marquee-r mt-2' : 'animate-marquee'}`}>
          {[...row, ...row].map((w, i) => (
            <span key={i} className={`flex items-center gap-8 font-display text-[34px] font-extrabold tracking-tight sm:text-5xl lg:text-[60px] ${r ? 'outline-text' : 'text-ink'}`}>
              {w}<span className={`size-4 shrink-0 rotate-45 rounded-[3px] sm:size-4 ${r ? 'border-2 border-line' : 'bg-brand'}`} />
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}

/* ================= ABOUT ================= */
function About() {
  const hl = [[Globe2, about.highlights[0]], [Cpu, about.highlights[1]], [Leaf, about.highlights[2]]];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  return (
    <section id="about" className="sec pt-0">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <Reveal><span className="kicker">About Shipal</span></Reveal>
            <h2 className="mt-5 text-[34px] font-bold leading-[1.08] sm:text-[44px] lg:text-[52px]">
              <MaskText text="Empowering Businesses with *Precision *Logistics" inView />
            </h2>
          </div>
          <Reveal delay={0.15}>
            <div className="relative border-l-2 border-brand/25 pl-6 lg:mb-2">
              <span aria-hidden className="absolute -left-[2px] top-0 h-12 w-[2px] bg-brand" />
              <TextFill text={about.paragraphs[0]} className="text-[18px] font-medium leading-[1.7] text-ink sm:text-[20px]" />
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div ref={ref} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px]">
              <motion.div style={{ y }} className="absolute -inset-y-[12%] inset-x-0"><Img k="port" className="h-full w-full" sizes="(min-width:1024px) 640px, 100vw" /></motion.div>
            </div>
            <Reveal delay={0.3} className="absolute -bottom-8 -right-2 w-[78%] sm:right-6 sm:w-80">
              <div className="rounded-3xl border border-line bg-white p-6 shadow-lift">
                <p className="text-sm font-semibold text-heading">{about.heading}</p>
                <p className="mt-2 font-display text-lg font-bold leading-snug text-ink">Personalised service from the point of origin to your doorstep.</p>
              </div>
            </Reveal>
          </div>
          <div className="flex flex-col justify-center">
            <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={stagger(0.1)} className="grid gap-3">
              {hl.map(([I, t], k) => (
                <motion.li key={t} variants={fadeUp} className="group flex items-center gap-5 rounded-3xl border border-line p-5 transition duration-500 hover:border-brand/40 hover:bg-mist/50">
                  <span className="font-display text-sm font-bold text-muted">0{k + 1}</span>
                  <span className="grid size-12 place-items-center rounded-2xl bg-soft text-heading transition duration-500 group-hover:rotate-[-8deg] group-hover:bg-brand group-hover:text-white"><I className="size-5" /></span>
                  <span className="font-display text-xl font-bold text-ink">{t}</span>
                </motion.li>
              ))}
            </motion.ul>
            {about.paragraphs.slice(1).map((p, k) => <Reveal key={k} delay={0.1 * k}><p className="mt-6 leading-relaxed text-body">{p}</p></Reveal>)}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {about.promise.map((v, k) => (
                <Reveal key={v.title} delay={0.1 * k}><Tilt>
                  <div className="h-full rounded-3xl border border-white bg-gradient-to-br from-white to-mist p-6 shadow-soft">
                    {k ? <Award className="size-6 text-heading" /> : <Earth className="size-6 text-heading" />}
                    <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
                    <p className="mt-2 text-[16.5px] leading-relaxed text-body">{v.text}</p>
                  </div>
                </Tilt></Reveal>
              ))}
            </div>
            <Reveal className="mt-8"><TextLink to="/about">More about Shipal</TextLink></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================= SERVICES: sticky stacking cards ================= */
function StackCard({ s, i, total, progress }) {
  const target = 1 - (total - i) * 0.035;
  const scale = useTransform(progress, [i / total, 1], [1, target]);
  const link = s.slug ? `/services/${s.slug}` : '/quote';
  return (
    <div className="relative flex items-start pb-6 lg:sticky lg:top-28" style={{ zIndex: i + 1 }}>
      <motion.article style={{ scale, top: `${i * 14}px` }} className="relative w-full origin-top overflow-hidden rounded-[36px] border border-line bg-white shadow-[0_-20px_60px_-30px_rgb(11_13_18/.18)]">
        <div className="grid lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col p-7 sm:p-12">
            <div className="flex items-center justify-between">
              <span className="grid size-14 place-items-center rounded-2xl bg-mist text-heading"><Icon name={s.icon} className="size-7" /></span>
              <span className="font-display text-sm font-bold text-muted">{String(i + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
            </div>
            <h3 className="mt-8 text-[34px] font-extrabold leading-none sm:text-5xl">{s.name}</h3>
            <p className="mt-5 text-[18px] leading-relaxed text-body">{s.text}</p>
            {s.sections && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.sections.flatMap((sec) => sec.items.map((it) => it[0])).slice(0, 5).map((t) => <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-ink">{t}</li>)}
              </ul>
            )}
            <div className="mt-auto pt-10"><Button to={link} variant={s.slug ? 'outline' : 'primary'}>{s.slug ? `Explore ${s.name}` : 'Request a Reefer quote'}</Button></div>
          </div>
          <Link to={link} className="group relative block min-h-[280px] overflow-hidden lg:min-h-[520px]" tabIndex={-1} aria-hidden>
            {s.media ? <Video k={s.media.video} className="absolute inset-0 h-full w-full transition-transform duration-[1.2s] group-hover:scale-105" /> : <Img k="containers" className="absolute inset-0 h-full w-full" />}
          </Link>
        </div>
      </motion.article>
    </div>
  );
}
function Services() {
  const ref = useRef(null);
  const list = [...services, { ...reefer, slug: null }];
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <section className="sec relative overflow-clip bg-soft/60">
      <div className="wrap relative">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <SectionHead kicker="What We Do" title="Streamlining your supply *chain*" text="Streamlining your supply chain with our efficient cargo transportation services." />
            <Reveal className="mt-7"><Button to="/services" variant="outline">All services</Button></Reveal>
          </div>
          <ServiceOrbit className="hidden w-[340px] lg:block" />
        </div>
        <div ref={ref} className="relative mt-10">
          {list.map((s, i) => <StackCard key={s.name} s={s} i={i} total={list.length} progress={scrollYProgress} />)}
        </div>
      </div>
    </section>
  );
}

/* ================= WHY CHOOSE US: expanding panels ================= */
function Why() {
  const [act, setAct] = useState(0);
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead kicker="Why Shipal" title={`${whyChoose.heading}`} text={whyChoose.text} />
        <div className="mt-10 flex flex-col gap-4 lg:h-[560px] lg:flex-row">
          {whyChoose.items.map((it, i) => (
            <motion.button type="button" key={it.title} onMouseEnter={() => setAct(i)} onFocus={() => setAct(i)} onClick={() => setAct(i)} layout
              className={`group relative min-h-[380px] overflow-hidden rounded-[32px] text-left transition-[flex] duration-700 ease-[cubic-bezier(.16,1,.3,1)] lg:min-h-0 ${act === i ? 'lg:flex-[2.4]' : 'lg:flex-1'}`}>
              <Img k={it.media} className="!absolute inset-0" imgClass={`transition-transform duration-[1.4s] ${act === i ? 'scale-105' : 'scale-100'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                <span className="grid size-14 place-items-center rounded-2xl bg-white text-heading"><Icon name={it.icon} className="size-6" /></span>
                <h3 className="mt-5 text-3xl font-extrabold !text-white sm:text-4xl">{it.title}</h3>
                <motion.p initial={false} animate={{ opacity: act === i ? 1 : 0.0, height: act === i ? 'auto' : 0 }} transition={{ duration: 0.5, ease }} className="max-w-md overflow-hidden text-[17px] leading-relaxed text-white/90 max-lg:!h-auto max-lg:!opacity-100">
                  <span className="block pt-3">{it.text}</span>
                </motion.p>
              </div>
              <span className={`absolute right-6 top-6 grid size-11 place-items-center rounded-full bg-white/90 text-ink transition-transform duration-500 ${act === i ? 'rotate-45' : ''}`}><Plus className="size-5" /></span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= PILLARS ================= */
function Pillars() {
  return (
    <section className="sec pt-0">
      <div className="wrap">
        <div className="grid gap-5 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="h-full"><Tilt>
              <div className="group relative h-full overflow-hidden rounded-[32px] border border-line bg-white p-8 shadow-soft transition-shadow duration-500 hover:shadow-[0_40px_80px_-30px_rgb(2_161_220/.45)] sm:p-10">
                <span className="outline-text absolute -right-2 -top-6 font-display text-[140px] font-extrabold leading-none transition duration-700 group-hover:-translate-y-2">{i + 1}</span>
                <span className="relative grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-glow"><Icon name={p.icon} className="size-6" /></span>
                <h3 className="relative mt-8 text-3xl font-extrabold">{p.title}</h3>
                <p className="relative mt-3 leading-relaxed text-body">{p.text}</p>
              </div>
            </Tilt></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= GLOBAL ================= */
function Global() {
  return (
    <section className="sec relative overflow-hidden border-y border-line">
      <div className="pointer-events-none absolute inset-0 dotgrid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="wrap relative">
        <SectionHead center kicker="Global logistics" title="Connecting Businesses Across *Borders*" text="Moving a diverse range of goods to and from India — by sea, air and road — for exporters and importers with a global client base." />
        <Reveal className="mt-10"><WorldMap /></Reveal>
      </div>
    </section>
  );
}

/* ================= PROCESS ================= */
function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const steps = [
    [ClipboardList, 'Share your requirement', 'Tell us origin, destination and cargo via our enquiry form, assistant, phone or WhatsApp.'],
    [PackageCheck, 'Pickup at origin', 'Personalised service begins at the point of origin — with 24/7 pickup from our own fleet.'],
    [FileCheck2, 'Customs & documentation', 'Our customs experts handle documentation and compliance to minimise delays.'],
    [Ship, 'Sea, air or road', 'Your cargo moves on the mode that best fits the shipment.'],
    [MapPin, 'Delivered to your door', 'A seamless experience from start to finish, right up to your doorstep.'],
  ];
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead kicker="How it works" title="From origin to *destination*" />
        <div ref={ref} className="relative mt-10">
          <div className="absolute left-[27px] top-0 h-full w-px bg-line lg:left-0 lg:top-[27px] lg:h-px lg:w-full" />
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute left-[27px] top-0 h-full w-px origin-top bg-brand lg:hidden" />
          <motion.div style={{ scaleX: scrollYProgress }} className="absolute left-0 top-[27px] hidden h-px w-full origin-left bg-brand lg:block" />
          <motion.ol initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger(0.15)} className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {steps.map(([I, t, d], i) => (
              <motion.li key={t} variants={fadeUp} className="relative pl-20 lg:pl-0">
                <span className="absolute left-0 top-0 grid size-14 place-items-center rounded-full border border-line bg-white text-heading shadow-soft lg:relative"><I className="size-6" /></span>
                <p className="mt-0 font-display text-sm font-bold text-muted lg:mt-6">Step {i + 1}</p>
                <h3 className="mt-1 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-[16.5px] leading-relaxed text-body">{d}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        title="Shipal – Freight Forwarding Company in India | Ocean, Air, Road, Customs & Warehousing"
        description="Shipal Line India Pvt Ltd: ocean freight (LCL/FCL), air freight, road transport with 24/7 pickup, custom clearance, warehousing and reefer shipping for exporters and importers."
        path="/"
        jsonLd={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }}
      />
      <Hero />
      <QuoteStrip />
      <Marquee />
      <About />
      <Services />
      <Why />
      <Pillars />
      <Global />
      <Process />
      <section className="sec bg-soft/60">
        <div className="wrap">
          <SectionHead center kicker="Shipping guide" title="Which mode suits your *cargo?*" text="Compare Ocean Freight, Air Freight and Road Transport in under a minute." />
          <Reveal className="mt-12"><ShippingGuide /></Reveal>
        </div>
      </section>
      <section className="sec">
        <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start"><SectionHead kicker="FAQ" title="Questions, *answered*" text="Search in your own words. Answers come from Shipal's own information — anything else goes straight to our team." /></div>
          <Reveal><FaqSearch /></Reveal>
        </div>
      </section>

    </>
  );
}