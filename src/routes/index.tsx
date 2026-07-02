import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, useMotionValue, animate, type Variants } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Play,
  Film,
  Music2,
  Shirt,
  Palette,
  Cpu,
  Gamepad2,
  Plane,
  Camera,
  Star,
  Mail,
  MapPin,
  Phone,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Menu,
  X,
  Award,
  GraduationCap,
  Users,
  Calendar,
  Handshake,
  Coins,
} from "lucide-react";
import { ShoppingBag, Heart, Upload, Wallet, Globe2, BadgeCheck, Search, TrendingUp } from "lucide-react";
import heroCreative from "@/assets/hero-creative.jpg";
import lagosSkyline from "@/assets/lagos-skyline.jpg";
import adirePattern from "@/assets/adire-pattern.jpg";
import musicianImg from "@/assets/musician.jpg";
import filmImg from "@/assets/film.jpg";
import techImg from "@/assets/tech.jpg";
import festivalImg from "@/assets/festival.jpg";
import fashionImg from "@/assets/fashion.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orange Economy Nigeria — Unlocking Nigeria's Creative Future" },
      { name: "description", content: "Empowering creators, innovators, entrepreneurs, and cultural leaders to transform Nigerian creativity into global economic opportunity." },
      { property: "og:title", content: "Orange Economy Nigeria" },
      { property: "og:description", content: "The national platform powering Nigeria's creative, cultural, and digital economy." },
    ],
  }),
  component: Index,
});

/* ───────────────────────── helpers ───────────────────────── */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

function Counter({ to, suffix = "", duration = 2 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.floor(v)),
    });
    return controls.stop;
  }, [inView, to, duration, mv]);
  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ───────────────────────── nav ───────────────────────── */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Creative Sectors", "#sectors"],
    ["Impact", "#impact"],
    ["Opportunities", "https://orangelinkedin.vercel.app/initiatives"],
    ["Partners", "#partners"],
    ["Contact", "#contact"],
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-full px-4 sm:px-6 py-3 transition-all duration-500 ${
            scrolled ? "glass shadow-card" : "bg-transparent"
          }`}
        >
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-sunrise shadow-glow">
              <span className="absolute inset-0 rounded-xl bg-gradient-mesh opacity-50 blur-md group-hover:opacity-80 transition" />
              <Sparkles className="relative h-4.5 w-4.5 text-white" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-ink">
              Orange<span className="text-primary">Economy</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium text-ink-soft hover:text-primary transition relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://orangelinkedin.vercel.app"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-soft hover:bg-primary transition-all group"
            >
              Join the Movement
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full glass"
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-2 glass rounded-3xl p-5 flex flex-col gap-1"
          >
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-ink hover:bg-primary/10 hover:text-primary"
              >
                {label}
              </a>
            ))}
            <a
              href="https://orangelinkedin.vercel.app"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white"
            >
              Join the Movement <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section id="home" ref={ref} className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* aurora background */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 -z-10 bg-gradient-aurora" />
      <div className="absolute inset-0 -z-10 noise opacity-[0.35] mix-blend-overlay" />
      <div className="absolute top-1/4 -left-32 -z-10 h-96 w-96 rounded-full bg-primary/40 blur-3xl animate-float-slow" />
      <div className="absolute top-1/2 -right-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent-warm/40 blur-3xl animate-float" />
      <div className="absolute bottom-0 left-1/3 -z-10 h-72 w-72 rounded-full bg-green-deep/25 blur-3xl animate-float-slow" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center"
        >
          <div className="lg:col-span-7 space-y-7">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs sm:text-sm font-medium text-ink-soft shadow-card">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Nigeria's Creative Economy Movement · 2026
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="font-display text-[2.6rem] sm:text-6xl lg:text-7xl xl:text-[5.4rem] leading-[0.95] font-bold text-ink"
            >
              Unlocking{" "}
              <span className="relative inline-block">
                <span className="text-gradient-sunrise italic">Nigeria's</span>
                <svg
                  viewBox="0 0 300 12"
                  className="absolute -bottom-2 left-0 w-full h-3"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8 Q 75 2, 150 6 T 298 5"
                    stroke="url(#g)"
                    strokeWidth="3"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="g" x1="0" x2="1">
                      <stop offset="0" stopColor="#F97316" />
                      <stop offset="1" stopColor="#15803D" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <br />
              Creative Future.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-xl text-lg text-ink-soft leading-relaxed"
            >
              Empowering creators, innovators, entrepreneurs, and cultural leaders to transform
              Nigerian creativity into <span className="text-ink font-medium">economic opportunity</span>{" "}
              — across film, music, fashion, art, tech, and beyond.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
              <a
                href="https://orangelinkedin.vercel.app/initiatives"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white shadow-soft hover:shadow-glow hover:bg-primary transition-all"
              >
                Explore Opportunities
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </a>
              <a
                href="#about"
                className="group inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-semibold text-ink shadow-card hover:bg-white transition-all"
              >
                <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
                  <Play className="h-3 w-3 fill-white" />
                </span>
                Learn More
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-border/70"
            >
              {[
                { v: 500, s: "+", l: "Creative Businesses" },
                { v: 50, s: "K+", l: "Young Creatives" },
                { v: 36, s: "", l: "States Reached" },
              ].map((it) => (
                <div key={it.l}>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-ink">
                    <Counter to={it.v} suffix={it.s} />
                  </div>
                  <div className="text-xs sm:text-sm text-ink-soft mt-1">{it.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* bento collage */}
          <motion.div
            variants={fadeUp}
            style={{ y: yImg }}
            className="lg:col-span-5 relative h-[520px] sm:h-[600px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 right-0 w-[68%] h-[68%] rounded-3xl overflow-hidden shadow-glow"
            >
              <img
                src={heroCreative}
                alt="Nigerian creative in Ankara"
                width={1280}
                height={1600}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute bottom-12 left-0 w-[55%] h-[42%] rounded-3xl overflow-hidden shadow-card animate-float-slow"
            >
              <img src={festivalImg} alt="Cultural festival" loading="lazy" className="h-full w-full object-cover" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="absolute bottom-0 right-6 w-[44%] h-[30%] rounded-2xl overflow-hidden shadow-card animate-float"
            >
              <img src={adirePattern} alt="Adire pattern" loading="lazy" className="h-full w-full object-cover" />
            </motion.div>

            {/* floating glass chip */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="absolute top-8 left-0 glass rounded-2xl px-4 py-3 shadow-soft animate-float"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 rounded-xl bg-gradient-sunrise flex items-center justify-center animate-pulse-ring">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-ink-soft">Live now</div>
                  <div className="text-sm font-semibold text-ink">12 new grants open</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── trusted by marquee ───────────────────────── */

function TrustedBy() {
  const partners = [
    "Federal Ministry of Art & Culture",
    "UNESCO Nigeria",
    "Bank of Industry",
    "Nollywood Studios",
    "Lagos State",
    "African Export-Import Bank",
    "British Council",
    "Mastercard Foundation",
  ];
  const loop = [...partners, ...partners];

  return (
    <section className="py-16 border-y border-border bg-cream/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold tracking-[0.25em] uppercase text-ink-soft mb-8">
          Trusted by Nigeria's Cultural & Economic Leaders
        </p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-cream to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-cream to-transparent z-10" />
          <div className="flex gap-12 animate-marquee w-max">
            {loop.map((p, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-base sm:text-lg font-display font-semibold text-ink-soft/70 whitespace-nowrap hover:text-primary transition"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── about ───────────────────────── */

function About() {
  return (
    <section id="about" className="relative py-24 lg:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-glow aspect-[4/5]">
              <img src={lagosSkyline} alt="Lagos skyline" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="font-display text-2xl font-bold">Lagos, Nigeria</div>
                <div className="text-sm text-white/80">The cultural capital of Africa</div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 glass rounded-2xl p-5 shadow-card max-w-[200px] animate-float">
              <div className="text-3xl font-display font-bold text-primary">$4.2B</div>
              <div className="text-xs text-ink-soft mt-1">
                Annual creative-economy contribution to Nigeria's GDP
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="lg:col-span-7 space-y-7"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" /> About the Orange Economy
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-[1.05]">
              Where <span className="italic text-gradient-sunrise">culture</span> meets <br />
              capital, and creativity <br />
              becomes currency.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-ink-soft leading-relaxed max-w-2xl">
              The Orange Economy is the global movement turning creative industries — film, music,
              design, fashion, art, gaming, and digital innovation — into engines of jobs, exports,
              and identity. Nigeria leads Africa's chapter.
            </motion.p>

            <motion.div variants={stagger} className="grid sm:grid-cols-2 gap-4 pt-2">
              {[
                { t: "Cultural Power", d: "Heritage transformed into world-class brands and storytelling." },
                { t: "Economic Engine", d: "Creative industries fueling jobs, exports, and GDP growth." },
                { t: "Youth Pipeline", d: "Equipping a generation to lead Africa's creative future." },
                { t: "Global Stage", d: "Nigerian voices, products, and ideas reaching every continent." },
              ].map((c) => (
                <motion.div
                  key={c.t}
                  variants={fadeUp}
                  className="group rounded-2xl border border-border bg-white p-5 hover:shadow-card hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-center gap-2 font-display text-lg font-bold text-ink">
                    <span className="h-2 w-2 rounded-full bg-primary group-hover:scale-150 transition" />
                    {c.t}
                  </div>
                  <p className="text-sm text-ink-soft mt-2 leading-relaxed">{c.d}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── creative sectors (editorial index) ───────────────────────── */

const sectors = [
  { icon: Palette,  title: "Arts & Design",      works: "1,284", desc: "Originals, prints, sculpture from Nigeria's contemporary scene.", img: adirePattern, hot: true },
  { icon: Film,     title: "Film & Nollywood",   works: "412",   desc: "Licensing, shorts, scripts and behind-the-scenes archives.",     img: filmImg },
  { icon: Music2,   title: "Music & Afrobeats",  works: "3,910", desc: "Beats, stems, sample packs and exclusive releases.",             img: musicianImg },
  { icon: Shirt,    title: "Fashion & Textiles", works: "986",   desc: "Limited drops, couture pieces, Ankara & Adire by designers.",    img: fashionImg },
  { icon: Camera,   title: "Photography",        works: "2,041", desc: "Editorial, documentary and fine-art prints by Nigerian lenses.", img: festivalImg },
  { icon: Cpu,      title: "Digital & 3D",       works: "548",   desc: "NFTs, generative art, brand kits and game-ready assets.",        img: techImg },
  { icon: Gamepad2, title: "Gaming & XR",        works: "112",   desc: "African worlds, characters and IP — natively built." },
  { icon: Plane,    title: "Cultural Tourism",   works: "Live",  desc: "Festival passes, experiences and curator-led tours." },
];

function Sectors() {
  const [active, setActive] = useState(0);
  const current = sectors[active];
  const ActiveIcon = current.icon;
  return (
    <section id="sectors" className="relative py-24 lg:py-36 bg-ink overflow-hidden">
      <div className="absolute inset-0 noise opacity-30" />
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-[28rem] w-[28rem] rounded-full bg-green-deep/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-semibold uppercase tracking-wider text-accent-warm">
              <Sparkles className="h-3.5 w-3.5" /> Creative Sectors
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05]">
              A marketplace for <br />
              <span className="text-gradient-sunrise italic">Nigerian creativity.</span>
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-white/70">
            Browse by category. Every sector is a storefront — creators upload work, the world discovers and buys.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* category index */}
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="lg:col-span-5 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm divide-y divide-white/10 overflow-hidden"
          >
            {sectors.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              return (
                <motion.li key={s.title} variants={fadeUp}>
                  <button
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`w-full text-left flex items-center gap-5 px-5 sm:px-7 py-5 transition-colors ${isActive ? "bg-gradient-to-r from-primary/20 to-transparent" : "hover:bg-white/[0.04]"}`}
                  >
                    <span className="font-mono text-xs text-white/40 w-6 shrink-0">{(i + 1).toString().padStart(2, "0")}</span>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition ${isActive ? "bg-gradient-sunrise shadow-glow" : "bg-white/5"}`}>
                      <Icon className={`h-5 w-5 ${isActive ? "text-white" : "text-white/70"}`} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className={`font-display text-xl sm:text-2xl font-bold truncate ${isActive ? "text-white" : "text-white/85"}`}>{s.title}</span>
                        {s.hot && (
                          <span className="text-[9px] font-bold uppercase tracking-widest text-accent-warm bg-accent-warm/15 px-2 py-0.5 rounded-full">Hot</span>
                        )}
                      </span>
                      <span className="block text-xs text-white/55 mt-0.5">{s.works} works available</span>
                    </span>
                    <ArrowRight className={`h-4 w-4 shrink-0 transition ${isActive ? "text-accent-warm translate-x-1" : "text-white/30"}`} />
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* preview panel */}
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-white/10 min-h-[420px] lg:min-h-[560px]"
          >
            {current.img ? (
              <img src={current.img} alt={current.title} className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
            )}
            <div className="absolute inset-0 bg-gradient-to-tr from-ink via-ink/55 to-transparent" />
            <div className="relative h-full flex flex-col justify-between p-7 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full glass-dark px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-white/80">
                  <ActiveIcon className="h-3.5 w-3.5 text-accent-warm" /> {current.title}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-white/60">
                  {current.works} works
                </span>
              </div>
              <div className="max-w-lg">
                <div className="font-display text-3xl sm:text-5xl font-bold text-white leading-[1.05]">
                  {current.title}
                </div>
                <p className="mt-4 text-white/75 text-base sm:text-lg leading-relaxed">{current.desc}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="https://orangelinkedin.vercel.app/marketplace" className="group inline-flex items-center gap-2 rounded-full bg-gradient-sunrise px-5 py-3 text-sm font-bold text-white shadow-glow">
                    Browse storefront <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
                  </a>
                  <a href="https://orangelinkedin.vercel.app/marketplace" className="inline-flex items-center gap-2 rounded-full glass-dark px-5 py-3 text-sm font-semibold text-white">
                    <Upload className="h-3.5 w-3.5" /> Sell here
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── impact ───────────────────────── */

function Impact() {
  const metrics = [
    { v: 500, s: "+", l: "Creative Businesses Supported", c: "from-primary to-orange-glow" },
    { v: 50000, s: "+", l: "Young Creatives Reached", c: "from-orange-glow to-accent-warm" },
    { v: 36, s: "", l: "States Connected", c: "from-green-deep to-primary" },
    { v: 100, s: "+", l: "Strategic Partnerships", c: "from-ink to-primary" },
  ];
  return (
    <section id="impact" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-green-deep/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-green-deep">
            <Sparkles className="h-3.5 w-3.5" /> National Impact
          </motion.div>
          <motion.h2 variants={fadeUp} className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-[1.05]">
            Numbers that tell a <span className="italic text-gradient-sunrise">story</span>.
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {metrics.map((m) => (
            <motion.div
              key={m.l}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="relative overflow-hidden rounded-3xl border border-border bg-white p-7 shadow-card group"
            >
              <div className={`absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br ${m.c} opacity-20 blur-2xl group-hover:opacity-40 transition`} />
              <div className="relative">
                <div className="font-display text-5xl sm:text-6xl font-bold text-ink leading-none">
                  <Counter to={m.v} suffix={m.s} duration={2.4} />
                </div>
                <div className="mt-4 text-sm text-ink-soft leading-relaxed">{m.l}</div>
                <div className="mt-5 h-1 w-12 rounded-full bg-gradient-sunrise group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── featured drops (marketplace) ───────────────────────── */

type Drop = {
  img: string;
  title: string;
  creator: string;
  city: string;
  category: string;
  price: string;
  edition?: string;
  span?: string;
  tall?: boolean;
};

const drops: Drop[] = [
  { img: adirePattern, title: "Adire Series · No. 07",   creator: "Folake Adesina",   city: "Abeokuta", category: "Textile · Original", price: "₦480,000", edition: "1 of 1",   span: "lg:col-span-6 lg:row-span-2", tall: true },
  { img: musicianImg,  title: "Afro House Vol. II",      creator: "Studio Lagos",     city: "Lagos",    category: "Sample Pack",         price: "₦12,500",  edition: "Open",     span: "lg:col-span-3" },
  { img: fashionImg,   title: "Ankara Couture Drop",     creator: "ÀMÁKÀ",            city: "Lagos",    category: "Fashion · Limited",   price: "₦220,000", edition: "12 left",  span: "lg:col-span-3" },
  { img: festivalImg,  title: "Eyo Masquerade · Print",  creator: "Tunde Ojo",        city: "Lagos",    category: "Photography · Print", price: "₦95,000",  edition: "Edition of 25", span: "lg:col-span-4" },
  { img: filmImg,      title: "Lagos Noir · Short Film", creator: "Bakare Films",     city: "Lagos",    category: "Film · License",      price: "₦750,000", edition: "Commercial",span: "lg:col-span-3" },
  { img: techImg,      title: "Yoruba Glyphs · 3D Pack", creator: "Pixel Aso",        city: "Ibadan",   category: "Digital · 3D",        price: "₦38,000",  edition: "Open",     span: "lg:col-span-2" },
];

function Cultural() {
  return (
    <section className="relative py-24 lg:py-36 bg-cream overflow-hidden">
      <div className="absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <ShoppingBag className="h-3.5 w-3.5" /> Featured Drops
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-5 font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-ink leading-[0.98]">
              This week on the <br />
              <span className="italic text-gradient-sunrise">marketplace.</span>
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 rounded-full bg-white border border-border px-4 py-2.5 text-sm text-ink-soft shadow-card">
              <Search className="h-4 w-4 text-primary" />
              <span>Search 9,300+ original works</span>
            </div>
            <a href="https://orangelinkedin.vercel.app/marketplace" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary transition">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-9 auto-rows-[15rem] sm:auto-rows-[17rem] gap-4"
        >
          {drops.map((d, i) => (
            <motion.article
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className={`group relative overflow-hidden rounded-3xl bg-white shadow-card border border-border ${d.span || ""}`}
            >
              <div className="absolute inset-0">
                <img src={d.img} alt={d.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out" />
                <div className={`absolute inset-0 ${d.tall ? "bg-gradient-to-t from-ink via-ink/40 to-transparent" : "bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"}`} />
              </div>

              {/* top row */}
              <div className="relative flex items-start justify-between p-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {d.category}
                </span>
                <button className="grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur text-ink hover:bg-primary hover:text-white transition shadow-soft" aria-label="Save">
                  <Heart className="h-4 w-4" />
                </button>
              </div>

              {/* bottom card */}
              <div className="absolute left-3 right-3 bottom-3">
                <div className="rounded-2xl bg-white/95 backdrop-blur p-4 shadow-soft border border-white">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-display text-base sm:text-lg font-bold text-ink leading-tight truncate">{d.title}</div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-soft min-w-0">
                        <BadgeCheck className="h-3 w-3 text-primary shrink-0" />
                        <span className="truncate">{d.creator}</span>
                        <span className="text-ink-soft/50">·</span>
                        <span className="truncate">{d.city}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display text-base sm:text-lg font-bold text-ink leading-none">{d.price}</div>
                      {d.edition && <div className="text-[10px] uppercase tracking-widest text-ink-soft mt-1">{d.edition}</div>}
                    </div>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <a href="https://orangelinkedin.vercel.app/marketplace" className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs font-bold text-white hover:bg-primary transition">
                      <ShoppingBag className="h-3 w-3" /> Buy now
                    </a>
                    <a href="https://orangelinkedin.vercel.app/marketplace" className="inline-flex items-center justify-center rounded-full bg-cream px-3 py-2 text-xs font-bold text-ink hover:bg-primary/10 transition">
                      Details
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── testimonials ───────────────────────── */

const stories = [
  {
    quote: "Orange Economy Nigeria unlocked the funding and global network that took my label from a Lagos atelier to Paris Fashion Week.",
    name: "Adaeze Okonkwo",
    role: "Founder, ÀMÁKÀ Couture",
    img: fashionImg,
  },
  {
    quote: "We went from a 3-person production crew to releasing two films on a global streamer. This is what infrastructure for creatives looks like.",
    name: "Tunde Bakare",
    role: "Filmmaker, Lagos",
    img: filmImg,
  },
  {
    quote: "The mentorship, the grants, the rooms we got pulled into — this changed our trajectory entirely. African tech meets African culture.",
    name: "Kemi Adekola",
    role: "Co-founder, SoundLagos",
    img: musicianImg,
  },
];

function Stories() {
  return (
    <section className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Star className="h-3.5 w-3.5" /> Success Stories
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-[1.05]">
              Voices shaping the <span className="italic text-gradient-sunrise">new Nigeria</span>.
            </motion.h2>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5"
        >
          {stories.map((s, i) => (
            <motion.figure
              key={i}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className={`relative overflow-hidden rounded-3xl p-7 shadow-card border ${
                i === 1
                  ? "bg-ink border-white/10 text-white"
                  : "glass border-white/60 text-ink"
              }`}
            >
              <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-primary/30 blur-2xl" />
              <div className="relative">
                <div className="text-6xl font-display leading-none text-primary">"</div>
                <blockquote className={`mt-2 text-base sm:text-lg leading-relaxed ${i === 1 ? "text-white/90" : "text-ink"}`}>
                  {s.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <img src={s.img} alt={s.name} loading="lazy" className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/40" />
                  <div>
                    <div className={`font-semibold ${i === 1 ? "text-white" : "text-ink"}`}>{s.name}</div>
                    <div className={`text-xs ${i === 1 ? "text-white/60" : "text-ink-soft"}`}>{s.role}</div>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── opportunities (creators × collectors) ───────────────────────── */

const creatorPerks = [
  { icon: Upload,        title: "Publish your work",   desc: "List art, music, photography, film & fashion in minutes." },
  { icon: Wallet,        title: "Get paid, instantly", desc: "Naira & USD payouts. Keep up to 92% per sale." },
  { icon: Coins,         title: "Grants & funding",    desc: "₦500K–₦25M non-dilutive capital for serious creators." },
  { icon: GraduationCap, title: "Masterclasses",       desc: "Production, branding & global trade — cohort-based." },
];

const collectorPerks = [
  { icon: ShoppingBag, title: "Buy original work",      desc: "Verified Nigerian originals, prints, drops & licenses." },
  { icon: BadgeCheck,  title: "Authenticity guaranteed",desc: "Every piece signed, traceable to its creator." },
  { icon: Globe2,      title: "Worldwide shipping",     desc: "Insured delivery from Lagos to London to LA." },
  { icon: TrendingUp,  title: "Invest & commission",    desc: "Back rising names. Commission custom work directly." },
];

function Opportunities() {
  return (
    <section id="opportunities" className="relative py-24 lg:py-36 bg-cream/70 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[40rem] w-[40rem] rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Opportunities
          </motion.div>
          <motion.h2 variants={fadeUp} className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-[1.05]">
            Two sides of the <br />
            <span className="italic text-gradient-sunrise">same economy</span>.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg text-ink-soft">
            Whether you make it or buy it, OrangeEconomy is built for you.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* For Creators */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] bg-ink text-white p-8 sm:p-10 shadow-glow"
          >
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/45 blur-3xl" />
            <div className="absolute inset-0 noise opacity-20 mix-blend-overlay" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full glass-dark px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-accent-warm">
                  <Upload className="h-3.5 w-3.5" /> For Creators
                </span>
                <span className="font-mono text-xs text-white/50">01 / 02</span>
              </div>
              <h3 className="mt-6 font-display text-4xl sm:text-5xl font-bold leading-[1.02]">
                Sell your work to <br />
                <span className="text-gradient-sunrise italic">the world.</span>
              </h3>
              <p className="mt-4 text-white/70 max-w-md">
                Upload once. Reach collectors, brands, studios and labels across 60+ countries.
              </p>

              <ul className="mt-8 space-y-px rounded-2xl overflow-hidden bg-white/5">
                {creatorPerks.map((p) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.title} className="flex items-start gap-4 p-4 bg-ink/40 hover:bg-white/5 transition">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-sunrise shadow-glow">
                        <Icon className="h-4.5 w-4.5 text-white" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-base font-bold text-white">{p.title}</div>
                        <div className="text-sm text-white/65">{p.desc}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <a href="https://orangelinkedin.vercel.app/marketplace" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-sunrise px-6 py-3.5 text-sm font-bold text-white shadow-glow hover:scale-[1.02] transition">
                Start selling <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* For Collectors */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2rem] bg-white border border-border p-8 sm:p-10 shadow-card"
          >
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-green-deep/15 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-green-deep/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-green-deep">
                  <ShoppingBag className="h-3.5 w-3.5" /> For Collectors
                </span>
                <span className="font-mono text-xs text-ink-soft/60">02 / 02</span>
              </div>
              <h3 className="mt-6 font-display text-4xl sm:text-5xl font-bold text-ink leading-[1.02]">
                Discover & own <br />
                <span className="italic text-gradient-sunrise">Nigeria's best.</span>
              </h3>
              <p className="mt-4 text-ink-soft max-w-md">
                Curated originals, limited editions and licenses from verified Nigerian creators.
              </p>

              <ul className="mt-8 grid sm:grid-cols-2 gap-3">
                {collectorPerks.map((p) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.title} className="group rounded-2xl border border-border bg-cream/50 p-4 hover:bg-white hover:shadow-soft hover:-translate-y-0.5 transition-all">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white group-hover:bg-primary transition">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div className="mt-3 font-display text-base font-bold text-ink">{p.title}</div>
                      <div className="text-sm text-ink-soft mt-1 leading-relaxed">{p.desc}</div>
                    </li>
                  );
                })}
              </ul>

              <a href="https://orangelinkedin.vercel.app/marketplace" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white shadow-soft hover:bg-primary transition">
                Browse marketplace <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── partners ───────────────────────── */

function Partners() {
  const partners = [
    "UNESCO", "Mastercard Foundation", "Bank of Industry", "British Council",
    "African Export-Import Bank", "Lagos State", "Ford Foundation", "Google for Startups",
    "Netflix", "Meta", "Spotify", "Heritage Bank",
  ];
  return (
    <section id="partners" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-green-deep/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-green-deep">
              <Handshake className="h-3.5 w-3.5" /> Our Coalition
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-[1.05]">
              A coalition powering <br />Nigeria's <span className="italic text-gradient-sunrise">creative future</span>.
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="max-w-sm text-ink-soft">
            Public institutions, global foundations, banks, and platforms — aligned around one creative agenda.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px rounded-3xl overflow-hidden bg-border border border-border shadow-card"
        >
          {partners.map((p) => (
            <motion.div
              key={p}
              variants={fadeUp}
              className="group relative overflow-hidden bg-white px-5 py-10 flex items-center justify-center text-center font-display font-semibold text-ink-soft hover:text-primary transition"
            >
              <span className="absolute inset-0 bg-gradient-sunrise opacity-0 group-hover:opacity-[0.08] transition" />
              <span className="relative text-sm sm:text-base tracking-tight">{p}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── pillars (value chain) ───────────────────────── */

const pillars = [
  { n: "01", title: "Create",    desc: "Studios, residencies, and capital for original IP — from screenplay to sample pack.", points: ["Production grants", "Artist residencies", "IP & rights advisory"] },
  { n: "02", title: "Produce",   desc: "Infrastructure that turns ideas into finished work — at festival, broadcast, and retail standard.",       points: ["Studio access", "Post-production credits", "Manufacturing partners"] },
  { n: "03", title: "Distribute",desc: "Routes to market across streaming, retail, gallery, and export channels — local and global.",            points: ["Streaming partnerships", "Export desk", "Retail placements"] },
  { n: "04", title: "Amplify",   desc: "Audiences, capital, and policy — moving Nigerian creative work to the centre of the global conversation.", points: ["PR & press", "Festival circuits", "Policy advocacy"] },
];

function Pillars() {
  return (
    <section className="relative py-24 lg:py-36 bg-cream/60 overflow-hidden">
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 items-end"
        >
          <div className="lg:col-span-7">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full bg-green-deep/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-green-deep">
              <Sparkles className="h-3.5 w-3.5" /> The Value Chain
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-ink leading-[1.02]">
              Four pillars. <br />
              One <span className="italic text-gradient-sunrise">creative pipeline</span>.
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="lg:col-span-5 text-lg text-ink-soft leading-relaxed">
            We back Nigerian creativity at every stage of the value chain — from the first idea in a studio in Aba to a film premiere in Cannes.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden bg-border border border-border shadow-card"
        >
          {pillars.map((p, i) => (
            <motion.div
              key={p.n}
              variants={fadeUp}
              className={`group relative p-8 lg:p-10 bg-white hover:bg-ink transition-colors duration-500 ${i === 1 ? "lg:-mt-0" : ""}`}
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-5xl font-bold text-primary/30 group-hover:text-primary transition-colors">{p.n}</span>
                <ArrowRight className="h-5 w-5 text-ink-soft group-hover:text-primary group-hover:translate-x-1 transition" />
              </div>
              <h3 className="mt-10 font-display text-3xl font-bold text-ink group-hover:text-white transition-colors">{p.title}</h3>
              <p className="mt-3 text-sm text-ink-soft group-hover:text-white/70 leading-relaxed transition-colors min-h-[5rem]">{p.desc}</p>
              <ul className="mt-6 space-y-2 pt-6 border-t border-border group-hover:border-white/10 transition-colors">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2 text-xs font-medium text-ink group-hover:text-white/85 transition-colors">
                    <span className="h-1 w-1 rounded-full bg-primary" /> {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ───────────────────────── final CTA ───────────────────────── */

function FinalCTA() {
  return (
    <section id="cta" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink shadow-glow">
          <img src={heroCreative} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/85 to-primary/40" />
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-primary/40 blur-3xl animate-float-slow" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-green-deep/40 blur-3xl animate-float" />
          <div className="absolute inset-0 noise opacity-30 mix-blend-overlay" />

          <div className="relative px-6 sm:px-12 lg:px-20 py-20 lg:py-28 text-center">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-4xl mx-auto"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-semibold uppercase tracking-wider text-accent-warm">
                <Sparkles className="h-3.5 w-3.5" /> Apply for 2026 Cohort
              </motion.div>
              <motion.h2 variants={fadeUp} className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.02]">
                Shape the future of <br />
                Nigeria's <span className="text-gradient-sunrise italic">creative economy.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-6 text-lg text-white/75 max-w-2xl mx-auto">
                Whether you create, fund, mentor, or amplify — there's a seat at this table.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-center gap-3">
                <a
                  href="https://orangelinkedin.vercel.app/initiatives"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-sunrise px-7 py-4 text-sm font-bold text-white shadow-glow hover:scale-[1.03] transition-transform"
                >
                  Apply Now <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full glass-dark px-7 py-4 text-sm font-bold text-white hover:bg-white/15 transition"
                >
                  Partner With Us
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── footer ───────────────────────── */

function Footer() {
  return (
    <footer id="contact" className="relative bg-ink text-white pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 noise opacity-20" />
      <div className="absolute top-0 left-1/3 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-sunrise shadow-glow">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="font-display text-xl font-bold">Orange<span className="text-primary">Economy</span></span>
            </div>
            <p className="text-white/70 max-w-md leading-relaxed">
              The national platform powering Nigeria's creative, cultural, and digital economy — for the next generation of global creators.
            </p>
            <form className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 rounded-full bg-white/10 border border-white/15 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-sunrise px-5 py-3 text-sm font-semibold text-white shadow-glow hover:scale-105 transition"
              >
                Subscribe <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-accent-warm font-bold mb-4">Platform</h4>
              <ul className="space-y-2.5 text-sm text-white/70">
                {["About", "Sectors", "Impact", "Opportunities", "Partners"].map((l) => (
                  <li key={l}><a href="#" className="hover:text-primary transition">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest text-accent-warm font-bold mb-4">Resources</h4>
              <ul className="space-y-2.5 text-sm text-white/70">
                {["Grants & Funding", "Press Room", "Reports", "Brand Kit", "FAQ"].map((l) => (
                  <li key={l}><a href="#" className="hover:text-primary transition">{l}</a></li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 text-sm text-white/70">
              <h4 className="text-xs uppercase tracking-widest text-accent-warm font-bold mb-4">Contact</h4>
              <div className="flex items-start gap-2.5"><MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" /> Victoria Island, Lagos, Nigeria</div>
              <div className="flex items-start gap-2.5"><Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" /> hello@orange.ng</div>
              <div className="flex items-start gap-2.5"><Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" /> +234 (0) 1 555 0144</div>
              <div className="flex items-center gap-2 pt-2">
                {[Instagram, Twitter, Linkedin, Youtube].map((Ic, i) => (
                  <a key={i} href="#" className="h-9 w-9 rounded-full bg-white/10 hover:bg-primary inline-flex items-center justify-center transition">
                    <Ic className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Orange Economy Nigeria. Crafted for a creative nation.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ───────────────────────── streaming platform ───────────────────────── */

function StreamingPlatform() {
  return (
    <section className="relative py-20 lg:py-28 bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 noise opacity-20" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-green-deep/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full glass-dark px-4 py-2 text-xs font-semibold uppercase tracking-wider text-accent-warm border border-white/10">
              <Play className="h-3.5 w-3.5" /> Official Streaming Partner
            </motion.div>
            <motion.h2 variants={fadeUp} className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05]">
              Stream the best of <br />
              <span className="italic text-gradient-sunrise">Nollywood & Music.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-lg text-white/70 leading-relaxed">
              Discover, watch, and listen to the pulse of Nigeria. NaijaStream is the premier destination for Nollywood blockbuster movies and the latest Afrobeat hits from our creators.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4">
              <a
                href="https://naijastream-swart.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-sunrise px-7 py-4 text-sm font-bold text-white shadow-glow hover:scale-[1.02] transition-transform"
              >
                Visit NaijaStream <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-glow border border-white/10 aspect-[4/3] group">
              <img src={filmImg} alt="Nollywood Streaming" loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <a href="https://naijastream-swart.vercel.app/" target="_blank" rel="noopener noreferrer" className="h-20 w-20 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform">
                  <Play className="h-8 w-8 text-white ml-1" />
                </a>
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <div className="font-display text-xl font-bold text-white">NaijaStream Platform</div>
                  <div className="text-sm text-white/70">Movies & Music</div>
                </div>
                <div className="flex gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full glass-dark"><Film className="h-4 w-4 text-white" /></span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full glass-dark"><Music2 className="h-4 w-4 text-white" /></span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── page ───────────────────────── */

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <TrustedBy />
      <About />
      <Pillars />
      <Sectors />
      <StreamingPlatform />
      <Impact />
      <Cultural />
      <Stories />
      <Opportunities />
      <Partners />
      <FinalCTA />
      <Footer />
    </main>
  );
}
