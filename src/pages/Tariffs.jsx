import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Mail, Phone, FileText } from 'lucide-react';
import { tariffs, company } from '../data/site';
import { Seo, PageHero, Reveal, Button, CtaBand, breadcrumbLd, ease } from '../components/ui';

export default function Tariffs() {
  const crumbs = [{ label: 'Tariff', to: '/tariffs' }];
  const [open, setOpen] = useState(0);
  return (
    <>
      <Seo title="Local Tariffs & Surcharges – THC, Detention, Local Charges, Haulage | Shipal" description="Shipal India local tariffs and surcharges: terminal handling charges, detention charges, local charges, export haulage and import haulage. Current rates on request." path="/tariffs" jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs])} />
      <PageHero image="portSunset" title="Local Tariffs & *Surcharges*" text="Shipal India's local tariffs and surcharges. Current rates change with carriers, ports and dates — our team shares the latest tariff for your shipment on request." crumbs={crumbs} video="cranes" />
      <section className="sec">
        <div className="wrap grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <ul className="border-t border-line">
            {tariffs.sections.map((t, i) => (
              <Reveal key={t} delay={i * 0.05} y={20}>
                <li className="border-b border-line">
                  <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="group flex w-full items-center justify-between gap-6 py-7 text-left">
                    <span className="flex items-center gap-5">
                      <span className="font-display text-sm font-bold text-muted">0{i + 1}</span>
                      <span className={`font-display text-xl font-bold transition-colors sm:text-3xl ${open === i ? 'text-heading' : 'text-ink'}`}>{t}</span>
                    </span>
                    <span className={`grid size-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ${open === i ? 'rotate-45 border-brand bg-brand text-white' : 'border-line'}`}><Plus className="size-5" /></span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                        <div className="mb-7 ml-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-soft p-6">
                          <p className="max-w-md text-body">Rates for <strong className="text-ink">{t.replace('Shipal India ', '')}</strong> are shared by our team for your port, container type and dates.</p>
                          <a href={`mailto:${company.email}?subject=${encodeURIComponent('Tariff request: ' + t)}`} className="inline-flex min-h-11 items-center gap-2 rounded-full btn-logo px-5 text-sm font-semibold text-white shadow-glow"><Mail className="size-4" />Request current rates</a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <aside className="rounded-[32px] border border-line p-8 lg:sticky lg:top-32">
              <FileText className="size-8 text-heading" />
              <h2 className="mt-5 text-2xl font-extrabold">Need a tariff sheet?</h2>
              <p className="mt-3 leading-relaxed text-body">Email or call our Mumbai Corporate Office and we'll send the applicable local tariffs and surcharges for your shipment.</p>
              <div className="mt-6 grid gap-3 text-[16.5px]">
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 font-medium text-ink hover:text-heading"><Mail className="size-5 text-heading" />{company.email}</a>
                <a href="tel:+912244553345" className="flex items-center gap-3 font-medium text-ink hover:text-heading"><Phone className="size-5 text-heading" />+022-44553345</a>
                <a href="tel:+919833858509" className="flex items-center gap-3 font-medium text-ink hover:text-heading"><Phone className="size-5 text-heading" />+91 9833858509</a>
              </div>
              <div className="mt-8"><Button to="/quote">Get a Quote</Button></div>
            </aside>
          </Reveal>
        </div>
      </section>

    </>
  );
}