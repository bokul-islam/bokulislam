import confetti from "canvas-confetti";
import {
  ArrowUpRight,
  Terminal,
  Mail,
  MapPin,
  Rocket,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const skills = [
  "React", "JavaScript", "Three.js", "Tailwind CSS", "WordPress",
  "Elementor", "Shopify", "Lead Generation", "Negotiation", "Proposals",
];

const projects = [
  {
    name: "Interactive 3D Portfolio",
    desc: "Real-time 3D hero, light/dark themes and real GitHub projects — my flagship portfolio.",
    url: "https://bokul-3d-portfolio.vercel.app",
    tag: "3D / React",
  },
  {
    name: "Typing Practice",
    desc: "Monkeytype-style typing test with live WPM, accuracy, results chart and saved history.",
    url: "https://typing-practice-seven-peach.vercel.app",
    tag: "Web App",
  },
  {
    name: "TalentBridge",
    desc: "Full-stack job marketplace with applications, messaging, payments and an admin console.",
    url: "https://job-orcin-one.vercel.app",
    tag: "Next.js",
  },
  {
    name: "NEON SNAKE",
    desc: "Neon arcade game with keyboard and touch controls, combos and high scores.",
    url: "https://neon-snake-topaz.vercel.app",
    tag: "Game",
  },
  {
    name: "Ludo Royale",
    desc: "Responsive Ludo board game with AI opponents and pass-and-play multiplayer.",
    url: "https://ludo-game-black-beta.vercel.app",
    tag: "Game",
  },
  {
    name: "E-School",
    desc: "Education website with courses, sections and a clean responsive layout.",
    url: "https://eschool-gamma.vercel.app",
    tag: "Website",
  },
];

const services = [
  {
    icon: Terminal,
    title: "Web Development",
    desc: "React, WordPress and Shopify builds that are fast, responsive and conversion-focused.",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Stores",
    desc: "Shopify and WooCommerce stores with products, collections, discounts and checkout setup.",
  },
  {
    icon: TrendingUp,
    title: "Sales & Growth",
    desc: "Lead generation, proposals and negotiation that turn visitors into customers.",
  },
  {
    icon: Target,
    title: "Business-First Design",
    desc: "Every page designed around one question: will this turn a visitor into a lead?",
  },
];

function celebrate() {
  confetti({ particleCount: 140, spread: 80, origin: { y: 0.7 } });
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070812]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-xl font-extrabold tracking-tight">
            Bokul<span className="text-fuchsia-400">.</span>
          </a>
          <div className="hidden gap-7 text-sm text-slate-300 md:flex">
            <a className="hover:text-white" href="#about">About</a>
            <a className="hover:text-white" href="#skills">Skills</a>
            <a className="hover:text-white" href="#projects">Projects</a>
            <a className="hover:text-white" href="#services">Services</a>
          </div>
          <a
            href="mailto:bokulislam873@gmail.com"
            className="rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-fuchsia-500/25 transition hover:scale-105"
          >
            Hire Me
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5">
        <section className="grid items-center gap-12 py-20 md:grid-cols-[1.15fr_0.85fr] md:py-28">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyan-300">
              <Sparkles size={14} /> AVAILABLE FOR FREELANCE &amp; REMOTE WORK
            </p>
            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
              Hi, I&apos;m Bokul Islam
              <span className="block bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                The Bridge Between Sales &amp; Code
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Senior Sales Executive &amp; Web Developer at SardarIT. I combine web
              development with sales and business understanding — so the websites I
              build don&apos;t just look good, they help businesses grow, generate
              leads, and convert visitors into customers.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-7 py-3.5 font-bold text-white shadow-xl shadow-fuchsia-500/25 transition hover:scale-105"
              >
                <Rocket size={18} /> View My Work
              </a>
              <button
                onClick={celebrate}
                className="rounded-full border border-white/20 bg-white/5 px-7 py-3.5 font-bold transition hover:bg-white/10"
              >
                Let&apos;s Work Together
              </button>
            </div>
            <div className="mt-9 flex items-center gap-5 text-slate-300">
              <a aria-label="GitHub" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-bold transition hover:bg-white/10 hover:text-white" href="https://github.com/bokul-islam" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a aria-label="LinkedIn" className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-bold transition hover:bg-white/10 hover:text-white" href="https://www.linkedin.com/in/bokul-islam-40a392191" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a aria-label="Email" className="transition hover:text-white" href="mailto:bokulislam873@gmail.com"><Mail /></a>
              <span className="inline-flex items-center gap-1.5 text-sm"><MapPin size={16} /> Mirpur, Dhaka, Bangladesh</span>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-violet-400/40" />
            <div className="absolute inset-8 rounded-full border border-cyan-300/30" />
            <div className="animate-floaty absolute inset-16 grid place-items-center rounded-[2.5rem] border border-white/15 bg-white/5 shadow-2xl shadow-violet-500/20 backdrop-blur">
              <div className="text-center">
                <div className="font-display text-7xl font-extrabold">BI</div>
                <p className="mt-2 px-6 text-sm text-slate-300">
                  Md. Bokul Islam
                  <span className="block text-cyan-300">Senior Sales Executive &amp; Web Developer</span>
                </p>
              </div>
            </div>
            <span className="absolute -left-2 top-10 rounded-full border border-white/15 bg-[#12122a] px-4 py-2 text-sm font-bold shadow-lg">⚛️ React</span>
            <span className="absolute -right-2 top-24 rounded-full border border-white/15 bg-[#12122a] px-4 py-2 text-sm font-bold shadow-lg">🛒 Shopify</span>
            <span className="absolute bottom-16 -left-3 rounded-full border border-white/15 bg-[#12122a] px-4 py-2 text-sm font-bold shadow-lg">🎯 Lead Generation</span>
            <span className="absolute -right-2 bottom-6 rounded-full border border-white/15 bg-[#12122a] px-4 py-2 text-sm font-bold shadow-lg">🌐 WordPress</span>
          </div>
        </section>

        <section id="about" className="py-14">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Turning Ideas Into Digital Experiences</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">
            I&apos;m a Computer Science graduate (B.Sc. in CSE, Bangladesh University of
            Business and Technology, 2025) and Senior Sales Executive at SardarIT,
            where I work with clients every day — understanding goals, writing
            proposals, running demos, negotiating, and closing deals. That front-line
            business experience shapes how I build for the web.
          </p>
        </section>

        <section id="skills" className="py-14">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Technical Expertise</h2>
          <div className="mt-7 flex flex-wrap gap-3">
            {skills.map((s) => (
              <span key={s} className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-semibold transition hover:border-fuchsia-400/60 hover:bg-white/10">
                {s}
              </span>
            ))}
          </div>
        </section>

        <section id="projects" className="py-14">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Experience the Work</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1.5 hover:border-fuchsia-400/50 hover:shadow-2xl hover:shadow-fuchsia-500/10"
              >
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">{p.tag}</span>
                <h3 className="mt-3 flex items-center justify-between font-display text-xl font-bold">
                  {p.name}
                  <ArrowUpRight className="text-slate-400 transition group-hover:text-fuchsia-300" />
                </h3>
                <p className="mt-3 leading-relaxed text-slate-300">{p.desc}</p>
                <span className="mt-5 inline-block text-sm font-bold text-fuchsia-300">Live Demo →</span>
              </a>
            ))}
          </div>
        </section>

        <section id="services" className="py-14">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">What I Can Build For You</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {services.map((s, i) => (
              <div key={s.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <div className="flex items-center justify-between">
                  <s.icon className="text-cyan-300" size={30} />
                  <span className="font-mono text-sm text-slate-500">0{i + 1}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-slate-300">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-14 rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/15 via-violet-500/15 to-fuchsia-500/15 p-9 text-center md:p-14">
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">Let&apos;s build something that grows your business</h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Tell me about your project — websites, Shopify stores, landing pages, or
            lead generation that actually converts.
          </p>
          <a
            href="mailto:bokulislam873@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-8 py-3.5 font-bold text-white shadow-xl shadow-fuchsia-500/25 transition hover:scale-105"
          >
            <Mail size={18} /> bokulislam873@gmail.com
          </a>
        </section>
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Md. Bokul Islam · Senior Sales Executive &amp; Web Developer · SardarIT
      </footer>
    </div>
  );
}
