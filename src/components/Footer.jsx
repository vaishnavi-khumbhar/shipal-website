import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, Clock, MapPin, ArrowUpRight, MessageCircle } from 'lucide-react';
import { company, services, offices, social, credit } from '../data/site';
import { socialPath, WhatsAppIcon } from './Social';
import { Logo, Tilt, Magnetic, MaskText, Reveal, Video, ease } from './ui';

const quick = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Tariff', '/tariffs'], ['Cargo Tracking', '/tracking'], ['Careers', '/careers'], ['Contact Us', '/contact'], ['Get a Quote', '/quote']];
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };

function FLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-1.5 text-[16.5px] text-body transition hover:text-heading">
      <span className="h-px w-0 bg-brand transition-all duration-500 group-hover:w-3" />
      {children}
    </Link>
  );
}


function ColHead({ children }) {
  return (
    <div className="flex flex-col items-center lg:items-start">
      <h3 className="font-sans text-[14px] font-bold uppercase tracking-[.16em] text-heading">{children}</h3>
      <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease, delay: 0.3 }} className="mt-2.5 block h-[3px] w-12 origin-left rounded-full bg-gradient-to-r from-brand to-sky" />
    </div>
  );
}

/* Animated route lines that run across the footer background */
function Routes() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1440 900">
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M-50 ${260 + i * 140} C 300 ${120 + i * 120}, 700 ${420 + i * 90}, 1500 ${180 + i * 150}`} fill="none" stroke="#02A1DC" strokeOpacity={0.18 - i * 0.04} strokeWidth="1.5" className="animate-flow" style={{ animationDuration: `${16 + i * 5}s` }} />
      ))}
      <circle r="4" fill="#02A1DC"><animateMotion dur="11s" repeatCount="indefinite" path="M-50 260 C 300 120, 700 420, 1500 180" /></circle>
    </svg>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const wordY = useTransform(scrollYProgress, [0.45, 1], ['45%', '0%']);

  return (
    <footer ref={ref} className="footer-bg relative overflow-hidden">
      <svg aria-hidden className="absolute inset-x-0 top-0 h-16 w-full text-page" viewBox="0 0 1440 64" preserveAspectRatio="none"><path d="M0 0h1440v20c-240 40-480 44-720 22S240 0 0 34z" fill="currentColor" /></svg>
      <div aria-hidden className="animate-drift pointer-events-none absolute -left-40 top-1/3 size-[520px] rounded-full bg-brand/20 blur-[120px]" />
      <div aria-hidden className="animate-drift pointer-events-none absolute -right-40 bottom-10 size-[480px] rounded-full bg-[#7FD0F2]/35 blur-[120px] [animation-delay:-8s]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 dotgrid opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black)]" />
      <Routes />

      {/* Blue CTA card */}
      <div className="wrap relative pt-14 sm:pt-20">
        <motion.div initial={{ opacity: 0, y: 60, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease }}
          className="relative isolate overflow-hidden rounded-[40px] bg-gradient-to-br from-brand via-brand-deep to-indigo p-8 text-white shadow-[0_40px_80px_-30px_rgb(2_161_220/.6)] sm:p-14">
          <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-white/10 blur-2xl animate-drift" />
          <div aria-hidden className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgb(255_255_255/.35)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="text-center lg:text-left">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-sm font-semibold">{company.invite}</p>
              <h2 className="mt-6 text-[40px] font-extrabold leading-[1.02] !text-white sm:text-6xl lg:text-7xl"><MaskText text="Let's move your cargo." inView /></h2>
              <p className="mx-auto mt-5 max-w-md text-lg text-white/85 lg:mx-0">Ocean, air, road, customs and warehousing — one partner from origin to destination.</p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <Magnetic strength={0.3}>
                  <Link to="/quote" className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-white pl-7 pr-2 font-semibold text-ink shadow-lift">
                    Get a Quote<span className="grid size-10 place-items-center rounded-full bg-brand text-white transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="size-5" /></span>
                  </Link>
                </Magnetic>
                <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center gap-2 rounded-full border border-white/40 px-6 font-semibold transition hover:bg-white/10"><WhatsAppIcon className="size-5" />WhatsApp us</a>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <Video k="hero" className="aspect-[4/3] rounded-[28px] ring-4 ring-white/20" />
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-5 py-3 text-ink shadow-lift">
                <p className="text-xs text-muted">Call our Mumbai office</p>
                <a href="tel:+912244553345" className="font-display text-lg font-bold">+022-44553345</a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Links & offices */}
      <div className="wrap relative">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 rounded-[36px] border border-white bg-white/80 p-7 text-center lg:text-left shadow-[0_30px_70px_-35px_rgb(2_161_220/.55)] backdrop-blur-xl sm:p-12 lg:grid-cols-[1.3fr_.8fr_.9fr_1.6fr]">
          <motion.div variants={item} className="col-span-2 lg:col-span-1">
            <Logo className="mx-auto h-10 lg:mx-0" />
            <p className="mx-auto mt-6 max-w-sm text-[16.5px] leading-relaxed text-body lg:mx-0">{company.description}</p>
            <p className="mt-4 text-sm text-muted">{company.upperName}<br />CIN: {company.cin}</p>
            <div className="mt-6 grid justify-items-center gap-2.5 text-sm lg:justify-items-start">
              <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 font-medium text-ink hover:text-heading"><span className="grid size-8 place-items-center rounded-full bg-mist text-heading"><Mail className="size-4" /></span>{company.email}</a>
              <span className="flex items-center gap-2.5 text-body"><span className="grid size-8 place-items-center rounded-full bg-mist text-heading"><Clock className="size-4" /></span>Mon – Sat: 9:45 AM – 6:30 PM · Sun: Closed</span>
            </div>
            {social.some((x) => x.url) && (
              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-[.16em] text-muted">Follow us</p>
                <ul className="mt-3 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                  {social.filter((x) => x.url).map((x, k) => (
                    <motion.li key={x.id} initial={{ opacity: 0, y: 14, scale: 0.8 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: 0.2 + k * 0.08 }}>
                      <a href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.label}
                        className="group relative grid size-11 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-brand to-sky text-white shadow-glow ring-2 ring-white transition duration-300 hover:-translate-y-1 hover:text-brand">
                        <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-300 group-hover:translate-y-0" />
                        <svg viewBox="0 0 24 24" className="relative size-[18px]" fill="currentColor" aria-hidden><path d={socialPath[x.id]} /></svg>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
          <motion.div variants={item}>
            <ColHead>Quick links</ColHead>
            <ul className="mt-5 space-y-3">{quick.map(([l, to]) => <li key={to}><FLink to={to}>{l}</FLink></li>)}</ul>
          </motion.div>
          <motion.div variants={item}>
            <ColHead>Services</ColHead>
            <ul className="mt-5 space-y-3">
              {services.map((s) => <li key={s.slug}><FLink to={`/services/${s.slug}`}>{s.name}</FLink></li>)}
              <li><FLink to="/services">Reefer</FLink></li>
            </ul>
          </motion.div>
          <motion.div variants={item} className="col-span-2 lg:col-span-1">
            <ColHead>Our offices</ColHead>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {offices.map((o) => (
                <li key={o.id}><Tilt max={8}><div className="group h-full rounded-2xl border border-line bg-white p-4 text-sm leading-relaxed transition duration-500 hover:border-brand/40 hover:shadow-soft">
                  <p className="flex items-center justify-center gap-1.5 font-semibold text-ink lg:justify-start"><MapPin className="size-3.5 text-heading" />{o.title}</p>
                  <p className="mt-1 text-muted">{o.lines.join(' ')}</p>
                  {o.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="mx-1.5 inline-flex items-center gap-1 whitespace-nowrap lg:ml-0 lg:mr-3 font-medium text-ink hover:text-heading"><Phone className="size-3 text-heading" />{p.display}</a>)}
                </div></Tilt></li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* Giant wordmark */}
      <div className="relative mt-6 select-none overflow-hidden" aria-hidden>
        <motion.p style={{ y: wordY }} className="flex justify-center whitespace-nowrap font-display text-[26vw] font-extrabold leading-[0.82] tracking-[-0.07em]">
          {'shipal'.split('').map((ch, i) => (
            <motion.span key={i} className="inline-block"
              initial={{ y: '60%', opacity: 0, rotate: 8 }} whileInView={{ y: '0%', opacity: 1, rotate: 0 }} viewport={{ once: true, amount: 0.3 }}
              transition={{ type: 'spring', stiffness: 120, damping: 14, delay: i * 0.09 }}>
              <span className="footer-letter" style={{ animationDelay: `${i * 0.25}s, ${i * 0.35}s` }}>{ch}</span>
            </motion.span>
          ))}
        </motion.p>
      </div>

      <div className="relative border-t border-white/70 bg-white/60 backdrop-blur">
        <div className="wrap flex flex-col items-center gap-3 pb-24 pt-5 text-center text-sm text-muted md:flex-row md:justify-between md:pb-5 md:pr-24 md:text-left">
          <p>© 2026 {company.legalName}. All rights reserved.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-1.5">
            Designed &amp; Developed By
            <a href={credit.url} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-1 font-semibold text-heading">
              <span className="relative">
                {credit.label}
                <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-right scale-x-0 bg-gradient-to-r from-brand to-sky transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}