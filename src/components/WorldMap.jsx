import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Ship, Plane, Truck, MapPin, Info, ArrowRight } from 'lucide-react';
import dots from '../data/worldDots.json';
import { offices } from '../data/site';

const W = 1000, LAT_TOP = 78, LAT_BOT = -56;
const H = ((LAT_TOP - LAT_BOT) / 360) * W;
const proj = ([lon, lat]) => [((lon + 180) / 360) * W, ((LAT_TOP - lat) / 360) * W];

// Illustrative trade gateways — NOT Shipal's verified network
const hubs = { rotterdam: [4.4, 51.9], jebelali: [55.03, 25.0], singapore: [103.8, 1.29], newyork: [-74, 40.7], shanghai: [121.5, 31.2], durban: [31.0, -29.9], santos: [-46.3, -23.9], hamburg: [10, 53.5] };
const lanes = [
  { from: [72.88, 19.12], to: hubs.rotterdam, mode: 'ship' }, { from: [72.88, 19.12], to: hubs.jebelali, mode: 'ship' },
  { from: [77.32, 28.58], to: hubs.hamburg, mode: 'plane' }, { from: [80.27, 13.03], to: hubs.singapore, mode: 'ship' },
  { from: [72.88, 19.12], to: hubs.newyork, mode: 'plane' }, { from: [100.58, 13.75], to: hubs.shanghai, mode: 'ship' },
  { from: [72.88, 19.12], to: hubs.durban, mode: 'ship' }, { from: [80.27, 13.03], to: hubs.santos, mode: 'ship' },
  { from: [72.88, 19.12], to: [77.32, 28.58], mode: 'truck' }, { from: [72.88, 19.12], to: [80.27, 13.03], mode: 'truck' },
];
function arc(a, b) {
  const [x1, y1] = proj(a), [x2, y2] = proj(b);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${(my - d * 0.32).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
const color = { ship: '#02A1DC', plane: '#3C4182', truck: '#0B7FC0' };

export default function WorldMap() {
  const reduce = useReducedMotion();
  const [showLanes, setShowLanes] = useState(true);
  const [hover, setHover] = useState(null);
  const dotPath = useMemo(() => dots.map((d) => { const [x, y] = proj(d); return `M${x.toFixed(1)} ${y.toFixed(1)}h0`; }).join(''), []);
  const paths = useMemo(() => lanes.map((l) => ({ ...l, d: arc(l.from, l.to) })), []);

  return (
    <div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="World map with Shipal offices in Mumbai, Delhi-NCR, Chennai and Bangkok, and illustrative trade lanes">
          <path d={dotPath} stroke="#C9D2DE" strokeWidth="3.1" strokeLinecap="round" />
          {showLanes && paths.map((p, i) => (
            <g key={i}>
              <motion.path d={p.d} fill="none" stroke={color[p.mode]} strokeWidth="1.4" strokeOpacity=".8" strokeDasharray={p.mode === 'plane' ? '3 5' : undefined}
                initial={reduce ? false : { pathLength: 0, opacity: 0 }} whileInView={{ pathLength: 1, opacity: 1 }} viewport={{ once: true }}
                transition={{ duration: 2.2, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }} />
              {!reduce && <circle r="3.4" fill={color[p.mode]}><animateMotion dur={`${5 + (i % 4)}s`} repeatCount="indefinite" path={p.d} begin={`${2 + i * 0.4}s`} /></circle>}
            </g>
          ))}
          {offices.map((o) => {
            const [x, y] = proj(o.coords);
            return (
              <g key={o.id} tabIndex={0} onMouseEnter={() => setHover(o)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(o)} onBlur={() => setHover(null)} className="cursor-pointer outline-none">
                <circle cx={x} cy={y} r="6" fill="none" stroke="#02A1DC" strokeWidth="1.5" className="pulse-ring" />
                <circle cx={x} cy={y} r="4.5" fill="#02A1DC" stroke="#fff" strokeWidth="2" />
              </g>
            );
          })}
        </svg>
        {hover && (() => { const [x, y] = proj(hover.coords); return (
          <div className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+14px)] whitespace-nowrap rounded-2xl border border-line bg-white px-3.5 py-2 text-sm shadow-lift" style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}>
            <span className="block font-semibold text-ink">{hover.title}</span><span className="text-muted">{hover.city}, {hover.country}</span>
          </div>
        ); })()}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-body">
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-full bg-brand ring-2 ring-white shadow" />Shipal offices</span>
        <span className="inline-flex items-center gap-2"><Ship className="size-4 text-heading" />Sea</span>
        <span className="inline-flex items-center gap-2"><Plane className="size-4 text-indigo" />Air</span>
        <span className="inline-flex items-center gap-2"><Truck className="size-4 text-heading" />Road</span>
        <button onClick={() => setShowLanes((v) => !v)} aria-pressed={showLanes} className="ml-auto inline-flex min-h-10 items-center rounded-full btn-logo px-4 font-medium text-white transition">{showLanes ? 'Hide' : 'Show'} illustrative lanes</button>
      </div>
      <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-muted"><Info className="mt-0.5 size-4 shrink-0" />Pins mark Shipal's offices. Route lines are illustrative examples of global trade lanes, not a verified operating network.</p>
      <motion.ul initial="h" whileInView="v" viewport={{ once: true, amount: 0.2 }} variants={{ v: { transition: { staggerChildren: 0.1 } } }} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {offices.map((o, k) => {
          const on = hover?.id === o.id;
          const ph = o.phones[0];
          return (
            <motion.li key={o.id} variants={{ h: { opacity: 0, y: 30 }, v: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
              onMouseEnter={() => setHover(o)} onMouseLeave={() => setHover(null)}
              className={`group relative flex flex-col overflow-hidden rounded-[28px] border bg-white p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgb(60_65_130/.45)] ${on ? 'border-brand/40 shadow-[0_30px_60px_-25px_rgb(60_65_130/.45)]' : 'border-line shadow-soft'}`}>
              <span aria-hidden className={`absolute inset-x-0 top-0 h-1 origin-left bg-gradient-to-r from-brand to-sky transition-transform duration-700 ${on ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              <span aria-hidden className="outline-text pointer-events-none absolute -right-1 -top-4 font-display text-[96px] font-bold leading-none opacity-60 transition duration-700 group-hover:-translate-y-1">0{k + 1}</span>
              <div className="relative flex items-center gap-3">
                <span className={`relative grid size-12 place-items-center rounded-2xl transition duration-500 ${on ? 'bg-brand text-white' : 'bg-mist text-heading group-hover:bg-brand group-hover:text-white'}`}>
                  <MapPin className="size-5" />
                  <span className="absolute -right-1 -top-1 size-3 rounded-full bg-sky ring-2 ring-white"><span className="absolute inset-0 animate-ping rounded-full bg-sky/70" /></span>
                </span>
                <span className="rounded-full bg-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[.14em] text-heading">{o.primary ? 'Corporate Office' : o.group === 'Overseas Branches' ? 'Overseas Branch' : 'Branch'}</span>
              </div>
              <h3 className="relative mt-5 text-[30px] font-bold leading-none">{o.city}</h3>
              <p className="relative mt-1.5 flex items-center gap-2 text-sm font-medium text-muted"><span className="rounded-md bg-ink/5 px-1.5 py-0.5 text-[11px] font-bold text-ink">{o.country === 'India' ? 'IN' : 'TH'}</span>{o.country}{o.title.includes('Delhi') ? ' · Delhi-NCR' : ''}</p>
              <p className="relative mt-4 text-[14.5px] leading-relaxed text-body">{o.lines.join(' ')}</p>
              <div className="relative mt-auto flex items-center justify-between gap-3 pt-5">
                {ph ? <a href={`tel:${ph.tel}`} className="text-sm font-semibold text-heading hover:underline">{ph.display}</a> : <span className="text-sm text-muted">Visit us</span>}
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.map)}`} target="_blank" rel="noreferrer" aria-label={`Open ${o.city} office in Google Maps`} className="grid size-10 place-items-center rounded-full bg-brand text-white transition group-hover:rotate-[-45deg]"><ArrowRight className="size-4" /></a>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}