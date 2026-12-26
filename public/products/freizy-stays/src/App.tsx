import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, ChevronDown,
  MapPin, Maximize2, Menu, Minus, Plus, X,
} from 'lucide-react';
import { Brand, logo, SaveButton, StoreBadges, Verified } from './Brand';
import { DemoProvider, useDemo } from './demo';
import { DownloadDialog, HostDialog, PreviewDialog } from './Dialogs';
import { Device } from './Preview';
import { faqs, money, photos, slides, stays, unit, whatsapp, type Mode } from './stays';

const navigation = [
  ['Explore stays', '#explore'],
  ['How it works', '#how-it-works'],
  ['For hosts', '#hosts'],
  ['FAQs', '#faqs'],
] as const;

const ease = [0.2, 0.8, 0.25, 1] as const;

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className} initial={{ y: 21 }}
      whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, ease }}
    >{children}</motion.div>
  );
}

function Header() {
  const { getApp } = useDemo();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 45);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="wrap header-row flex items-center justify-between">
        <Brand onClick={() => setMenuOpen(false)} />
        <nav id="main-menu" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button type="button" className="pill-button lime header-download" aria-haspopup="dialog"
            onClick={() => { setMenuOpen(false); getApp(); }}>
            Get the app <ArrowDownToLine strokeWidth={2} />
          </button>
          <button ref={menuButton} type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} aria-controls="main-menu" className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menuOpen && <button className="menu-backdrop" tabIndex={-1} aria-label="Dismiss navigation" onClick={() => setMenuOpen(false)} />}
    </header>
  );
}

function Hero() {
  const [slide, setSlide] = useState(0);
  const { setExpanded } = useDemo();
  const move = (delta: number) => setSlide(index => (index + delta + slides.length) % slides.length);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setSlide(index => (index + 1) % slides.length);
      }
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-art" aria-hidden="true">
        {slides.map(({ src, caption }, index) => (
          <img src={src} alt="" key={caption} className={index === slide ? 'current' : ''}
            fetchPriority={index === 0 ? 'high' : 'low'} />
        ))}
      </div>
      <div className="wrap hero-inner">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ ease, duration: 0.65 }}>
          <h1 id="hero-heading">Stays for<br /><em>every journey.</em></h1>
          <p>Find and book verified short&nbsp;stays and student&nbsp;hostels across Ghana, all in one app.</p>
          <StoreBadges />
        </motion.div>

        <motion.div className="product" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
          transition={{ ease, duration: 0.8, delay: 0.08 }}>
          <h2 className="sr-only">Interactive app preview</h2>
          <Device />
          <button className="expand-preview" type="button" onClick={() => setExpanded(true)} aria-haspopup="dialog">
            <Maximize2 /> Expand preview
          </button>
        </motion.div>

        <div className="scenery-controls flex items-center" role="group" aria-label="Background photos">
          <button type="button" onClick={() => move(-1)} aria-label="Previous photo"><ArrowLeft /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next photo"><ArrowRight /></button>
          <div className="slide-position flex items-center" aria-hidden="true">
            <span>0{slide + 1}</span>
            <span className="slide-track"><i style={{ transform: `scaleX(${(slide + 1) / slides.length})` }} /></span>
            <span>0{slides.length}</span>
          </div>
          <span className="sr-only" aria-live="polite">{slides[slide].caption}</span>
        </div>
      </div>
    </section>
  );
}

function Explore() {
  const { mode, changeMode, showListing, setExpanded, navigate, saved } = useDemo();
  const featured = stays.filter(item => item.mode === mode && item.verified && item.city === 'Accra');

  const switchMode = (next: Mode) => {
    changeMode(next);
    navigate('home');
  };

  return (
    <section className="explore section-pad wrap" id="explore" aria-labelledby="explore-heading">
      <Reveal className="section-top">
        <div>
          <p className="kicker">Explore stays</p>
          <h2 id="explore-heading">A night or <em>a semester?</em></h2>
        </div>
        <div className="segment web-switch" role="group" aria-label="Explore by stay type">
          <button type="button" aria-pressed={mode === 'short'} onClick={() => switchMode('short')}>Short stays</button>
          <button type="button" aria-pressed={mode === 'hostel'} onClick={() => switchMode('hostel')}>Student hostels</button>
        </div>
      </Reveal>
      <div className="property-grid" key={mode}>
        {featured.map((stay, index) => (
          <motion.article className="property" key={stay.name} initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: index * 0.06 }}>
            <button className="property-main" type="button" aria-haspopup="dialog"
              onClick={() => { navigate('home'); showListing(stay); setExpanded(true); }}>
              <span className="property-image"><img loading="lazy" src={stay.photos[0]} alt="" /></span>
              <span className="property-title">{stay.name} <Verified /></span>
              <span className="property-area"><MapPin />{stay.area}, {stay.city} <span>&middot;</span> {stay.mode === 'short' ? stay.kind : 'Student hostel'}</span>
              <span className="property-price"><strong>{money(stay.price)}</strong> / {unit(stay)}</span>
            </button>
            <SaveButton name={stay.name} />
          </motion.article>
        ))}
      </div>
      <div className="example-note">
        <p>Sample listings. Check the Stays app for current prices and availability.</p>
        {saved.length > 0 && (
          <button type="button" onClick={() => { navigate('profile'); setExpanded(true); }}>
            Saved in profile ({saved.length}) <ArrowUpRight />
          </button>
        )}
      </div>
    </section>
  );
}

const steps = [
  ['Choose your stay', 'Switch between short stays and student hostels. Search a neighbourhood or campus, then filter by budget and room type.'],
  ['Get to know the place', 'Explore the map and compare amenities. Check hostel ratings for water and electricity, then look for 360\u00b0 tours and tenant videos where available.'],
  ['Book and manage it all', 'Pick your dates or semester, review the cost and pay with MoMo. Your bookings, payments and receipts stay together in the app.'],
];

function HowItWorks() {
  const [active, setActive] = useState(0);
  const { setExpanded, navigate, resetSearch } = useDemo();
  return (
    <section id="how-it-works" className="how section-pad" aria-labelledby="how-heading">
      <div className="wrap how-inner">
        <Reveal className="how-image"><img src={photos.guest} alt="A guest looking at her phone in an apartment in Accra" loading="lazy" /></Reveal>
        <Reveal className="how-content">
          <p className="kicker">How it works</p>
          <h2 id="how-heading">From search<br />to <em>check-in.</em></h2>
          <div className="steps">
            {steps.map(([title, copy], index) => (
              <div key={title} className={index === active ? 'step open' : 'step'}>
                <button aria-expanded={index === active} type="button" onClick={() => setActive(active === index ? -1 : index)}
                  aria-controls={`step-${index}`}>
                  <span>0{index + 1}</span>{title}<ChevronDown />
                </button>
                <div className="step-content" aria-hidden={active !== index} id={`step-${index}`}><p>{copy}</p></div>
              </div>
            ))}
          </div>
          <button className="pill-button green" type="button" onClick={() => {
            resetSearch();
            navigate(active === 1 ? 'map' : active === 2 ? 'bookings' : 'home');
            setExpanded(true);
          }}>Try the app <ArrowUpRight /></button>
        </Reveal>
      </div>
    </section>
  );
}

function Hosts() {
  const [open, setOpen] = useState(false);
  return (
    <section id="hosts" className="hosts section-pad" aria-labelledby="hosts-heading">
      <img src={photos.residence} alt="" loading="lazy" />
      <div className="wrap relative">
        <Reveal>
          <p className="kicker">For hosts</p>
          <h2 id="hosts-heading">Open your doors<br />with <em>Stays.</em></h2>
          <p>Welcome overnight guests or fill rooms for the semester. List your space and manage bookings in one place.</p>
          <button className="pill-button lime" type="button" onClick={() => setOpen(true)} aria-haspopup="dialog">
            List your space <ArrowUpRight />
          </button>
        </Reveal>
      </div>
      {open && <HostDialog close={() => setOpen(false)} />}
    </section>
  );
}

function Questions() {
  return (
    <section className="questions wrap section-pad" id="faqs" aria-labelledby="faq-heading">
      <Reveal>
        <p className="kicker">FAQs</p>
        <h2 id="faq-heading">Good to <em>know.</em></h2>
        <a className="text-link" href={whatsapp('Hi Stays! I have a question about the app.')} target="_blank" rel="noreferrer">
          Chat with support <ArrowUpRight />
        </a>
      </Reveal>
      <Reveal className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Plus className="plus" /><Minus className="minus" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="get-the-app">
      <div className="wrap">
        <div className="footer-cta">
          <h2>Intelligence <em>finds you home.</em></h2>
          <StoreBadges />
        </div>
        <div className="footer-nav flex items-center justify-between">
          <Brand />
          <nav aria-label="Footer">{navigation.map(([text, url]) => <a key={url} href={url}>{text}</a>)}</nav>
          <a className="back-top" href="#top" aria-label="Back to top"><ArrowUp /></a>
        </div>
        <div className="footer-info flex justify-between">
          <span>&copy; 2027 Stays. Accra, Ghana.</span>
          <a href="tel:+233240352196">+233 24 035 2196</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <DemoProvider>
      <link rel="icon" type="image/svg+xml" href={logo} />
      <div id="top">
        <a href="#explore" className="skip-link">Skip app preview</a>
        <Header />
        <main>
          <Hero />
          <Explore />
          <HowItWorks />
          <Hosts />
          <Questions />
        </main>
        <Footer />
        <PreviewDialog />
        <DownloadDialog />
      </div>
    </DemoProvider>
  );
}