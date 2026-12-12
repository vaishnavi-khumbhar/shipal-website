import { Mail, Phone, Clock, ShieldCheck, ClipboardCheck, MessageSquareText, MessageCircle } from 'lucide-react';
import { company } from '../data/site';
import { Seo, PageHero, Reveal, Video, breadcrumbLd } from '../components/ui';
import QuoteForm from '../components/QuoteForm';
import { openChat } from '../components/ChatWidget';
import { WhatsAppIcon } from '../components/Social';

export default function Quote() {
  const crumbs = [{ label: 'Get a Quote', to: '/quote' }];
  return (
    <>
      <Seo title="Shipment Enquiry Form – Get a Freight Quote | Shipal" description="Request a freight quotation from Shipal: shipment mode, port of loading and discharge, container type, commodity, cargo weight and type." path="/quote" jsonLd={breadcrumbLd([{ label: 'Home', to: '/' }, ...crumbs])} />
      <PageHero image="ships" title="Shipment Enquiry *Form*" text="Tell us about your shipment in four short steps. Our team reviews every enquiry and replies with a tailored quotation." crumbs={crumbs} />
      <section className="pb-24 pt-14">
        <div className="wrap grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <Reveal><QuoteForm /></Reveal>
          <Reveal delay={0.15}>
            <aside className="space-y-5 lg:sticky lg:top-28">
              <Video k="loading" className="aspect-[16/10] rounded-[28px]" />
              <div className="card p-7">
                <h2 className="text-xl font-extrabold">What happens next?</h2>
                <ol className="mt-5 space-y-5">
                  {[[ClipboardCheck, 'We review your details', 'Our team checks the route, container and cargo.'], [MessageSquareText, 'We may ask questions', 'If anything is missing, we contact you to clarify.'], [ShieldCheck, 'You receive a quotation', 'Rates depend on route, cargo and carrier availability.']].map(([I, t, d]) => (
                    <li key={t} className="flex gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mist text-heading"><I className="size-5" /></span><div><p className="font-semibold text-ink">{t}</p><p className="text-sm text-muted">{d}</p></div></li>
                  ))}
                </ol>
              </div>
              <div className="card p-7">
                <h2 className="text-xl font-extrabold">Prefer to talk?</h2>
                <ul className="mt-5 space-y-3.5 text-[16.5px] text-ink">
                  <li><a href="tel:+912244553345" className="flex items-center gap-3 hover:text-heading"><Phone className="size-5 text-heading" />+022-44553345</a></li>
                  <li><a href="tel:+919833858509" className="flex items-center gap-3 hover:text-heading"><Phone className="size-5 text-heading" />+91 9833858509</a></li>
                  <li><a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all hover:text-heading"><Mail className="size-5 shrink-0 text-heading" />{company.email}</a></li>
                  <li><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-heading"><WhatsAppIcon className="size-5 text-heading" />WhatsApp</a></li>
                  <li className="flex items-center gap-3 text-body"><Clock className="size-5 text-heading" />Mon – Sat, 9:45 AM – 6:30 PM</li>
                </ul>
                <button onClick={() => openChat('I need help preparing a freight quote.')} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full btn-logo px-5 text-sm font-semibold text-white"><MessageSquareText className="size-4" />Ask the assistant</button>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}