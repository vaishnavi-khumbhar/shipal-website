import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { ChevronDown, X, Mail, Phone, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';
import { nav, company, social } from '../data/site';
import { SocialIcon, WhatsAppIcon } from './Social';
import { Logo, Icon, Button, Video, ease } from './ui';

function TopBar() {
  const links = social.filter((x) => x.url);
  return (
    <div className="topbar relative overflow-hidden text-[13px] text-white/90">
      <div aria-hidden className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-white/20 blur-md [animation:sweep_7s_ease-in-out_infinite]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      <div className="wrap relative flex h-10 items-center justify-center gap-4 md:justify-between">
        <div className="hidden items-center gap-5 md:flex">
          <a href={`mailto:${company.email}`} className="group flex items-center gap-2 transition hover:text-white">
            <span className="grid size-6 place-items-center rounded-full bg-white/15 transition group-hover:bg-white group-hover:text-brand"><Mail className="size-3" /></span>{company.email}
          </a>
          <span className="hidden h-4 w-px bg-white/30 xl:block" />
          <span className="hidden items-center gap-2 whitespace-nowrap xl:flex"><span className="grid size-6 place-items-center rounded-full bg-white/15"><Clock className="size-3" /></span>Mon – Sat: 9:45 AM – 6:30 PM · Sunday: Closed</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <a href="tel:+912244553345" aria-label="Call +022-44553345" className="group flex items-center gap-2 transition hover:text-white">
            <span className="grid size-6 place-items-center rounded-full bg-white/15 transition group-hover:bg-white group-hover:text-brand"><Phone className="size-3" /></span><span className="hidden whitespace-nowrap sm:inline">+022-44553345</span>
          </a>
          <span className="h-4 w-px bg-white/30" />
          <ul className="flex items-center gap-1.5">
            {links.map((x, k) => (
              <motion.li key={x.id} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + k * 0.08, duration: 0.5, ease }}>
                <a href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.label}
                  className="grid size-7 place-items-center rounded-full bg-white text-brand shadow-sm ring-1 ring-white transition duration-300 hover:-translate-y-0.5 hover:bg-sky hover:text-white">
                  <SocialIcon id={x.id} className="size-3.5" />
                </a>
              </motion.li>
            ))}
          </ul>
          <span className="h-4 w-px bg-white/30" />
          <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp +91 9833858509" className="relative flex items-center gap-1.5 overflow-hidden rounded-full bg-[#25D366] py-1 pl-1 pr-3 font-semibold text-white shadow-sm ring-1 ring-white/60 transition hover:scale-105">
            <span className="grid size-5 place-items-center rounded-full bg-white text-[#25D366]"><WhatsAppIcon className="size-3.5" /></span>WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [hover, setHover] = useState(null);
  const services = nav.find((n) => n.children).children;
  const [preview, setPreview] = useState(services[0]);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 300 && y > prev && !drop && !open);
  });
  useEffect(() => { setOpen(false); setDrop(false); }, [pathname]);
  useEffect(() => { document.documentElement.style.overflow = open ? 'hidden' : ''; open ? window.__lenis?.stop() : window.__lenis?.start(); }, [open]);
  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <>
      <motion.header animate={{ y: hidden ? '-110%' : '0%' }} transition={{ duration: 0.45, ease }} className="fixed inset-x-0 top-0 z-50">
        <motion.div animate={{ height: scrolled ? 0 : 'auto', opacity: scrolled ? 0 : 1 }} transition={{ duration: 0.35, ease }} className="overflow-hidden"><TopBar /></motion.div>
        <div className={`mx-auto px-3 transition-all duration-500 sm:px-5 ${scrolled ? 'max-w-[1240px] pt-2' : 'max-w-[1360px] pt-3'}`}>
          <div className="glass-nav relative rounded-[28px] border border-white backdrop-blur-2xl">
          <span aria-hidden className="nav-line pointer-events-none absolute inset-x-8 -bottom-px h-[2px] rounded-full" />
          <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"><span className="absolute inset-y-0 -left-1/3 w-1/4 skew-x-[-20deg] bg-white/60 blur-md [animation:sweep_9s_ease-in-out_infinite]" /></span>
          <nav aria-label="Main" className={`flex items-center justify-between gap-6 px-4 transition-all duration-500 sm:px-6 ${scrolled ? 'h-[64px]' : 'h-[74px]'}`}>
            <Link to="/" aria-label="Shipal home" className="shrink-0">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease, delay: 0.2 }}><Logo className={`transition-all duration-500 ${scrolled ? 'h-8' : 'h-9 sm:h-10'}`} /></motion.div>
            </Link>

            <ul className="relative hidden items-center gap-0.5 rounded-full bg-white/70 p-1 ring-1 ring-brand/10 xl:flex" onMouseLeave={() => setHover(null)}>
              {nav.map((item, i) => (
                <motion.li key={item.to} initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.25 + i * 0.05 }}
                  className="relative" onMouseEnter={() => { setHover(item.to); setDrop(!!item.children); }}>
                  {hover === item.to && !isActive(item.to) && <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-white/80" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  {isActive(item.to) && <motion.span layoutId="nav-active-pill" className="absolute inset-0 rounded-full bg-white shadow-[0_6px_18px_-8px_rgb(2_161_220/.55)] ring-1 ring-brand/20" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  {item.children ? (
                    <button onClick={() => setDrop((d) => !d)} aria-expanded={drop} aria-haspopup="true" className={`relative flex items-center gap-1 rounded-full px-4 py-2 text-[14.5px] font-semibold ${isActive(item.to) ? 'text-heading' : 'text-ink/80 hover:text-ink'}`}>
                      <span className="relative">{item.label}</span><ChevronDown className={`relative size-4 transition-transform duration-300 ${drop ? 'rotate-180' : ''}`} />
                                          </button>
                  ) : (
                    <Link to={item.to} className={`relative block rounded-full px-4 py-2 text-[14.5px] font-semibold ${isActive(item.to) ? 'text-heading' : 'text-ink/80 hover:text-ink'}`}>
                      <span className="relative">{item.label}</span>
                                          </Link>
                  )}
                </motion.li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <span className="hidden sm:block"><Button to="/quote" className="!min-h-11">Get a Quote</Button></span>
              <button onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="relative z-[80] grid size-12 place-items-center rounded-full bg-brand text-white shadow-glow xl:hidden">
                <span className="relative block h-3 w-5">
                  <motion.span animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-0.5 w-5 rounded bg-white" />
                  <motion.span animate={open ? { rotate: -45, y: -5, width: 20 } : { rotate: 0, y: 0, width: 13 }} className="absolute bottom-0 right-0 h-0.5 rounded bg-white" />
                </span>
              </button>
            </div>
          </nav>

          {/* Mega menu */}
          <AnimatePresence>
            {drop && (
              <motion.div onMouseLeave={() => setDrop(false)} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.5, ease }} className="hidden overflow-hidden rounded-b-[28px] border-t border-line/70 xl:block">
                <div className="wrap grid grid-cols-[1.1fr_1fr] gap-10 py-10">
                  <div>
                    <p className="kicker">Our services</p>
                    <ul className="mt-5 grid grid-cols-1">
                      {services.map((c, i) => (
                        <motion.li key={c.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i, duration: 0.5, ease }} onMouseEnter={() => setPreview(c)}>
                          <Link to={c.to} className="group flex items-center justify-between gap-4 border-b border-line py-4">
                            <span className="flex items-center gap-4">
                              <span className={`grid size-11 place-items-center rounded-2xl transition ${preview.to === c.to ? 'bg-brand text-white' : 'bg-soft text-ink'}`}><Icon name={c.icon} className="size-5" /></span>
                              <span>
                                <span className={`block font-display text-xl font-bold transition ${preview.to === c.to ? 'translate-x-1 text-heading' : 'text-ink'}`}>{c.label}</span>
                                <span className="block text-sm text-muted">{c.short}</span>
                              </span>
                            </span>
                            <ArrowUpRight className={`size-5 transition-all duration-300 ${preview.to === c.to ? 'rotate-45 text-heading' : 'text-ink/30'}`} />
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                    <Link to="/services" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-heading">View all services <ArrowUpRight className="size-4" /></Link>
                  </div>
                  <div className="relative overflow-hidden rounded-[28px]">
                    <AnimatePresence mode="wait">
                      <motion.div key={preview.to} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease }} className="absolute inset-0">
                        <Video k={preview.video} className="h-full w-full" />
                      </motion.div>
                    </AnimatePresence>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-6 pt-20 text-white">
                      <p className="font-display text-2xl font-bold">{preview.label}</p>
                      <p className="text-sm text-white/85">{preview.short}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </div>
      </motion.header>

      {/* Mobile / tablet full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-page xl:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }} animate={{ clipPath: 'circle(150% at calc(100% - 44px) 38px)' }} exit={{ clipPath: 'circle(0% at calc(100% - 44px) 38px)' }} transition={{ duration: 0.7, ease }}>
            <div aria-hidden className="pointer-events-none fixed inset-0 aurora" /><div className="wrap relative flex h-[76px] shrink-0 items-center justify-between"><Logo className="h-9" /><button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-12 place-items-center rounded-full border border-line"><X className="size-5" /></button></div>
            <ul className="wrap relative flex-1 pt-4">
              {nav.map((item, i) => (
                <li key={item.to} className="overflow-hidden border-b border-line">
                  <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.7, ease, delay: 0.15 + i * 0.05 }}>
                    <Link to={item.to} className="flex items-baseline gap-4 py-4">
                      <span className="w-6 text-xs font-semibold text-muted">0{i + 1}</span>
                      <span className={`font-display text-[34px] font-extrabold leading-none tracking-tight sm:text-5xl ${isActive(item.to) ? 'text-heading' : 'text-ink'}`}>{item.label}</span>
                    </Link>
                    {item.children && (
                      <div className="flex flex-wrap gap-2 pb-5 pl-10">
                        {item.children.map((c) => <Link key={c.to} to={c.to} className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-3.5 shadow-soft text-sm font-medium text-ink"><Icon name={c.icon} className="size-4 text-heading" />{c.label}</Link>)}
                      </div>
                    )}
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="wrap relative space-y-3 pb-8 pt-6">
              <Button to="/quote" className="w-full">Get a Quote</Button>
              <div className="grid gap-2 pt-2 text-sm text-muted">
                <a href={`mailto:${company.email}`} className="flex items-center gap-2"><Mail className="size-4 text-heading" />{company.email}</a>
                <a href="tel:+912244553345" className="flex items-center gap-2"><Phone className="size-4 text-heading" />+022-44553345 · +91 9833858509</a>
                <span className="flex items-center gap-2"><Clock className="size-4 text-heading" />Mon – Sat: 9:45 AM – 6:30 PM</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}