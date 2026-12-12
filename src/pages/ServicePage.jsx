import { useRef } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Quote, Check, Phone, MessageCircle } from 'lucide-react';
import { services, faqs, company } from '../data/site';
import { Img, Video, Button, Reveal, MaskText, TextFill, SectionHead, Icon, Seo, Tilt, PageHero, CtaBand, breadcrumbLd, SITE, ease, fadeUp, stagger } from '../components/ui';
import { Accordion } from '../components/FaqSearch';
import { WhatsAppIcon } from '../components/Social';

const faqTags = { 'ocean-freight': ['lcl', 'incoterms', 'quote'], 'air-freight': ['import', 'quote', 'track'], 'road-transport': ['pickup', 'track', 'quote'], 'customs-clearance': ['customs', 'import', 'quote'], warehousing: ['warehouse', 'services', 'quote'] };

/* Big code cards (Incoterms / LCL-FCL style) */
function CodeCards({ items }) {
  return (
    <motion.ul initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger(0.1)} className={`grid gap-4 ${items.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
      {items.map(([t, d]) => {
        const [code, ...rest] = t.split(' – ');
        return (
          <motion.li key={t} variants={fadeUp}><Tilt><div className="group relative h-full overflow-hidden rounded-[28px] border border-line bg-white p-7 shadow-soft transition duration-500 hover:border-brand/40">
            <p className="font-display text-5xl font-extrabold tracking-tight text-heading sm:text-6xl">{code}</p>
            {rest.length > 0 && <p className="mt-3 font-display font-bold text-ink">{rest.join(' – ')}</p>}
            <p className="mt-2 leading-relaxed text-body">{d}</p>
            <span className="absolute bottom-0 left-0 h-1 w-0 bg-brand transition-all duration-700 group-hover:w-full" />
          </div></Tilt></motion.li>
        );
      })}
    </motion.ul>
  );
}

/* Editorial rows with hover slide */
function Rows({ items }) {
  return (
    <motion.ul initial="h" whileInView="v" viewport={{ once: true, amount: 0.15 }} variants={{ v: { transition: { staggerChildren: 0.1 } } }}
      className={`grid gap-5 ${items.length > 1 ? 'md:grid-cols-2' : ''}`}>
      {items.map(([t, d], i) => (
        <motion.li key={t} variants={{ h: { opacity: 0, y: 40, scale: 0.97 }, v: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease } } }}
          className="group relative rounded-[28px] bg-gradient-to-br from-line via-line to-line p-[2px] transition-all duration-500 hover:-translate-y-1.5 hover:from-brand hover:via-brand-deep hover:to-sky hover:shadow-[0_34px_70px_-30px_rgb(60_65_130/.6)]">
          <div className="relative flex h-full gap-5 overflow-hidden rounded-[26px] bg-white p-6 sm:p-8">
            <span aria-hidden className="absolute -bottom-16 -right-16 size-44 rounded-full bg-mist/70 transition-transform duration-700 group-hover:scale-150" />
            <span className="relative grid size-14 shrink-0 place-items-center">
              <motion.span aria-hidden className="absolute inset-0 rounded-full border-2 border-dashed border-sky/40" animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: 'linear' }} />
              <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-brand to-sky font-display text-[17px] font-bold text-white shadow-glow transition-transform duration-500 group-hover:scale-110">{String(i + 1).padStart(2, '0')}</span>
            </span>
            <div className="relative min-w-0">
              <h4 className="font-display text-[26px] font-bold leading-tight text-heading sm:text-[30px]">{t}</h4>
              <p className="mt-2.5 text-[17px] leading-relaxed text-body sm:text-[18px]">{d}</p>
              <span aria-hidden className="mt-5 block h-[3px] w-10 rounded-full bg-gradient-to-r from-brand to-sky transition-all duration-700 group-hover:w-24" />
            </div>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}

function Gallery({ a, b }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  const y2 = useTransform(scrollYProgress, [0, 1], ['-4%', '10%']);
  return (
    <div ref={ref} className="wrap grid gap-10 sm:grid-cols-[1.3fr_1fr] sm:gap-5">
      <motion.div style={{ y: y1 }}><Img k={a} className="aspect-[4/3] rounded-[32px]" sizes="(min-width:640px) 60vw, 100vw" /></motion.div>
      <motion.div style={{ y: y2 }} className="sm:mt-24"><Img k={b} className="aspect-[4/5] rounded-[32px]" sizes="(min-width:640px) 40vw, 100vw" /></motion.div>
    </div>
  );
}

export default function ServicePage() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  if (!s) return <Navigate to="/services" replace />;
  const crumbs = [{ label: 'Services', to: '/services' }, { label: s.name, to: `/services/${s.slug}` }];
  const others = services.filter((x) => x.slug !== slug);
  const list = faqs.filter((f) => faqTags[slug].some((t) => f.tags.includes(t))).slice(0, 4);
  const title = s.name.split(' ');
  const heroTitle = `${title.slice(0, -1).join(' ')} *${title.at(-1)}*`.trim();

  return (
    <>
      <Seo title={s.seoTitle} description={s.seoDesc} path={`/services/${s.slug}`}
        jsonLd={[
          { '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.text, provider: { '@id': `${SITE}/#org` }, areaServed: 'Worldwide', url: `${SITE}/services/${s.slug}` },
          breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs]),
        ]} />
      <PageHero image={s.media.image} title={heroTitle} text={s.intro} crumbs={crumbs}
        aside={<div className="flex flex-wrap gap-3"><Button to={`/quote?mode=${s.slug}`}>Request a quote</Button><Button href="#details" variant="outline" icon={false}>See details</Button></div>} />

      {/* Overview */}
      <section id="details" className="sec">
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <Reveal><span className="kicker">{s.name}</span></Reveal>
            <TextFill text={s.text} className="mt-6 font-display text-[28px] font-bold leading-[1.2] tracking-tight text-ink sm:text-[40px]" />
            {s.why && <Reveal><h2 className="mt-10 text-3xl font-extrabold">Why choose Shipal's custom clearance solutions?</h2><p className="lead mt-4">{s.why}</p></Reveal>}

            {/* key services at a glance */}
            <div className="mt-10">
              <Reveal><p className="text-sm font-semibold uppercase tracking-[.16em] text-heading">At a glance</p></Reveal>
              <motion.ul initial="h" whileInView="v" viewport={{ once: true, amount: 0.3 }} variants={{ v: { transition: { staggerChildren: 0.08 } } }} className="mt-4 grid gap-3 sm:grid-cols-2">
                {s.sections.flatMap((sec) => sec.items.map((it) => it[0])).slice(0, 6).map((t) => (
                  <motion.li key={t} variants={{ h: { opacity: 0, y: 16 }, v: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 pr-4 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-brand/40">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-sky text-white transition-transform duration-300 group-hover:scale-110"><Check className="size-4" /></span>
                    <span className="text-[15.5px] font-semibold leading-snug text-ink">{t}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* talk to the team */}
            <Reveal delay={0.1}>
              <div className="relative mt-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-brand via-brand-deep to-sky p-[2px]">
                <div className="flex flex-col gap-5 rounded-[26px] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-2xl font-bold text-heading">Need {s.name.toLowerCase()} support?</p>
                    <p className="mt-1 text-[15px] text-body">Talk to our team — Mon – Sat, 9:45 AM – 6:30 PM.</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a href="tel:+912244553345" className="inline-flex min-h-11 items-center gap-2 rounded-full btn-logo px-5 text-sm font-semibold text-white"><Phone className="size-4" />Call us</a>
                    <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm font-semibold text-heading transition hover:border-brand"><WhatsAppIcon className="size-4" />WhatsApp</a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative">
            <div className="flex items-center gap-4">
              <span className="grid size-16 place-items-center rounded-2xl bg-brand text-white shadow-glow"><Icon name={s.icon} className="size-8" /></span>
              <p className="font-display text-lg font-bold text-ink">{s.short}</p>
            </div>
            <Video k={s.media.video} className="mt-8 aspect-[4/3] rounded-[32px]" />
          </Reveal>
        </div>
      </section>

      {/* Content sections from shipal.in */}
      {s.sections.map((sec, i) => {
        const codes = sec.items.length <= 3 && sec.items.every(([t]) => t.includes(' – '));
        return (
          <section key={sec.title} className={`sec ${i % 2 === 0 ? 'bg-soft/60' : ''}`}>
            <div className="wrap">
              <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                <SectionHead kicker={`${String(i + 1).padStart(2, '0')} — ${s.name}`} title={sec.title} text={sec.text || undefined} />
              </div>
              {codes ? <CodeCards items={sec.items} /> : <Rows items={sec.items} />}
            </div>
          </section>
        );
      })}

      {s.closing && <section className="wrap pt-20"><Reveal><p className="lead max-w-3xl">{s.closing}</p></Reveal></section>}

      {s.slug === 'customs-clearance' && (
        <section className="sec">
          <div className="wrap">
            <Reveal><div className="relative overflow-hidden rounded-[40px] border border-line p-8 sm:p-16">
              <Quote className="size-12 text-heading" />
              <p className="kicker mt-6">Our Vision</p>
              <p className="mt-4 max-w-4xl font-display text-[28px] font-bold leading-[1.2] tracking-tight text-ink sm:text-5xl">To be an admired company and a continuously improving, integrated <span className="serif">single-window</span> transport and logistics provider in India.</p>
            </div></Reveal>
          </div>
        </section>
      )}


      <section className="sec">
        <div className="wrap grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHead kicker="FAQ" title={`${s.name} *questions*`} text="Can't find your answer? Our enquiry team will help." />
          <Reveal><Accordion items={list} /></Reveal>
        </div>
      </section>

      {/* Related: native horizontal scroller */}
      <section className="pb-8">
        <div className="wrap"><SectionHead kicker="More services" title="Complete your supply *chain*" /></div>
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]" style={{ scrollbarWidth: 'none' }}>
          {others.map((o) => (
            <Link key={o.slug} to={`/services/${o.slug}`} className="group w-[78vw] min-w-0 shrink-0 snap-start sm:w-[420px]"><Tilt max={7}><div className="relative overflow-hidden rounded-[32px]">
              <Video k={o.media.video} className="aspect-[4/5] transition-transform duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-x-3 bottom-3 rounded-3xl bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-display text-xl font-bold text-ink">{o.name}</p>
                  <span className="grid size-10 place-items-center rounded-full bg-soft transition duration-500 group-hover:rotate-45 group-hover:bg-brand group-hover:text-white"><ArrowUpRight className="size-4" /></span>
                </div>
                <p className="mt-1 text-sm text-muted">{o.short}</p>
              </div>
            </div></Tilt></Link>
          ))}
        </div>
      </section>

    </>
  );
}