import { useState, useEffect, useRef } from "react";
import {
  Phone,
  Menu,
  X,
  ArrowRight,
  Star,
  ChevronDown,
  ChevronUp,
  MapPin,
  Clock,
  MessageSquare,
  Shield,
  Languages,
  Zap,
  Smile,
  Sparkles,
  Baby,
  AlertCircle,
  Crown,
  CheckCircle,
  Youtube,
  ScanFace,
  Monitor,
  QrCode,
  Cuboid,
  Sparkles as SparklesIcon,
} from "lucide-react";

const serif = '"DM Serif Display", serif';
const sans = '"Outfit", sans-serif';
const ease = "cubic-bezier(0.16, 1, 0.3, 1)";

const services = [
  {
    icon: Crown,
    name: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacement with All-on-4 and single implant options.",
  },
  {
    icon: Sparkles,
    name: "Teeth Whitening",
    desc: "In-office Zoom whitening and take-home trays for a noticeably brighter smile.",
  },
  {
    icon: Smile,
    name: "Invisalign & Fastbraces",
    desc: "Straighter teeth without metal brackets — discreet alignment at any age.",
  },
  {
    icon: AlertCircle,
    name: "Emergency Care",
    desc: "Same-day emergency appointments available. Call us — we will fit you in.",
  },
  {
    icon: Baby,
    name: "Pediatric Dentistry",
    desc: "Kid-friendly, gentle care that builds confidence and healthy habits early.",
  },
  {
    icon: Zap,
    name: "Veneers & Crowns",
    desc: "Porcelain veneers, Lumineers, and crowns crafted for a complete smile makeover.",
  },
];

const bentoCards = [
  {
    icon: ScanFace,
    title: "Virtual Smile Preview",
    desc: "See your new smile before treatment begins. Our AI-powered simulator shows you real-time results — adjust shapes, shades, and alignment on the spot.",
    gradient: "from-[#1A5C52] via-[#1A5C52] to-[#154a42]",
    accent: "bg-white/15",
    cta: "Try Virtual Preview",
  },
  {
    icon: Monitor,
    title: "Online Patient Portal",
    desc: "View treatment plans, access records, pay bills, and message your care team — all from your phone or laptop, anytime.",
    gradient: "from-[#1C1C1C] to-[#2A2A2A]",
    accent: "bg-white/10",
    cta: "Sign In to Portal",
    features: ["Digital records & X-rays", "Secure messaging", "Paperless billing"],
  },
  {
    icon: QrCode,
    title: "Paperless Check-in",
    desc: "Skip the clipboard. Complete your intake forms from home or scan the QR code at our door — you will be seen in minutes.",
    gradient: "from-[#C8933A] to-[#b07e2f]",
    accent: "bg-black/10",
    cta: "Start Check-in",
  },
  {
    icon: Cuboid,
    title: "3D Treatment Planning",
    desc: "Every procedure is mapped with intraoral scanners and CBCT imaging for pinpoint accuracy — from implants to ortho.",
    gradient: "from-[#E8F0EE] to-[#d4e3df]",
    accent: "bg-[#1A5C52]/10",
    cta: "See How It Works",
    dark: true,
  },
];

const testimonials = [
  {
    name: "Maria G.",
    location: "Santa Ana",
    source: "Google",
    rating: 5,
    quote: "I was terrified of dentists for years. The team here made me feel completely at ease from my first call. Dr. Torres explained everything clearly in Spanish and English — I finally have a smile I am proud of.",
  },
  {
    name: "James T.",
    location: "Tustin",
    source: "Healthgrades",
    rating: 5,
    quote: "Got a same-day appointment when I cracked a tooth on a Saturday morning. They fixed it perfectly and the cost was totally fair. This practice is the real deal — I will not go anywhere else.",
  },
  {
    name: "Rosa M.",
    location: "Garden Grove",
    source: "Google",
    rating: 5,
    quote: "Casa Dental accepted my Aflac dental insurance when no other office in the area would. The staff is warm, the office is spotless, and my kids actually look forward to their cleanings now.",
  },
];

const faqs = [
  { q: "Do you accept my insurance?", a: "We accept most major dental insurance plans including Aflac and Colonial Life — making us the only dental office in Santa Ana to do so. We also work with Medi-Cal and offer flexible payment plans. Call us and we will verify your benefits before your visit." },
  { q: "Do you offer payment plans or financing?", a: "Yes. We believe cost should never be a barrier to great dental care. We offer in-house payment plans and accept CareCredit. Our team will walk you through all options at your consultation." },
  { q: "What should I expect at my first visit?", a: "Your first visit includes a full exam, digital X-rays, and a personalized treatment plan. We will walk you through everything we find, answer all your questions, and never pressure you into treatment you are not ready for. Budget about 60–90 minutes." },
  { q: "Do you see children?", a: "Absolutely. We are a kid-friendly family practice. Our team is trained in pediatric dentistry and creates a calm, positive experience for young patients. We recommend a child's first visit around age one." },
  { q: "Can I get a same-day emergency appointment?", a: "Yes — call us at (714) 541-0837 and we will do our best to see you the same day. For after-hours emergencies, leave a voicemail and we will call you back first thing in the morning." },
  { q: "How often should I come in for cleanings?", a: "Most patients benefit from a professional cleaning every six months. Patients with gum disease or certain health conditions may need more frequent visits. We will recommend a schedule based on your specific needs." },
  { q: "Do you offer teeth whitening?", a: "Yes. We offer in-office Zoom! whitening for dramatic results in about an hour, and take-home whitening trays for a more gradual approach. Both options are safe and professionally supervised." },
  { q: "Is sedation dentistry available?", a: "Yes. For patients with dental anxiety we offer nitrous oxide (laughing gas) and oral sedation options. Just let us know when you book and we will prepare accordingly." },
];

const hours = [
  { day: "Monday", time: "9:00 AM – 5:00 PM", note: "Ortho 1x/month" },
  { day: "Tuesday", time: "9:00 AM – 5:00 PM" },
  { day: "Wednesday", time: "9:00 AM – 5:00 PM" },
  { day: "Thursday", time: "7:30 AM – 2:00 PM" },
  { day: "Friday", time: "By appointment" },
  { day: "Saturday", time: "9:00 AM – 1:00 PM", note: "2x/month" },
  { day: "Sunday", time: "Closed", note: "Open 1x/month" },
];

const todayIndex = new Date().getDay();
const dayOrder = [6, 0, 1, 2, 3, 4, 5];

function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={14} className="fill-accent text-accent" />
      ))}
    </div>
  );
}

function SectionLabel({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`text-xs font-semibold tracking-[0.18em] uppercase mb-3 ${light ? "text-white/60" : "text-primary"}`} style={{ fontFamily: sans }}>
      {children}
    </p>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border last:border-0">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between gap-4 py-5 text-left group">
        <span className="text-base font-medium text-foreground group-hover:text-primary transition-colors" style={{ fontFamily: sans }}>
          {q}
        </span>
        {open ? (
          <ChevronUp size={18} className="text-primary shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-muted-foreground shrink-0" />
        )}
      </button>
      {open && (
        <p className="pb-5 text-muted-foreground leading-relaxed text-sm" style={{ fontFamily: sans }}>
          {a}
        </p>
      )}
    </div>
  );
}

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function AnimateIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView(0.05);
  return (
    <div
      ref={ref}
      className={`transition-all duration-500 will-change-transform ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} ${className}`}
      style={{ transitionTimingFunction: ease, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function AnimateStagger({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useInView(0.05);
  return (
    <div ref={ref} className={className}>
      {inView ? children : <div className="opacity-0">{children}</div>}
    </div>
  );
}

function BentoCard({
  icon: Icon,
  title,
  desc,
  gradient,
  accent,
  cta,
  features,
  dark,
  index = 0,
}: {
  icon: typeof ScanFace;
  title: string;
  desc: string;
  gradient: string;
  accent: string;
  cta: string;
  features?: string[];
  dark?: boolean;
  index?: number;
}) {
  const { ref, inView } = useInView(0.08);
  const isWide = index === 0;
  const isTall = index === 1;

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-3xl transition-all will-change-transform
        ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        ${isWide ? "md:col-span-2" : ""}
        ${isTall ? "md:row-span-2" : ""}
        ${dark ? "text-[#1C1C1C]" : "text-white"}`}
      style={{
        transitionTimingFunction: ease,
        transitionDuration: "500ms",
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div className={`relative h-full w-full bg-gradient-to-br ${gradient} p-7 md:p-9 flex flex-col`}>
        <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20 ${isWide ? "bg-white" : "bg-white/30"} transition-transform duration-700 group-hover:scale-150`}
          style={{ transform: "translate(30%, -30%)" }}
        />
        <div className="relative z-10 flex flex-col h-full">
          <div className={`w-11 h-11 rounded-xl ${accent} flex items-center justify-center mb-5 backdrop-blur-sm`}>
            <Icon size={20} className={dark ? "text-primary" : "text-white"} />
          </div>
          <h3 className={`text-xl md:text-2xl font-semibold mb-3 ${dark ? "text-foreground" : "text-white"}`} style={{ fontFamily: serif }}>
            {title}
          </h3>
          <p className={`text-sm leading-relaxed mb-auto ${dark ? "text-muted-foreground" : "text-white/80"}`}>
            {desc}
          </p>
          {features && (
            <ul className="mt-4 mb-5 flex flex-col gap-2">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm">
                  <CheckCircle size={14} className={dark ? "text-primary" : "text-white/80"} />
                  <span className={dark ? "text-muted-foreground" : "text-white/80"}>{f}</span>
                </li>
              ))}
            </ul>
          )}
          <div className={`mt-5 pt-4 border-t ${dark ? "border-border" : "border-white/15"}`}>
            <span className={`inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group-hover:gap-3 ${dark ? "text-primary" : "text-white"}`}>
              {cta} <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [lang, setLang] = useState<"EN" | "ES">("EN");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormSent(true);
  }

  const navLinks = ["Services", "About", "Patient Info", "Contact"];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: sans }}>
      {/* ── NAV ─────────────────────────────────────────── */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-lg shadow-sm py-3" : "bg-transparent py-5"}`}
        style={{ transitionTimingFunction: ease }}
      >
        <div className="px-6 lg:px-[120px] flex items-center justify-between">
          <a href="#" className="shrink-0">
            <img
              src="https://casadentalsantaana.com/wp-content/uploads/Casa-Dental-of-Santa-Ana-Logo.png"
              alt="Casa Dental of Santa Ana"
              className={`h-12 w-auto object-contain transition-all duration-300 ${scrolled ? "brightness-100" : "brightness-0 invert"}`}
            />
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`}
                className={`text-sm font-medium transition-colors duration-300 ${scrolled ? "text-foreground/70 hover:text-primary" : "text-white/90 hover:text-white"}`}>
                {l}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:7145410837"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${scrolled ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white"}`}>
              <Phone size={14} /> (714) 541-0837
            </a>
            <a href="#appointment"
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 ${scrolled ? "bg-primary text-primary-foreground hover:bg-[#154a42]" : "bg-white text-primary hover:bg-white/90"}`}>
              Book Appointment
            </a>
          </div>
          <button className={`lg:hidden p-2 transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
            onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {mobileOpen && (
          <div className="lg:hidden absolute top-full inset-x-0 bg-white border-t border-border shadow-lg">
            <nav className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`}
                  className="text-base font-medium text-foreground py-1 border-b border-border/40"
                  onClick={() => setMobileOpen(false)}>
                  {l}
                </a>
              ))}
              <a href="tel:7145410837" className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                <Phone size={14} /> (714) 541-0837
              </a>
              <a href="#appointment"
                className="mt-1 text-center py-3 rounded-lg bg-primary text-primary-foreground font-semibold"
                onClick={() => setMobileOpen(false)}>
                Book Appointment
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative bg-background overflow-hidden min-h-screen flex items-center">
        <div className="relative z-10 w-full px-6 lg:px-[120px] pt-36 pb-14">
                    <AnimateIn>
            <SectionLabel>Family &amp; Cosmetic Dentistry · Santa Ana, CA</SectionLabel>
          </AnimateIn>
          <AnimateIn delay={60}>
            <h1
 className="text-5xl md:text-6xl lg:text-[4.75rem] leading-[1.05] text-foreground mb-6 max-w-3xl" style={{ fontFamily: serif }}>
              A Smile You'll <em className="text-primary not-italic">Love</em> Starts Here
            </h1>
          </AnimateIn>
                    <AnimateIn delay={120}>
            <p
 className="text-lg text-muted-foreground leading-relaxed max-w-lg mb-8">
              Honest, affordable dental care for the whole family — from routine cleanings to full smile makeovers. Serving Santa Ana for over 15 years.
            </p>
          </AnimateIn>
          <AnimateIn delay={180}>
            <div className="flex flex-wrap gap-2 mb-9">
              {["★ 5-Star Rated", "Aflac Accepted", "Se Habla Español", "Same-Day Emergency"].map((chip) => (
                <span key={chip} className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary text-primary border border-primary/15">
                  {chip}
                </span>
              ))}
            </div>
          </AnimateIn>
          <AnimateIn delay={240}>
            <div className="flex items-center gap-3">
              <a href="#appointment"
                className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-[#154a42] transition-all duration-300 flex items-center gap-2 whitespace-nowrap text-sm">
                Book an Appointment <ArrowRight size={15} />
              </a>
              <a href="tel:7145410837"
                className="px-6 py-3 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-secondary transition-all duration-300 flex items-center gap-2 whitespace-nowrap text-sm">
                <Phone size={14} /> Call Us Now
              </a>
            </div>
          </AnimateIn>
        </div>
        <div className="relative w-full h-[50vh] md:h-[70vh] bg-secondary">
          <img src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1800&h=900&fit=crop&auto=format"
            alt="Happy patient at Casa Dental" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-background/20 to-transparent" />
          <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl px-6 py-4 flex items-center gap-4 max-w-xs border border-border">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
              <CheckCircle size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Only in Santa Ana</p>
              <p className="text-sm font-semibold text-foreground">Aflac Dental Insurance Accepted</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ────────────────────────────────────── */}
      <section className="bg-primary py-14">
        <div className="px-6 lg:px-[120px]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { stat: "2,000+", label: "Happy Patients Served" },
              { stat: "Aflac & Colonial Life", label: "Accepted — Only Dentist in Santa Ana" },
              { stat: "5-Star", label: "Google & Healthgrades Rating" },
            ].map(({ stat, label }, i) => (
              <AnimateIn key={label} delay={i * 120}>
                <div className="text-center text-white">
                  <p className="text-3xl md:text-4xl mb-1" style={{ fontFamily: serif }}>{stat}</p>
                  <p className="text-white/70 text-sm">{label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section id="services" className="py-24 bg-background">
        <div className="px-6 lg:px-[120px]">
          <AnimateIn>
            <div className="text-center mb-14">
              <SectionLabel>What We Offer</SectionLabel>
              <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: serif }}>Comprehensive Dental Care</h2>
              <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
                From your child's first checkup to a complete smile transformation — we handle it all under one roof.
              </p>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, name, desc }, i) => (
              <AnimateIn key={name} delay={i * 80}>
                <div className="group bg-card rounded-2xl p-7 border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-500 will-change-transform hover:-translate-y-1"
                  style={{ transitionTimingFunction: ease }}>
                  <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                    <Icon size={20} className="text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2" style={{ fontFamily: sans }}>{name}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all duration-300">
                    Learn more <ArrowRight size={14} />
                  </span>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENTO GRID — Digital Ecosystem ──────────────── */}
      <section className="py-24 bg-[#FAF8F5]">
        <div className="px-6 lg:px-[120px]">
          <AnimateIn>
            <div className="text-center mb-14">
              <SectionLabel>Digital Patient Ecosystem</SectionLabel>
              <h2 className="text-4xl md:text-5xl text-foreground mb-4" style={{ fontFamily: serif }}>
                Dentistry, Reimagined for a Connected World
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                From virtual consultations to 3D-printed restorations — experience the future of dental care, today.
              </p>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[240px] md:auto-rows-[260px]">
            {bentoCards.map((card, i) => (
              <BentoCard key={card.title} {...card} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ───────────────────────────────────────── */}
      <section className="py-24 bg-muted">
        <div className="px-6 lg:px-[120px] grid lg:grid-cols-2 gap-16 items-center">
          <AnimateIn>
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-secondary order-2 lg:order-1">
              <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700&h=900&fit=crop&auto=format"
                alt="Friendly dental team at Casa Dental" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
          </AnimateIn>
          <div className="order-1 lg:order-2">
            <AnimateIn>
              <SectionLabel>Why Choose Us</SectionLabel>
              <h2 className="text-4xl md:text-5xl text-foreground mb-6" style={{ fontFamily: serif }}>
                Dentistry That Feels Like Home
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10">
                We built this practice on one belief: every patient deserves honest care, clear answers, and a team that genuinely cares.
              </p>
            </AnimateIn>
            <div className="flex flex-col gap-6">
              {[
                { icon: Shield, title: "Aflac & Colonial Life Accepted", desc: "We are the only dental office in Santa Ana accepting Aflac dental insurance — saving our patients hundreds every year." },
                { icon: Languages, title: "Multilingual Team", desc: "Our staff speaks English and Spanish fluently, so you can always communicate comfortably and confidently." },
                { icon: Zap, title: "Same-Day Emergency Care", desc: "Dental emergencies don't wait for appointments. Call us and we will make room for you the same day." },
              ].map(({ icon: Icon, title, desc }, i) => (
                <AnimateIn key={title} delay={i * 100}>
                  <div className="flex gap-4 group">
                    <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={18} className="text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1" style={{ fontFamily: sans }}>{title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="py-24 bg-secondary">
        <div className="px-6 lg:px-[120px]">
          <AnimateIn>
            <div className="text-center mb-14">
              <SectionLabel>Patient Reviews</SectionLabel>
              <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: serif }}>What Our Patients Say</h2>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, location, source, quote }, i) => (
              <AnimateIn key={name} delay={i * 120}>
                <div className="bg-card rounded-2xl p-8 flex flex-col gap-4 shadow-sm border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
                  style={{ transitionTimingFunction: ease }}>
                  <Stars />
                  <p className="text-foreground leading-relaxed flex-1 text-[0.95rem]">"{quote}"</p>
                  <div className="flex items-end justify-between pt-2 border-t border-border">
                    <div>
                      <p className="font-semibold text-foreground text-sm">{name}</p>
                      <p className="text-muted-foreground text-xs">{location}</p>
                    </div>
                    <span className="text-[10px] font-semibold tracking-wide uppercase text-muted-foreground bg-muted px-2 py-1 rounded-md">{source}</span>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
          <AnimateIn delay={360}>
            <div className="text-center mt-10">
              <a href="https://g.page/r/casadental/review"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                View all Google reviews <ArrowRight size={14} />
              </a>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────────────── */}
      <section id="about" className="py-24 bg-background">
        <div className="px-6 lg:px-[120px]">
          <AnimateIn>
            <div className="text-center mb-14">
              <SectionLabel>Meet the Team</SectionLabel>
              <h2 className="text-4xl md:text-5xl text-foreground mb-4" style={{ fontFamily: serif }}>Experienced, Caring Professionals</h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Our team brings decades of combined experience and a genuine passion for helping every patient feel comfortable.
              </p>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              { name: "Dr. Elena Torres, DDS", title: "Lead Dentist & Founder", bio: "Over 20 years of experience in cosmetic and restorative dentistry. Dr. Torres founded Casa Dental to bring accessible, compassionate care to the Santa Ana community.", photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=480&fit=crop&auto=format" },
              { name: "Dr. Marco Reyes, DMD", title: "Implants & Oral Surgery", bio: "Specialist in dental implants, oral surgery, and Invisalign. Dr. Reyes is known for his gentle technique and clear, step-by-step patient communication.", photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=480&fit=crop&auto=format" },
            ].map(({ name, title, bio, photo }, i) => (
              <AnimateIn key={name} delay={i * 120}>
                <div className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-500 hover:-translate-y-1"
                  style={{ transitionTimingFunction: ease }}>
                  <div className="aspect-[4/3] bg-secondary overflow-hidden">
                    <img src={photo} alt={name} className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      style={{ transitionTimingFunction: ease }} />
                  </div>
                  <div className="p-6">
                    <p className="text-xl text-foreground mb-0.5" style={{ fontFamily: serif }}>{name}</p>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">{title}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">{bio}</p>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className="py-24 bg-muted">
        <div className="px-6 lg:px-[240px]">
          <AnimateIn>
            <div className="text-center mb-14">
              <SectionLabel>Common Questions</SectionLabel>
              <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: serif }}>Frequently Asked Questions</h2>
            </div>
          </AnimateIn>
          <AnimateIn delay={120}>
            <div className="bg-card rounded-2xl px-6 md:px-10 divide-y divide-border shadow-sm border border-border">
              {faqs.map(({ q, a }) => (
                <FaqItem key={q} q={q} a={a} />
              ))}
            </div>
          </AnimateIn>
          <p className="text-center text-muted-foreground text-sm mt-8">
            Still have questions?{" "}
            <a href="tel:7145410837" className="text-primary font-semibold hover:underline">Call us at (714) 541-0837</a>
          </p>
        </div>
      </section>

      {/* ── APPOINTMENT FORM ─────────────────────────────── */}
      <section id="appointment" className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[-20%] right-[-10%] w-[40rem] h-[40rem] rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[30rem] h-[30rem] rounded-full bg-accent/10 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionLabel light>Request an Appointment</SectionLabel>
            <h2 className="text-4xl md:text-5xl text-white mb-4" style={{ fontFamily: serif }}>Book Your Visit Today</h2>
            <p className="text-white/70 text-sm">
              We respond within 1 business hour. Prefer to call?{" "}
              <a href="tel:7145410837" className="text-white font-semibold hover:underline">(714) 541-0837</a>
            </p>
          </div>
          {formSent ? (
            <AnimateIn>
              <div className="bg-white/10 backdrop-blur rounded-2xl p-12 text-center border border-white/10">
                <CheckCircle size={48} className="text-white mx-auto mb-4" />
                <h3 className="text-2xl text-white mb-2" style={{ fontFamily: serif }}>Request Received!</h3>
                <p className="text-white/70 text-sm">We will reach out within 1 business hour to confirm your appointment.</p>
              </div>
            </AnimateIn>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur rounded-2xl p-8 md:p-10 flex flex-col gap-5 border border-white/10">
              <input type="text" name="_honey" className="hidden" tabIndex={-1} aria-hidden />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/80 text-xs font-semibold uppercase tracking-wide">Full Name *</label>
                  <input required type="text" placeholder="Maria Gonzalez"
                    className="rounded-lg px-4 py-3 bg-white/15 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 text-sm transition-all duration-300" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/80 text-xs font-semibold uppercase tracking-wide">Phone Number *</label>
                  <input required type="tel" placeholder="(714) 000-0000"
                    className="rounded-lg px-4 py-3 bg-white/15 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 text-sm transition-all duration-300" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-white/80 text-xs font-semibold uppercase tracking-wide">Email Address</label>
                <input type="email" placeholder="you@example.com"
                  className="rounded-lg px-4 py-3 bg-white/15 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 text-sm transition-all duration-300" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/80 text-xs font-semibold uppercase tracking-wide">Preferred Service</label>
                  <select className="rounded-lg px-4 py-3 bg-white/15 border border-white/20 text-white focus:outline-none focus:border-white/60 text-sm transition-all duration-300 appearance-none">
                    <option value="" className="text-foreground">Select a service</option>
                    <option className="text-foreground">General Cleaning / Checkup</option>
                    <option className="text-foreground">Dental Implants</option>
                    <option className="text-foreground">Teeth Whitening</option>
                    <option className="text-foreground">Invisalign / Braces</option>
                    <option className="text-foreground">Veneers / Crowns</option>
                    <option className="text-foreground">Emergency Care</option>
                    <option className="text-foreground">Pediatric Dentistry</option>
                    <option className="text-foreground">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-white/80 text-xs font-semibold uppercase tracking-wide">Preferred Date</label>
                  <input type="date" className="rounded-lg px-4 py-3 bg-white/15 border border-white/20 text-white focus:outline-none focus:border-white/60 text-sm transition-all duration-300"
                    min={new Date().toISOString().split("T")[0]} />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-white/80 text-xs font-semibold uppercase tracking-wide">
                  Notes / Questions <span className="normal-case font-normal text-white/40">(optional)</span>
                </label>
                <textarea rows={3} placeholder="Anything we should know before your visit..."
                  className="rounded-lg px-4 py-3 bg-white/15 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 text-sm transition-all duration-300 resize-none" />
              </div>
              <button type="submit"
                className="mt-2 w-full py-4 rounded-xl bg-accent text-accent-foreground font-semibold text-base hover:bg-[#b07e2f] transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3">
                Request My Appointment <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* ── HOURS & LOCATION ─────────────────────────────── */}
      <section id="contact" className="py-24 bg-background">
        <div className="px-6 lg:px-[120px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <AnimateIn>
            <div>
              <SectionLabel>Hours &amp; Location</SectionLabel>
              <h2 className="text-4xl text-foreground mb-8" style={{ fontFamily: serif }}>Visit Us in Santa Ana</h2>
              <div className="flex flex-col gap-1 mb-8">
                {hours.map(({ day, time, note }, i) => {
                  const isToday = dayOrder[todayIndex] === i;
                  return (
                    <div key={day}
                      className={`flex items-center justify-between py-3 px-4 rounded-lg text-sm transition-all duration-200 ${isToday ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
                      <span className={`font-medium ${isToday ? "text-primary-foreground" : "text-foreground"}`}>
                        {day}
                        {isToday && <span className="ml-2 text-[10px] font-bold uppercase tracking-wider bg-white/20 px-1.5 py-0.5 rounded">Today</span>}
                      </span>
                      <span className={isToday ? "text-primary-foreground/80" : "text-muted-foreground"}>
                        {time}
                        {note && <span className={`ml-2 text-[11px] ${isToday ? "text-primary-foreground/60" : "text-muted-foreground/70"}`}>({note})</span>}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-col gap-4">
                <a href="https://maps.google.com/?q=1334+W+1st+St+Santa+Ana+CA+92703" target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <MapPin size={16} className="shrink-0 mt-0.5 text-primary" />
                  1334 W 1st St, Santa Ana, CA 92703
                </a>
                <a href="tel:7145410837" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Phone size={16} className="text-primary" /> (714) 541-0837
                </a>
                <a href="sms:7145410837" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <MessageSquare size={16} className="text-primary" /> Text us at (714) 541-0837
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Clock size={16} className="text-primary" /> Same-day emergency appointments available
                </div>
              </div>
            </div>
          </AnimateIn>
          <AnimateIn delay={120}>
            <div className="rounded-2xl overflow-hidden border border-border aspect-square bg-secondary">
              <iframe title="Casa Dental of Santa Ana location" width="100%" height="100%"
                style={{ border: 0, display: "block" }} loading="lazy" allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3313.3!2d-117.8867!3d33.7462!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcd7b9d3e2b3b3%3A0x0!2s1334+W+1st+St%2C+Santa+Ana%2C+CA+92703!5e0!3m2!1sen!2sus!4v1" />
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="bg-[#111C1A] text-white/70 pt-16 pb-8">
        <div className="px-6 lg:px-[120px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
            <div className="lg:col-span-2">
              <img src="https://casadentalsantaana.com/wp-content/uploads/Casa-Dental-of-Santa-Ana-Logo.png"
                alt="Casa Dental of Santa Ana" className="h-14 w-auto object-contain mb-4 brightness-0 invert" />
              <p className="text-sm leading-relaxed max-w-xs mb-6">
                Honest, affordable dental care for the whole family. Serving Santa Ana, CA for over 15 years.
              </p>
              <div className="flex items-center gap-4">
                <a href="https://g.page/casadental" target="_blank" rel="noopener noreferrer" aria-label="Google Reviews"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Star size={15} className="text-white/70" />
                </a>
                <a href="https://yelp.com/biz/casa-dental" target="_blank" rel="noopener noreferrer" aria-label="Yelp"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110 text-white/70 text-xs font-bold">
                  Yp
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110">
                  <Youtube size={15} className="text-white/70" />
                </a>
              </div>
            </div>
            <div>
              <p className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Services</p>
              <ul className="flex flex-col gap-2 text-sm">
                {["Dental Implants", "Teeth Whitening", "Invisalign", "Veneers & Crowns", "Emergency Care", "Pediatric Dentistry"].map((s) => (
                  <li key={s}><a href="#services" className="hover:text-white transition-colors">{s}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Patient Info</p>
              <ul className="flex flex-col gap-2 text-sm">
                {["New Patients", "Insurance & Billing", "Financing Options", "Patient Education", "Emergency Care"].map((s) => (
                  <li key={s}><a href="#" className="hover:text-white transition-colors">{s}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white text-xs font-semibold uppercase tracking-widest mb-4">Contact</p>
              <ul className="flex flex-col gap-2 text-sm mb-6">
                <li>1334 W 1st St</li>
                <li>Santa Ana, CA 92703</li>
                <li><a href="tel:7145410837" className="hover:text-white transition-colors">(714) 541-0837</a></li>
              </ul>
              <div className="flex items-center gap-1 bg-white/10 rounded-lg p-1 w-fit">
                {(["EN", "ES"] as const).map((l) => (
                  <button key={l} onClick={() => setLang(l)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${lang === l ? "bg-white text-[#111C1A]" : "text-white/60 hover:text-white"}`}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <p>&copy; {new Date().getFullYear()} Casa Dental of Santa Ana. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white/70 transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white/70 transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
