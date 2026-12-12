import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import { Preloader, SmoothScroll, Cursor, ScrollProgress, Curtain, ScrollReveal } from './components/Chrome';
import Home from './pages/Home';
import { Seo, Button } from './components/ui';
import { company } from './data/site';
import { WhatsAppIcon } from './components/Social';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServicePage = lazy(() => import('./pages/ServicePage'));
const Tariffs = lazy(() => import('./pages/Tariffs'));
const Tracking = lazy(() => import('./pages/Tracking'));
const Careers = lazy(() => import('./pages/Careers'));
const Quote = lazy(() => import('./pages/Quote'));
const Contact = lazy(() => import('./pages/Contact'));

function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-5 pt-24 text-center">
      <Seo title="Page not found | Shipal" description="The page you are looking for could not be found." path="/404" />
      <div>
        <p className="outline-text font-display text-[160px] font-extrabold leading-none">404</p>
        <h1 className="mt-2 text-4xl font-extrabold">This page has <span className="serif">sailed away</span></h1>
        <div className="mt-8 flex justify-center gap-3"><Button to="/">Back to home</Button><Button to="/contact" variant="outline" icon={false}>Contact us</Button></div>
      </div>
    </section>
  );
}

const Loader = () => <div className="grid min-h-screen place-items-center"><span className="size-10 animate-spin rounded-full border-4 border-brand/20 border-t-brand" /></div>;

export default function App() {
  const location = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"><div className="aurora animate-drift absolute -inset-[15%]" /></div>
      <Preloader />
      <SmoothScroll />
      <ScrollReveal />
      <Cursor />
      <ScrollProgress />
      <Curtain />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Navbar />
      <main id="main">
        <Suspense fallback={<Loader />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/tariffs" element={<Tariffs />} />
            <Route path="/tracking" element={<Tracking />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/contact" element={<Contact />} />
            {/* legacy shipal.in URLs */}
            <Route path="/ocean-freight" element={<Navigate to="/services/ocean-freight" replace />} />
            <Route path="/air-freight" element={<Navigate to="/services/air-freight" replace />} />
            <Route path="/road-transport" element={<Navigate to="/services/road-transport" replace />} />
            <Route path="/custom-clearance" element={<Navigate to="/services/customs-clearance" replace />} />
            <Route path="/warehousing" element={<Navigate to="/services/warehousing" replace />} />
            <Route path="/career" element={<Navigate to="/careers" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="fixed bottom-[88px] right-4 z-[60] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-8px_rgb(37_211_102/.7)] ring-4 ring-white transition hover:scale-110 sm:bottom-[104px] sm:right-6">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" />
        <WhatsAppIcon className="relative size-7" />
      </a>
      <ChatWidget />
    </MotionConfig>
  );
}