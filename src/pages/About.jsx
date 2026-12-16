import { useRef } from 'react';
import teamImg from '../assets/shipal-team.jpeg';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe2, Cpu, Leaf, Earth, Award, Quote, Building2, Check, Eye, MapPin, Phone, Users } from 'lucide-react';
import { about, company, offices, whyChoose } from '../data/site';
import { Img, Video, Reveal, MaskText, TextFill, SectionHead, Icon, Seo, Tilt, PageHero, CtaBand, breadcrumbLd, fadeUp, stagger } from '../components/ui';

export default function About() {
  const crumbs = [{ label: 'About Us', to: '/about' }];
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-12%', '0%']);
  const hl = [[Globe2, about.highlights[0]], [Cpu, about.highlights[1]], [Leaf, about.highlights[2]]];
  return (
    <>
      <Seo title="About Us – Shipal Line India Pvt Ltd | Technology-Driven Logistics, Mumbai" description="SHIPAL is a technology-driven logistics company headquartered in Mumbai, offering air freight, ocean freight, custom clearance, land transportation, warehousing and value-added services." path="/about" jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs])} />
      <PageHero image="port" title="About *Us*" text={about.intro} crumbs={crumbs} video="cranes" />

      {/* Pillars */}
      <section className="sec">
        <div className="wrap">
          <SectionHead kicker="What drives us" title="Expertise. Innovation. *Reliability.*" />
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger(0.12)} className="mt-10 grid gap-5 md:grid-cols-3">
            {about.pillars.map((p, i) => (
              <motion.div key={p.title} variants={fadeUp}><Tilt><div className="group relative h-full overflow-hidden rounded-[32px] border border-line bg-white p-8 shadow-soft transition-shadow duration-500 hover:shadow-[0_40px_80px_-30px_rgb(2_161_220/.45)] sm:p-10">
                <span className="outline-text absolute -right-2 -top-6 font-display text-[140px] font-extrabold leading-none">{i + 1}</span>
                <span className="relative grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-glow"><Icon name={p.icon} className="size-6" /></span>
                <h3 className="relative mt-8 text-3xl font-extrabold">{p.title}</h3>
                <p className="relative mt-3 leading-relaxed text-body">{p.text}</p>
              </div></Tilt></motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who we are */}
      <section className="sec">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <Reveal><span className="kicker">Who We Are</span></Reveal>
            <TextFill text={about.whoWeAre[0]} className="mt-6 font-display text-[28px] font-bold leading-[1.2] tracking-tight text-ink sm:text-[42px]" />
            {about.whoWeAre.slice(1).map((p, i) => <Reveal key={i} delay={i * 0.1}><p className="lead mt-6">{p}</p></Reveal>)}
            {about.paragraphs.map((p, i) => <Reveal key={`p${i}`}><p className="mt-5 leading-relaxed text-body">{p}</p></Reveal>)}
          </div>
          <div className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            <Video k="warehouseAerial" className="aspect-[4/3] rounded-[32px]" />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="sec">
        <div className="wrap">
          <SectionHead center kicker="What sets us apart" title="Built for *global* trade" />
          <motion.ul initial="h" whileInView="v" viewport={{ once: true, amount: 0.25 }} variants={{ v: { transition: { staggerChildren: 0.15 } } }} className="mt-10 grid gap-5 md:grid-cols-3">
            {hl.map(([I, t], k) => (
              <motion.li key={t} variants={{ h: { opacity: 0, y: 50 }, v: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } } }}>
                <Tilt max={8}>
                  <div className="group relative h-full overflow-hidden rounded-[30px] border border-line bg-white p-8 text-center shadow-soft transition-all duration-500 hover:-translate-y-2 hover:border-brand/30 hover:shadow-[0_40px_80px_-30px_rgb(60_65_130/.45)] sm:p-10">
                    <span aria-hidden className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent" />
                    <span aria-hidden className="outline-text absolute right-4 top-2 font-display text-[90px] font-bold leading-none">0{k + 1}</span>
                    <span className="relative mx-auto grid size-24 place-items-center">
                      <motion.span aria-hidden className="absolute inset-0 rounded-full border-2 border-dashed border-sky/50" animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: 'linear' }} />
                      <span aria-hidden className="absolute inset-2 rounded-full bg-sky/10 [animation:pulse-ring_3s_ease-out_infinite]" />
                      <span className="relative grid size-16 place-items-center rounded-full bg-gradient-to-br from-brand to-sky text-white shadow-glow transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110"><I className="size-7" /></span>
                    </span>
                    <h3 className="relative mt-7 text-[28px] font-bold leading-tight">{t}</h3>
                    <motion.span aria-hidden className="relative mx-auto mt-5 block h-[3px] rounded-full bg-gradient-to-r from-brand to-sky" initial={{ width: 0 }} whileInView={{ width: 64 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.5 + k * 0.15, ease: [0.16, 1, 0.3, 1] }} />
                  </div>
                </Tilt>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Our team */}
      <section className="sec">
        <div className="wrap">
          <SectionHead center kicker="Our Team" title="The people behind *Shipal*" text="A dedicated team that keeps your cargo moving — from the first enquiry to final delivery." />
          <motion.figure initial={{ opacity: 0, y: 60, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="hero-card-dark relative mx-auto mt-10 max-w-6xl rounded-[34px] p-[3px] shadow-[0_50px_100px_-50px_rgb(60_65_130/.6)]">
            <div className="group relative overflow-hidden rounded-[31px] bg-white">
              <motion.img src={teamImg}
                alt="The Shipal Line India team together at the office" loading="lazy" decoding="async"
                initial={{ scale: 1.12 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                className="aspect-[4/3] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.03] sm:aspect-[16/10]" />
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand/55 to-transparent" />
              <figcaption className="absolute bottom-4 left-4 hidden items-center sm:flex gap-3 rounded-2xl bg-white/95 py-2.5 pl-2.5 pr-5 shadow-lift backdrop-blur sm:bottom-7 sm:left-7">
                <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand to-sky text-white"><Users className="size-5" /></span>
                <span className="leading-tight"><span className="block text-[11px] font-semibold uppercase tracking-[.14em] text-muted">Shipal Line India</span><span className="block font-display text-lg font-bold text-heading">One team, one promise</span></span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </section>

      {/* Scrolling image strip */}
      <section ref={ref} className="overflow-hidden py-8 sm:py-12" aria-hidden>
        <motion.div style={{ x: x1 }} className="flex w-[130%] gap-5">{['ocean', 'portAerial', 'air', 'road'].map((k) => <Img key={k} k={k} className="aspect-[4/3] w-1/4 shrink-0 rounded-[28px]" sizes="33vw" />)}</motion.div>
        <motion.div style={{ x: x2 }} className="mt-5 flex w-[130%] gap-5">{['warehouse', 'containers', 'ships', 'customs'].map((k) => <Img key={k} k={k} className="aspect-[4/3] w-1/4 shrink-0 rounded-[28px]" sizes="33vw" />)}</motion.div>
      </section>

      {/* Values + promise */}
      <section className="sec">
        <div className="wrap">
          <SectionHead kicker="Our Values" title="What we *stand for*" />
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger(0.1)} className="mt-10 grid gap-5 md:grid-cols-2">
            {[...about.values, ...about.promise.map((p, i) => ({ ...p, icon: i ? 'Award' : 'Globe2' }))].map((v) => (
              <motion.div key={v.title} variants={fadeUp}><Tilt max={6}><div className="flex h-full gap-6 rounded-[28px] border border-line bg-white p-7 shadow-soft transition duration-500 hover:border-brand/40 sm:p-9">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-mist text-heading"><Icon name={v.icon} className="size-6" /></span>
                <div><h3 className="text-2xl font-extrabold">{v.title}</h3><p className="mt-2 leading-relaxed text-body">{v.text}</p></div>
              </div></Tilt></motion.div>
            ))}
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 50, scale: 0.98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="hero-card-dark mt-8 rounded-[38px] p-[3px] shadow-[0_40px_90px_-45px_rgb(60_65_130/.5)]">
            <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-white via-white to-white px-6 py-12 text-center sm:px-14 sm:py-16">
              <div aria-hidden className="pointer-events-none absolute inset-0 dotgrid opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
              <Quote aria-hidden className="absolute left-6 top-6 size-24 rotate-180 text-brand/10 sm:left-10 sm:top-8 sm:size-32" />
              <Quote aria-hidden className="absolute bottom-6 right-6 size-24 text-sky/15 sm:bottom-8 sm:right-10 sm:size-32" />
              <span className="relative mx-auto grid size-20 place-items-center">
                <motion.span aria-hidden className="absolute inset-0 rounded-full border-2 border-dashed border-sky/50" animate={{ rotate: -360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
                <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-brand to-sky text-white shadow-glow"><Eye className="size-6" /></span>
              </span>
              <p className="relative mt-6 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[.2em] text-heading"><span className="h-px w-8 bg-brand" />Our Vision<span className="h-px w-8 bg-brand" /></p>
              <h2 className="relative mx-auto mt-6 max-w-4xl text-[28px] font-bold leading-[1.2] sm:text-[42px] lg:text-[48px]">
                <MaskText text={about.vision} inView />
              </h2>
              <motion.span aria-hidden className="relative mx-auto mt-8 block h-[3px] rounded-full bg-gradient-to-r from-brand to-sky" initial={{ width: 0 }} whileInView={{ width: 120 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why choose */}
      <section className="sec">
        <div className="wrap">
          <SectionHead kicker="Why choose us" title={whyChoose.heading} text={whyChoose.text} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {whyChoose.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.1}>
                <div className="h-full overflow-hidden rounded-[28px] border border-line bg-white">
                  <Img k={it.media} className="aspect-[16/10]" sizes="33vw" />
                  <div className="p-7"><h3 className="text-2xl font-extrabold">{it.title}</h3><p className="mt-3 leading-relaxed text-body">{it.text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Company & offices */}
      <section className="sec">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead kicker="The company" title={company.upperName} />
            <Reveal><p className="lead mt-6">{company.description}</p><p className="mt-4 text-sm text-muted">CIN: {company.cin}</p></Reveal>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {offices.map((o, i) => (
              <Reveal key={o.id} delay={i * 0.08} className="h-full">
                <li className="group h-full rounded-[28px] bg-gradient-to-br from-brand via-brand-deep to-sky p-[2px] shadow-[0_24px_50px_-28px_rgb(60_65_130/.55)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_34px_70px_-28px_rgb(60_65_130/.7)]">
                  <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] bg-white p-6">
                    <span aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-mist transition-transform duration-700 group-hover:scale-150" />
                    <span aria-hidden className="outline-text absolute right-4 top-1 font-display text-[64px] font-bold leading-none">0{i + 1}</span>
                    <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky text-white shadow-glow transition-transform duration-500 group-hover:rotate-[-8deg]"><Building2 className="size-5" /></span>
                    <p className="relative mt-5 text-[11px] font-semibold uppercase tracking-[.16em] text-sky">{o.primary ? 'Corporate Office' : o.group === 'Overseas Branches' ? 'Overseas Branch' : 'Branch'}</p>
                    <h3 className="relative mt-1 text-[22px] font-bold leading-tight">{o.title.replace('Corporate Office – ', '').replace('Overseas Branch – ', '')}</h3>
                    <p className="relative mt-3 flex gap-2 text-[14.5px] leading-relaxed text-body"><MapPin className="mt-1 size-4 shrink-0 text-heading" />{o.lines.join(' ')}</p>
                    {o.phones.length > 0 && (
                      <div className="relative mt-auto space-y-1.5 border-t border-line pt-4">
                        {o.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2 text-[14.5px] font-semibold text-ink transition hover:text-heading"><Phone className="size-3.5 text-sky" />{p.display}</a>)}
                      </div>
                    )}
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

    </>
  );
}