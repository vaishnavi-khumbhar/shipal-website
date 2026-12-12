import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Snowflake } from 'lucide-react';
import { services, reefer } from '../data/site';
import { Video, Reveal, SectionHead, Icon, Seo, Tilt, PageHero, CtaBand, Button, breadcrumbLd, SITE, ease } from '../components/ui';
import ShippingGuide from '../components/ShippingGuide';

export default function Services() {
  const crumbs = [{ label: 'Services', to: '/services' }];
  const [act, setAct] = useState(0);
  return (
    <>
      <Seo title="Logistic & Services – Ocean, Air, Road, Custom Clearance, Warehousing, Reefer | Shipal"
        description="Shipal logistic services: Reefer, Ocean Freight, Air Freight, Road Transport, Custom Clearance and Warehousing for importers and exporters in India."
        path="/services"
        jsonLd={[breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/services/${s.slug}`, name: s.name })) }]} />
      <PageHero image="containers" title="Logistic & *Services*" text="Streamlining your supply chain with our efficient cargo transportation services." crumbs={crumbs} />

      {/* Interactive list + live video preview */}
      <section className="sec !pt-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <ul className="border-t border-line">
            {services.map((s, i) => (
              <li key={s.slug} onMouseEnter={() => setAct(i)} onFocus={() => setAct(i)}>
                <Link to={`/services/${s.slug}`} className="group block border-b border-line py-7">
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                      <span className="font-display text-sm font-bold text-muted">0{i + 1}</span>
                      <h2 className={`text-[30px] font-extrabold leading-none transition-all duration-500 sm:text-5xl ${act === i ? 'translate-x-2' : 'text-heading/40'}`}>{s.name}</h2>
                    </div>
                    <span className={`grid size-12 shrink-0 place-items-center rounded-full border transition-all duration-500 ${act === i ? 'rotate-45 border-brand bg-brand text-white' : 'border-line text-ink'}`}><ArrowUpRight className="size-5" /></span>
                  </div>
                  <motion.p initial={false} animate={{ height: act === i ? 'auto' : 0, opacity: act === i ? 1 : 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden pl-10 text-[17px] leading-relaxed text-body max-lg:!h-auto max-lg:!opacity-100">
                    <span className="block pt-4">{s.text}</span>
                  </motion.p>
                  <Video k={s.media.video} className="mt-5 aspect-video rounded-3xl lg:hidden" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative hidden lg:block">
            <div className="sticky top-32 aspect-[4/5] overflow-hidden rounded-[36px]">
              <AnimatePresence mode="wait">
                <motion.div key={act} initial={{ opacity: 0, scale: 1.08, clipPath: 'inset(10% 10% 10% 10% round 36px)' }} animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 36px)' }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease }} className="absolute inset-0">
                  <Video k={services[act].media.video} className="h-full w-full" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute left-5 top-5 flex items-center gap-3 rounded-full bg-white/90 py-2 pl-2 pr-4 backdrop-blur">
                <span className="grid size-9 place-items-center rounded-full bg-brand text-white"><Icon name={services[act].icon} className="size-4" /></span>
                <span className="text-sm font-semibold text-ink">{services[act].short}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reefer (listed on shipal.in/services) */}
        <div className="wrap mt-10">
          <Reveal>
            <Tilt max={4} scale={1.01}><div id="reefer" className="grid items-center gap-8 rounded-[36px] border border-white bg-gradient-to-br from-white to-mist p-8 shadow-soft sm:p-12 lg:grid-cols-[auto_1fr_auto]">
              <span className="grid size-20 place-items-center rounded-3xl bg-white text-heading shadow-soft"><Snowflake className="size-10" /></span>
              <div>
                <h2 className="text-4xl font-extrabold">{reefer.name}</h2>
                <p className="lead mt-3 max-w-2xl">{reefer.text}</p>
              </div>
              <Button to="/quote?mode=reefer">Reefer enquiry</Button>
            </div></Tilt>
          </Reveal>
        </div>
      </section>

      <section className="sec bg-soft/60">
        <div className="wrap">
          <SectionHead center kicker="Not sure where to start?" title="Find the right shipping *mode*" text="Answer four quick questions for guidance on Ocean Freight, Air Freight or Road Transport." />
          <Reveal className="mt-12"><ShippingGuide /></Reveal>
        </div>
      </section>

    </>
  );
}