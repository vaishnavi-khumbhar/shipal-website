// Global experience layer: preloader, smooth scrolling, custom cursor, scroll progress, page curtain.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useScroll, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import { Logo, ease } from './ui';

/* ---------- Preloader: logo + counter + white curtain lift (once per session) ---------- */
export function Preloader() {
  const [show, setShow] = useState(() => { try { return !sessionStorage.getItem('shipal-intro'); } catch { return true; } });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!show) return undefined;
    let raf, t0;
    const tick = (t) => {
      t0 ??= t;
      const p = Math.min(1, (t - t0) / 1400);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => { setShow(false); try { sessionStorage.setItem('shipal-intro', '1'); } catch {} }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="pre" className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-white" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease }}>
          <motion.div initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, ease }}>
            <Logo className="h-14 sm:h-20" />
          </motion.div>
          <div className="mt-10 h-px w-56 overflow-hidden bg-line"><motion.div className="h-full bg-brand" style={{ width: `${n}%` }} /></div>
          <p className="mt-4 font-display text-sm font-bold tabular-nums text-ink">{n}%</p>
          <p className="absolute bottom-8 text-sm text-muted">Enabling Cargo Worldwide</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Lenis smooth scroll ---------- */
export function SmoothScroll() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null; };
  }, [reduce]);
  useEffect(() => { if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0); }, [pathname]);
  return null;
}

/* ---------- Custom cursor (fine pointers only) ---------- */
export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [big, setBig] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    setOn(true); document.documentElement.classList.add('has-cursor');
    const mv = (e) => { x.set(e.clientX); y.set(e.clientY); setBig(!!e.target.closest?.('a,button,[role=button],input,select,textarea,label')); };
    window.addEventListener('mousemove', mv);
    return () => { window.removeEventListener('mousemove', mv); document.documentElement.classList.remove('has-cursor'); };
  }, []);
  if (!on) return null;
  return (
    <>
      <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[300] -ml-5 -mt-5">
        <motion.div animate={{ scale: big ? 1.6 : 1, opacity: big ? 0.9 : 0.6 }} transition={{ duration: 0.3 }} className="size-10 rounded-full border border-brand" />
      </motion.div>
      <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[300] -ml-1 -mt-1 size-2 rounded-full bg-brand" />
    </>
  );
}

/* ---------- Scroll progress line ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-brand to-indigo" />;
}

/* ---------- Page transition curtain (white panel with a blue edge) ---------- */
export function Curtain() {
  const { pathname } = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} aria-hidden className="pointer-events-none fixed inset-0 z-[150]">
        <motion.div className="absolute inset-0 origin-top bg-white" initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} transition={{ duration: 0.8, ease, delay: 0.05 }} style={{ transformOrigin: 'top' }}>
          <div className="absolute inset-x-0 bottom-0 h-1 bg-brand" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ---------- Site-wide scroll reveal: every content block fades & rises in as it enters the screen ----------
   Uses the CSS `translate` property (separate from `transform`) so it never fights Framer Motion.
   Elements already animated by Framer (inline opacity) or marked data-no-reveal are left alone. */
export function ScrollReveal() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('sr-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const skip = (el) => el.closest('[data-no-reveal]') || (el.getAttribute('style') || '').includes('opacity') || el.classList.contains('sr') || el.matches('h1,.sr-only,script,style') || getComputedStyle(el).position === 'absolute' || getComputedStyle(el).position === 'fixed';
    const mark = (el, i = 0) => { if (skip(el)) return; el.classList.add('sr'); el.style.setProperty('--sr-d', `${Math.min(i, 6) * 80}ms`); io.observe(el); };
    const scan = () => {
      document.querySelectorAll('#main section .wrap > *').forEach((el) => {
        const kids = [...el.children].filter((c) => !c.matches('.sr-only'));
        const d = getComputedStyle(el).display;
        if (kids.length >= 2 && (d === 'grid' || d === 'flex') && !el.matches('ul,ol') ? true : (el.matches('ul,ol') && kids.length >= 2)) kids.forEach((k, i) => mark(k, i));
        else mark(el);
      });
    };
    const t = setTimeout(scan, 350);
    let deb;
    const mo = new MutationObserver(() => { clearTimeout(deb); deb = setTimeout(scan, 250); });
    const main = document.getElementById('main');
    if (main) mo.observe(main, { childList: true, subtree: true });
    return () => { clearTimeout(t); clearTimeout(deb); mo.disconnect(); io.disconnect(); };
  }, [pathname, reduce]);
  return null;
}