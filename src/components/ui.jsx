import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform, useMotionValue, useSpring, useInView } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Ship, Plane, Truck, FileCheck2, Warehouse, ChevronRight, Snowflake, Award, Cpu, ShieldCheck,
  BadgeIndianRupee, TrendingUp, Gauge, Globe2, Leaf, Handshake, Mountain,
} from 'lucide-react';
import { images, videos } from '../data/media';
import { company, offices } from '../data/site';
import worldDots from '../data/worldDots.json';

export const icons = { Ship, Plane, Truck, FileCheck2, Warehouse, Snowflake, Award, Cpu, ShieldCheck, BadgeIndianRupee, TrendingUp, Gauge, Globe2, Leaf, Handshake, Mountain };
export const Icon = ({ name, ...p }) => { const C = icons[name] || Ship; return <C {...p} />; };

const BASE = import.meta.env.BASE_URL;
export const asset = (p) => `${BASE}${p.replace(/^\//, '')}`;
export const SITE = import.meta.env.VITE_SITE_URL || company.url;
export const ease = [0.16, 1, 0.3, 1];
export const stagger = (s = 0.08, d = 0) => ({ hidden: {}, show: { transition: { staggerChildren: s, delayChildren: d } } });
export const fadeUp = { hidden: { opacity: 0, y: 34 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } };

/* ---------- Reveal on scroll ---------- */
export function Reveal({ children, delay = 0, y = 34, className = '', amount = 0.2 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount }} transition={{ duration: 1, ease, delay }}>
      {children}
    </motion.div>
  );
}

/* ---------- Masked word-by-word headline. Wrap a word in *stars* for the serif accent ---------- */
export function MaskText({ text, className = '', delay = 0, inView = false }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const show = !inView || seen;
  const words = text.split(' ');
  return (
    <span ref={ref} className={className} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const serif = w.startsWith('*');
        const clean = w.replace(/\*/g, '');
        return (
          <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span className={`inline-block ${serif ? 'serif pr-[0.06em]' : ''}`} initial={reduce ? false : { y: '105%' }} animate={show ? { y: '0%' } : { y: '105%' }} transition={{ duration: 1.1, ease, delay: delay + i * 0.06 }}>
              {clean}{i < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/* ---------- Scroll-linked text fill (grey → ink) ---------- */
export function TextFill({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
    </p>
  );
}
function Word({ children, p, range }) {
  const o = useTransform(p, range, [0.15, 1]);
  return <motion.span style={{ opacity: o }}>{children} </motion.span>;
}

/* ---------- Magnetic wrapper (desktop pointers only) ---------- */
export function Magnetic({ children, strength = 0.25, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 });
  const move = (e) => {
    if (!window.matchMedia('(pointer:fine)').matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  return <motion.span ref={ref} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ x: sx, y: sy }} className={`inline-flex ${className}`}>{children}</motion.span>;
}

/* ---------- Buttons: text rolls up on hover, arrow turns ---------- */
const btnBase = 'group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-[16.5px] font-semibold transition-colors duration-300 active:scale-[.97]';
const variants = {
  primary: 'btn-logo text-white',
  outline: 'btn-logo text-white ring-2 ring-white/60',
  white: 'btn-logo text-white ring-2 ring-white/70',
  soft: 'bg-soft text-ink hover:bg-mist',
};
export function Button({ to, href, children, variant = 'primary', className = '', icon = true, magnetic = true, ...rest }) {
  const inner = (
    <>
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">{children}</span>
        <span aria-hidden className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0">{children}</span>
      </span>
      {icon && <span className={`relative grid size-7 place-items-center rounded-full transition-transform duration-500 group-hover:-rotate-45 ${variant === 'primary' ? 'bg-white/20' : 'bg-brand text-white'}`}><ArrowRight className="size-3.5" /></span>}
    </>
  );
  const cls = `${btnBase} ${icon ? 'pr-2.5' : ''} ${variants[variant]} ${className}`;
  const el = to ? <Link to={to} className={cls} {...rest}>{inner}</Link> : href ? <a href={href} className={cls} {...rest}>{inner}</a> : <button className={cls} {...rest}>{inner}</button>;
  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

export function TextLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-2 font-semibold text-ink ${className}`}>
      <span className="relative">{children}<span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-brand transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" /></span>
      <span className="grid size-8 place-items-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-white"><ArrowUpRight className="size-4" /></span>
    </Link>
  );
}

/* ---------- Section heading ---------- */
export function SectionHead({ kicker, title, text, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-4xl ${className}`}>
      {kicker && <Reveal><span className="kicker">{kicker}</span></Reveal>}
      <h2 className="h2 mt-5"><MaskText text={title} inView /></h2>
      {text && <Reveal delay={0.15}><p className={`lead mt-6 max-w-2xl ${center ? 'mx-auto' : ''}`}>{text}</p></Reveal>}
    </div>
  );
}

/* ---------- Image: local WebP → Pexels CDN → light branded fallback ---------- */
export function Img({ k, className = '', imgClass = '', priority = false, sizes = '100vw', alt }) {
  const meta = images[k];
  const [stage, setStage] = useState(0);
  const local = asset(`images/${k}.webp`);
  const sets = [`${asset(`images/${k}-960.webp`)} 960w, ${local} 1920w`, `${meta?.src}&w=960 960w, ${meta?.src}&w=1920 1920w`];
  return (
    <div className={`relative overflow-hidden media-fallback ${className}`}>
      {stage < 2 && meta && (
        <img key={stage} src={stage === 0 ? local : `${meta.src}&w=1920`} srcSet={sets[stage]} sizes={sizes} alt={alt ?? meta.alt}
          loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async"
          onError={() => setStage((s) => s + 1)} className={`absolute inset-0 h-full w-full object-cover ${imgClass}`} />
      )}
      {stage === 2 && <MediaFallback label={alt ?? meta?.alt} />}
    </div>
  );
}
function MediaFallback({ label }) {
  return (
    <div role="img" aria-label={label} className="absolute inset-0">
      <div className="absolute inset-0 dotgrid opacity-60" />
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 400 300" aria-hidden>
        <path d="M-20 230 C 90 150, 190 290, 420 140" stroke="#02A1DC" strokeOpacity=".45" strokeWidth="1.2" fill="none" className="animate-flow" />
        <path d="M-20 190 C 120 100, 230 240, 420 80" stroke="#3C4182" strokeOpacity=".25" strokeWidth="1" fill="none" className="animate-flow" />
      </svg>
    </div>
  );
}

/* ---------- Video: local MP4 → Pexels → poster image. Plays only while visible ---------- */
export function Video({ k, className = '', videoClass = '', priority = false }) {
  const meta = videos[k];
  const ref = useRef(null);
  const lastSrc = useRef(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current; if (!v) return undefined;
    const s = lastSrc.current; const onErr = () => setFailed(true);
    const onPlay = () => setReady(true);
    s?.addEventListener('error', onErr);
    v.addEventListener('playing', onPlay);
    if (priority && !reduce) v.play().catch(() => {});
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !reduce) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.05 });
    io.observe(v);
    return () => { io.disconnect(); s?.removeEventListener('error', onErr); v.removeEventListener('playing', onPlay); };
  }, [failed, reduce, priority]);
  if (!meta || failed) return <Img k={meta?.poster || 'hero'} priority={priority} className={className} imgClass={videoClass} />;
  return (
    <div className={`relative overflow-hidden media-fallback ${className}`}>
      {/* poster photo shows instantly; the video fades in over it as soon as it starts playing */}
      <Img k={meta.poster || 'hero'} priority={priority} className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} imgClass={videoClass} />
      <video ref={ref} muted loop playsInline autoPlay={priority} preload={priority ? 'auto' : 'metadata'} aria-label={meta.label}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'} ${videoClass}`}>
        <source src={asset(`videos/${k}.mp4`)} type="video/mp4" />
        <source ref={lastSrc} src={meta.src} type="video/mp4" />
      </video>
    </div>
  );
}

/* ---------- Scroll-expanding video window ---------- */
export function VideoPanel({ k, className = 'aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]', children }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] });
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.88, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [60, 28]);
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-6%', '0%']);
  return (
    <motion.div ref={ref} style={{ scale, borderRadius: radius }} className={`relative isolate overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]"><Video k={k} className="h-full w-full" /></motion.div>
      {children}
    </motion.div>
  );
}


/* ---------- 3D tilt card: follows the mouse, with a moving light glare ---------- */
export function Tilt({ children, className = '', max = 9, glare = true, scale = 1.02 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0), gx = useMotionValue(50), gy = useMotionValue(50), op = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 }), sry = useSpring(ry, { stiffness: 220, damping: 18 });
  const sop = useSpring(op, { stiffness: 200, damping: 25 });
  const bg = useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x}% ${y}%, rgb(255 255 255 / .55), rgb(10 155 216 / .06) 40%, transparent 65%)`);
  const [hov, setHov] = useState(false);
  const fine = typeof window !== 'undefined' && window.matchMedia?.('(pointer:fine)').matches;
  const move = (e) => {
    if (reduce || !fine) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * max); rx.set(-(py - 0.5) * 2 * max); gx.set(px * 100); gy.set(py * 100); op.set(1);
  };
  const leave = () => { rx.set(0); ry.set(0); op.set(0); setHov(false); };
  return (
    <motion.div ref={ref} onMouseMove={move} onMouseEnter={() => setHov(true)} onMouseLeave={leave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      animate={{ scale: hov && fine && !reduce ? scale : 1 }} transition={{ duration: 0.4, ease }}
      className={`relative h-full will-change-transform ${className}`}>
      {children}
      {glare && <motion.div aria-hidden style={{ background: bg, opacity: sop }} className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] mix-blend-soft-light" />}
    </motion.div>
  );
}

/* ---------- Floating 3D logistics icons with mouse parallax ---------- */
const floatSet = [
  { I: Ship, x: '6%', y: '8%', d: 0, z: 1.4, s: 'size-16', c: 'text-heading' },
  { I: Plane, x: '78%', y: '2%', d: 1.2, z: 2, s: 'size-14', c: 'text-heading' },
  { I: Truck, x: '88%', y: '58%', d: 0.6, z: 1.2, s: 'size-14', c: 'text-heading' },
  { I: Warehouse, x: '2%', y: '68%', d: 1.8, z: 1.7, s: 'size-12', c: 'text-heading' },
  { I: FileCheck2, x: '46%', y: '84%', d: 2.4, z: 1, s: 'size-11', c: 'text-heading' },
];
export function FloatingIcons({ className = '', items = floatSet }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 }), sy = useSpring(my, { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (reduce) return undefined;
    const mv = (e) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
    window.addEventListener('mousemove', mv);
    return () => window.removeEventListener('mousemove', mv);
  }, [reduce]);
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {items.map(({ I, x, y, d, z, s, c }, i) => <FloatChip key={i} I={I} x={x} y={y} d={d} z={z} s={s} c={c} sx={sx} sy={sy} />)}
    </div>
  );
}
function FloatChip({ I, x, y, d, z, s, c, sx, sy }) {
  const tx = useTransform(sx, (v) => v * 40 * z), ty = useTransform(sy, (v) => v * 40 * z);
  const rot = useTransform(sx, (v) => v * 18 * z);
  return (
    <motion.div style={{ left: x, top: y, x: tx, y: ty, rotateY: rot, transformPerspective: 600 }} className="absolute"
      initial={{ opacity: 0, scale: 0.4, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.8 + d * 0.25, duration: 1, ease }}>
      <div className="animate-floaty" style={{ animationDelay: `${-d * 1.3}s`, animationDuration: `${5 + d}s` }}>
        <div className={`grid ${s} place-items-center rounded-2xl border border-white bg-gradient-to-br from-white to-mist shadow-[0_18px_40px_-14px_rgb(2_161_220/.55),inset_0_-3px_0_rgb(2_161_220/.12)] backdrop-blur`}>
          <I className={`size-1/2 ${c}`} strokeWidth={1.8} />
        </div>
      </div>
    </motion.div>
  );
}



/* Shipal logo mark drawn as SVG (no image file needed): speed lines + blue tile + white swoosh */
export function ShipalMark({ className = '' }) {
  return (
    <svg viewBox="0 0 120 92" className={className} aria-hidden>
      <defs><linearGradient id="smk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#21B4EA" /><stop offset="1" stopColor="#0287C4" /></linearGradient></defs>
      <path d="M2 22h16l-3 6H0zM0 36h12l-3 6H-2z" fill="#02A1DC" opacity=".75" />
      <path d="M34 4h82l-14 84H20z" fill="url(#smk)" />
      <path d="M30 70c22-4 40-12 52-26l-9-3 26-15-6 29-6-7C76 64 56 74 28 80z" fill="#fff" />
    </svg>
  );
}


/* ---------- Animated regional network map for page heroes (Shipal's real offices only) ---------- */
const HM = { lon0: 57, lon1: 113, lat0: 37, lat1: 0, W: 600, H: 396 };
const hmProj = ([lon, lat]) => [((lon - HM.lon0) / (HM.lon1 - HM.lon0)) * HM.W, ((HM.lat0 - lat) / (HM.lat0 - HM.lat1)) * HM.H];
const hmDots = worldDots.filter(([lon, lat]) => lon >= HM.lon0 && lon <= HM.lon1 && lat <= HM.lat0 && lat >= HM.lat1).map((d) => { const [x, y] = hmProj(d); return `M${x.toFixed(1)} ${y.toFixed(1)}h0`; }).join('');
function hmArc(a, b) {
  const [x1, y1] = hmProj(a), [x2, y2] = hmProj(b);
  const d = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} Q${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2 - d * 0.35).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
export function HeroMap({ className = '' }) {
  const reduce = useReducedMotion();
  const hub = offices.find((o) => o.primary) || offices[0];
  const others = offices.filter((o) => o !== hub);
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#EEF6FD] via-white to-mist ring-1 ring-line ${className}`}>
      <svg viewBox={`0 0 ${HM.W} ${HM.H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-label="Shipal offices: Mumbai, Delhi-NCR, Chennai and Bangkok">
        <motion.path d={hmDots} stroke="#C9D7E6" strokeWidth="11" strokeLinecap="round" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.3 }} />
        {others.map((o, i) => {
          const d = hmArc(hub.coords, o.coords);
          return (
            <g key={o.id}>
              <motion.path d={d} fill="none" stroke="url(#hmg)" strokeWidth="2.2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.8 + i * 0.25, ease }} />
              {!reduce && <circle r="4" fill="#02A1DC"><animateMotion dur={`${3 + i * 0.7}s`} begin={`${2 + i * 0.3}s`} repeatCount="indefinite" path={d} /></circle>}
            </g>
          );
        })}
        <defs><linearGradient id="hmg" x1="0" x2="1"><stop offset="0" stopColor="#3C4182" /><stop offset="1" stopColor="#02A1DC" /></linearGradient></defs>
        {offices.map((o, i) => {
          const [x, y] = hmProj(o.coords);
          return (
            <motion.g key={o.id} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + i * 0.15, duration: 0.6, ease }} style={{ transformOrigin: `${x}px ${y}px` }}>
              <circle cx={x} cy={y} r="9" fill="none" stroke="#02A1DC" strokeWidth="2" className="pulse-ring" />
              <circle cx={x} cy={y} r={o.primary ? 7 : 5.5} fill={o.primary ? '#3C4182' : '#02A1DC'} stroke="#fff" strokeWidth="2.5" />
            </motion.g>
          );
        })}
        {offices.map((o, i) => {
          const [x, y] = hmProj(o.coords);
          const name = o.city === 'Noida' ? 'Delhi-NCR' : o.city;
          const w = name.length * 7.4 + 20;
          const pos = { mumbai: 'left', delhi: 'right', chennai: 'right', thailand: 'top' }[o.id] || 'right';
          const lx = pos === 'left' ? x - 14 - w : pos === 'top' ? x - w / 2 : x + 14;
          const ly = pos === 'top' ? y - 38 : y - 12;
          return (
            <motion.g key={`l-${o.id}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 + i * 0.15, duration: 0.5 }}>
              <rect x={lx} y={ly} width={w} height="24" rx="12" fill="#fff" stroke="#E3EAF2" style={{ filter: 'drop-shadow(0 6px 10px rgb(60 65 130 / .12))' }} />
              <text x={lx + w / 2} y={ly + 16} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#3C4182" fontFamily="Inter, system-ui, sans-serif">{name}</text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- Service orbit: icons evenly placed on a slowly rotating ring ---------- */
export function ServiceOrbit({ className = '', items = floatSet }) {
  const reduce = useReducedMotion();
  const n = items.length;
  return (
    <div aria-hidden className={`relative aspect-square ${className}`}>
      <div className="absolute inset-[14%] rounded-full border border-dashed border-brand/25" />
      <div className="absolute inset-[30%] rounded-full bg-gradient-to-br from-white to-mist shadow-[0_30px_60px_-25px_rgb(60_65_130/.45)] ring-1 ring-white" />
      <span className="absolute inset-[30%] rounded-full ring-2 ring-sky/30 [animation:pulse-ring_3s_ease-out_infinite]" />
      <ShipalMark className="absolute left-1/2 top-1/2 w-[22%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_16px_rgb(2_161_220/.35)]" />
      <motion.div className="absolute inset-0" animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
        {items.map(({ I }, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + 36 * Math.cos(a), y = 50 + 36 * Math.sin(a);
          return (
            <motion.div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}
              initial={{ opacity: 0, scale: 0.3 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.12, duration: 0.8, ease }}>
              <motion.div animate={reduce ? {} : { rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}>
                <div className="grid size-14 place-items-center rounded-2xl bg-white text-heading shadow-[0_16px_36px_-14px_rgb(60_65_130/.5)] ring-1 ring-line transition hover:bg-brand hover:text-white">
                  <I className="size-6" strokeWidth={1.8} />
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ---------- Spinning circular badge ---------- */
export function Badge({ text = 'ENABLING CARGO WORLDWIDE • SHIPAL • ', className = '' }) {
  return (
    <div className={`relative grid size-32 place-items-center rounded-full bg-white shadow-lift sm:size-40 ${className}`}>
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden>
        <defs><path id="circ" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" /></defs>
        <text className="fill-ink font-display text-[14px] font-bold tracking-[0.2em]"><textPath href="#circ">{text}</textPath></text>
      </svg>
      <img src={asset('brand/favicon.png')} alt="" className="size-10 sm:size-12" />
    </div>
  );
}

/* ---------- Logo ---------- */
export function Logo({ className = 'h-9' }) {
  return <img src={asset('brand/shipal-logo.png')} alt="Shipal – Shipal Line India Private Limited" className={`w-auto select-none ${className}`} width="555" height="151" />;
}

/* ---------- SEO (React 19 hoists into <head>) ---------- */
export function Seo({ title, description, path = '/', jsonLd }) {
  const url = `${SITE}${path}`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </>
  );
}
export const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.label, item: `${SITE}${it.to}` })),
});
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
      <Link to="/" className="hover:text-ink">Home</Link>
      {items.map((it, i) => (
        <span key={it.to} className="inline-flex items-center gap-1.5">
          <ChevronRight className="size-3.5 opacity-50" />
          {i === items.length - 1 ? <span aria-current="page" className="font-medium text-ink">{it.label}</span> : <Link to={it.to} className="hover:text-ink">{it.label}</Link>}
        </span>
      ))}
    </nav>
  );
}

/* ---------- Inner page hero (white, editorial, with video window) ---------- */
export function PageHero({ title, text, crumbs, video, aside, children }) {
  return (
    <section data-no-reveal className="relative overflow-hidden pt-36 sm:pt-44">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 size-[520px] rounded-full bg-sky/15 blur-[120px] animate-drift" />
      <div aria-hidden className="pointer-events-none absolute -right-32 top-24 size-[460px] rounded-full bg-brand/10 blur-[120px] animate-drift [animation-delay:-8s]" />
      <div className="wrap relative">
        {/* animated gradient border */}
        <motion.div initial={{ opacity: 0, y: 40, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, ease }}
          className="hero-card-dark rounded-[39px] p-[3px] shadow-[0_40px_90px_-45px_rgb(60_65_130/.5)]">
          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-white via-white to-mist">
            <div aria-hidden className="pointer-events-none absolute inset-0 dotgrid opacity-50 [mask-image:linear-gradient(to_right,black,transparent_60%)]" />
            <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 400">
              <path d="M-20 320 C 260 220, 520 380, 760 240" fill="none" stroke="#02A1DC" strokeOpacity=".22" strokeWidth="1.5" strokeDasharray="6 8" className="animate-flow" style={{ animationDuration: '18s' }} />
            </svg>
            <div className="relative grid lg:grid-cols-[1.15fr_1fr]">
              {/* text */}
              <div className="relative min-w-0 px-6 py-10 sm:px-12 sm:py-14">
                <span aria-hidden className="absolute left-0 top-12 h-16 w-1 rounded-r-full bg-gradient-to-b from-brand to-sky sm:top-16" />
                {crumbs && <Reveal><Breadcrumbs items={crumbs} /></Reveal>}
                <h1 className="display mt-5 !text-[46px] sm:!text-[68px] lg:!text-[80px]"><MaskText text={title} delay={0.15} /></h1>
                {text && <Reveal delay={0.4}><p className="lead mt-5 max-w-xl">{text}</p></Reveal>}
                {aside && <Reveal delay={0.5} className="mt-7">{aside}</Reveal>}
              </div>
              {/* image */}
              <div className="relative min-h-[240px] p-3 pt-0 sm:min-h-[320px] lg:p-3 lg:pl-0">
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease, delay: 0.3 }} className="absolute inset-3 top-0 lg:inset-y-3 lg:left-0 lg:top-3">
                  <HeroMap className="h-full w-full" />
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: [0, -8, 0] }} transition={{ opacity: { delay: 1.1, duration: 0.6 }, y: { delay: 1.1, duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
                  className="absolute bottom-7 left-7 hidden items-center gap-3 rounded-2xl bg-white/95 sm:flex py-2.5 pl-2.5 pr-4 shadow-lift backdrop-blur lg:bottom-9 lg:left-6">
                  <span className="grid size-10 place-items-center rounded-xl bg-mist"><ShipalMark className="w-6" /></span>
                  <span className="leading-tight"><span className="block text-[11px] font-semibold uppercase tracking-[.14em] text-muted">Shipal</span><span className="block font-display text-[17px] font-bold text-heading">Enabling Cargo Worldwide</span></span>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
        {children}
      </div>
      {video && <div className="wrap mt-8 sm:mt-10"><VideoPanel k={video} className="aspect-[4/3] sm:aspect-[16/8] lg:aspect-[21/8]" /></div>}
    </section>
  );
}

/* ---------- CTA band ---------- */
export function CtaBand({ title = 'We invite you to be our *customer*', text = 'Tell us about your shipment and our team will get back to you with a tailored quotation.' }) {
  return (
    <section className="sec">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[40px] border border-line bg-mist/60 px-6 py-16 sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute inset-0 dotgrid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="relative grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="h2"><MaskText text={title} inView /></h2>
              <Reveal delay={0.2}><p className="lead mt-6 max-w-lg">{text}</p></Reveal>
              <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3"><Button to="/quote">Get a Quote</Button><Button to="/contact" variant="outline">Contact our team</Button></Reveal>
            </div>
            <Reveal delay={0.2} className="relative">
              <Tilt max={7}><Video k="loading" className="aspect-[4/3] rounded-[28px] shadow-lift" /></Tilt>
              <Badge className="absolute -bottom-10 -left-6 hidden sm:grid" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}