import { useEffect, useState, type ReactNode } from "react";
import {
  Terminal,
  BrainCircuit,
  Zap,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  FileText,
  Download,
  ArrowUpRight,
  GraduationCap,
  Briefcase,
  Award,
  Globe,
  ChevronDown,
} from "lucide-react";
import {
  profile,
  researchInterests,
  education,
  publications,
  researchExperience,
  selectedProjects,
  teachingExperience,
  engineeringExperience,
  awards,
  earlierProjects,
  skills,
} from "./data/cvData";

/* ───────────────────────── Reveal helpers ───────────────────────── */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function SectionHead({
  kicker,
  title,
  sub,
  dark = false,
}: {
  kicker: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <Reveal>
      <p className="kicker">{kicker}</p>
      <h2 className={`section-title ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      <div className="section-rule" />
      {sub && <p className={`max-w-2xl mb-10 ${dark ? "text-slate-400" : "text-muted"}`}>{sub}</p>}
    </Reveal>
  );
}

/* ───────────────────────── Navbar ───────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#publications", label: "Manuscripts" },
    { href: "#research", label: "Research" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/90 backdrop-blur-md shadow-sm border-b border-line"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#top"
          className={`font-mono text-sm font-bold tracking-widest transition-colors ${
            scrolled ? "text-ink" : "text-white"
          }`}
        >
          U.H.OKEKE
        </a>
        <div className="hidden lg:flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`u-link text-xs font-semibold uppercase tracking-widest transition-colors hover:text-accent ${
                scrolled ? "text-ink/80" : "text-white/85"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <button
          className={`lg:hidden ${scrolled ? "text-ink" : "text-white"}`}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {mobileOpen && (
        <div className="lg:hidden bg-paper/95 backdrop-blur-md border-t border-line px-6 py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-semibold uppercase tracking-widest text-ink/80 hover:text-accent"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ───────────────────────── Hero ───────────────────────── */
function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden bg-dark">
      <div className="absolute inset-0 tech-grid opacity-60" />
      <div className="blob w-[30rem] h-[30rem] bg-accent/30 -top-24 -left-24" />
      <div className="blob w-[26rem] h-[26rem] bg-cyan-500/20 bottom-0 right-0" style={{ animationDelay: "-6s" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full pt-28 pb-20">
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
                <span className="text-xs font-mono text-white/85 uppercase tracking-widest">
                  Seeking PhD · 2027 intake
                </span>
              </div>
            </Reveal>
            <Reveal delay={90}>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-[1.05] tracking-tight">
                {profile.name}
              </h1>
            </Reveal>
            <Reveal delay={170}>
              <p className="text-xl md:text-2xl text-accent-2 font-medium mb-3">{profile.title}</p>
              <p className="text-sm md:text-base text-slate-400 font-mono mb-6">{profile.university}</p>
            </Reveal>
            <Reveal delay={240}>
              <p className="text-base md:text-lg text-slate-300 mb-9 leading-relaxed max-w-xl">
                {profile.tagline}
              </p>
            </Reveal>
            <Reveal delay={310}>
              <div className="flex flex-wrap gap-4">
                <a href="#publications" className="btn btn-primary">
                  Research manuscripts <ArrowUpRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Contact
                </a>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-slate-400 font-mono">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-slate-500" /> {profile.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-500" /> {profile.email}
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2.25rem] bg-accent/20 rotate-2" />
              <div className="relative w-72 h-96 md:w-80 md:h-[26rem] rounded-[1.75rem] overflow-hidden ring-1 ring-white/15 shadow-2xl">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="w-full h-full object-cover object-[center_32%]"
                  width={1086}
                  height={1448}
                  fetchPriority="high"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-white transition-colors" aria-label="Scroll to about">
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </a>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */
function About() {
  const stats = [
    { value: "3.69 / 4.00", label: "Current MSc GPA" },
    { value: "June 2027", label: "Expected graduation" },
    { value: "4", label: "Submitted / under review manuscripts" },
    { value: "Chengdu", label: "Based in China" },
  ];

  return (
    <section id="about" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <SectionHead kicker="01 · About" title="Researcher profile" />
            <Reveal delay={120}>
              <div className="text-ink/80 space-y-5 leading-relaxed">
                <p>
                  I am an MSc researcher in Electrical Engineering at the{" "}
                  <strong className="text-ink">University of Electronic Science and Technology of China (UESTC)</strong>,
                  developing safe and uncertainty-aware learning and control methods for renewable-rich
                  power systems. My MSc thesis combines meta-reinforcement learning for
                  multi-microgrid resynchronisation with risk-aware restoration under renewable
                  uncertainty. Separate work covers PV–hydrogen dispatch, carbon-capture reserve
                  operation and physics-informed solar-power forecasting.
                </p>
                <p>
                  I expect to graduate in <strong className="text-ink">June 2027</strong> and am actively seeking{" "}
                  <strong className="text-ink">fully funded PhD opportunities</strong> beginning in 2027. I am interested
                  in research groups working on safe reinforcement learning for energy systems,
                  decision-aware forecasting, and the control and operation of power systems.
                </p>
                <p>
                  My work combines mathematical optimisation (MILP)
                  with modern deep learning (MAML, SAC, CNN-BiLSTM) to produce controllers and
                  forecasts that are evaluated for performance and operational security using full AC power-flow
                  models. I am also expanding into CCUS process control and digital-twin integration
                  for low-carbon energy systems.
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
                {stats.map((s) => (
                  <div key={s.label} className="card p-5">
                    <p className="font-display text-xl font-bold text-accent mb-1">{s.value}</p>
                    <p className="text-xs text-muted leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal delay={150}>
              <h3 className="font-mono text-xs font-bold text-ink mb-4 uppercase tracking-widest">Research interests</h3>
              <div className="flex flex-wrap gap-2 mb-10">
                {researchInterests.map((interest) => (
                  <span key={interest} className="chip">
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={220}>
              <div className="card p-6">
                <h4 className="font-mono text-xs font-bold text-ink mb-4 uppercase tracking-widest">Quick links</h4>
                <div className="space-y-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn profile
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors"
                  >
                    <Mail className="w-4 h-4" /> {profile.email}
                  </a>
                  <a
                    href={profile.cvUrl}
                    download
                    className="flex items-center gap-3 text-sm text-muted hover:text-accent transition-colors"
                  >
                    <Download className="w-4 h-4" /> Download CV (PDF)
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Education ───────────────────────── */
function Education() {
  return (
    <section id="education" className="py-24 bg-white border-y border-line">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead kicker="02 · Education" title="Academic background" />
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <Reveal key={idx} delay={idx * 120}>
              <div className="card card-accent-left p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <GraduationCap className="w-5 h-5 text-accent" />
                      <h3 className="font-display text-lg font-bold text-ink">{edu.degree}</h3>
                    </div>
                    <p className="text-accent font-medium text-sm">{edu.institution}</p>
                  </div>
                  <span className="text-xs text-muted font-mono bg-paper px-3 py-1.5 rounded-full self-start border border-line">
                    {edu.year}
                  </span>
                </div>
                <ul className="space-y-2.5 mt-4">
                  {edu.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px] text-ink/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Publications ───────────────────────── */
function Publications() {
  const statusColors: Record<string, string> = {
    Submitted: "bg-amber-50 text-amber-700 border-amber-200",
    "Under Review": "bg-accent-soft text-accent border-accent/20",
    "Under Second Review": "bg-purple-50 text-purple-700 border-purple-200",
    Published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  };

  return (
    <section id="publications" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead
          kicker="03 · Manuscripts"
          title="Research outputs"
          sub="Submitted work and manuscripts under review. These articles have not yet been accepted for publication."
        />
        <div className="space-y-5">
          {publications.map((pub, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="card group p-6 md:p-7">
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-soft text-accent flex items-center justify-center font-mono font-bold group-hover:bg-accent group-hover:text-white transition-colors">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-xs px-2.5 py-1 rounded-full font-mono font-medium bg-paper text-muted border border-line">
                        Manuscript
                      </span>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-mono font-medium border ${
                          statusColors[pub.status] || "bg-paper text-muted border-line"
                        }`}
                      >
                        {pub.status}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-ink mb-2 group-hover:text-accent transition-colors leading-snug">
                      {pub.title}
                    </h3>
                    <p className="text-sm text-muted mb-1">{pub.authors}</p>
                    <p className="text-sm text-muted italic">
                      {pub.venue}
                      {pub.manuscriptId && (
                        <span className="not-italic text-slate-400 text-xs ml-2 font-mono">
                          ID: {pub.manuscriptId}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Research Experience ───────────────────────── */
function ResearchExperience() {
  return (
    <section id="research" className="py-24 bg-white border-y border-line">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead kicker="04 · Research" title="Research experience" />
        <div className="relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-line" />
          <div className="space-y-10">
            {researchExperience.map((exp, idx) => (
              <Reveal key={idx} delay={idx * 120}>
                <div className="relative pl-12 md:pl-20">
                  <div className="absolute left-[15px] md:left-[31px] top-2 w-3 h-3 rounded-full bg-accent ring-4 ring-accent-soft" />
                  <div className="card card-accent-left p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">{exp.title}</h3>
                        <p className="text-accent font-medium text-sm mt-0.5">{exp.lab}</p>
                        <p className="text-sm text-muted">{exp.institution}</p>
                      </div>
                      <span className="text-xs text-muted font-mono bg-paper px-3 py-1.5 rounded-full self-start border border-line">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-[15px] text-ink/80 mb-5">{exp.description}</p>
                    <ul className="space-y-2.5">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-start gap-3 text-[15px] text-ink/80">
                          <svg className="w-4 h-4 text-accent mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Selected Projects ───────────────────────── */
function SelectedProjects() {
  return (
    <section id="projects" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead kicker="05 · Projects" title="Selected projects" />
        <div className="grid md:grid-cols-2 gap-6">
          {selectedProjects.map((project, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 120}>
              <div className="card group h-full p-7">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-accent-soft flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                    <Zap className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display text-base font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                    {project.title}
                  </h3>
                </div>
                <p className="text-[15px] text-ink/80 mb-5 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Skills ───────────────────────── */
function Skills() {
  const categories = [
    { label: "Programming & Modelling", items: skills.programming, icon: Terminal },
    { label: "Learning & Optimisation", items: skills.learning, icon: BrainCircuit },
    { label: "Energy Systems", items: skills.energy, icon: Zap },
  ];

  return (
    <section id="skills" className="py-24 bg-white border-y border-line">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead kicker="06 · Skills" title="Technical skills" />
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {categories.map((cat, idx) => (
            <Reveal key={cat.label} delay={idx * 120}>
              <div className="card h-full p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-accent-soft flex items-center justify-center">
                    <cat.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-mono font-bold text-ink text-xs uppercase tracking-widest">{cat.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="font-mono text-sm font-bold text-ink mb-5 uppercase tracking-widest">Languages</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {skills.languages.map((lang) => (
              <div key={lang.name} className="card p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-soft flex items-center justify-center">
                  <Globe className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="font-bold text-ink text-sm">{lang.name}</p>
                  <p className="text-xs text-muted font-mono">{lang.level}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Experience ───────────────────────── */
function Experience() {
  return (
    <section id="experience" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHead kicker="07 · Experience" title="Teaching, engineering and awards" />

        <Reveal>
          <h3 className="font-mono text-sm font-bold text-ink mb-5 uppercase tracking-widest flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-accent" /> Teaching
          </h3>
        </Reveal>
        <div className="space-y-5 mb-14">
          {teachingExperience.map((teach, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="card card-accent-left p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div>
                    <h4 className="font-display font-bold text-ink">{teach.title}</h4>
                    <p className="text-accent font-medium text-sm">{teach.institution}</p>
                  </div>
                  <span className="text-xs text-muted font-mono bg-white px-3 py-1.5 rounded-full self-start border border-line">
                    {teach.period}
                  </span>
                </div>
                <ul className="space-y-2 mt-3">
                  {teach.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[15px] text-ink/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="font-mono text-sm font-bold text-ink mb-5 uppercase tracking-widest flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-accent" /> Engineering
          </h3>
        </Reveal>
        <div className="space-y-5 mb-14">
          {engineeringExperience.map((eng, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="card card-accent-left p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div>
                    <h4 className="font-display font-bold text-ink">{eng.title}</h4>
                    <p className="text-accent font-medium text-sm">{eng.institution}</p>
                  </div>
                  <span className="text-xs text-muted font-mono bg-white px-3 py-1.5 rounded-full self-start border border-line">
                    {eng.period}
                  </span>
                </div>
                <ul className="space-y-2 mt-3">
                  {eng.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[15px] text-ink/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="font-mono text-sm font-bold text-ink mb-5 uppercase tracking-widest flex items-center gap-2">
            <Award className="w-4 h-4 text-accent" /> Awards & certifications
          </h3>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {awards.map((award, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 100}>
              <div className="card group p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-soft flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                    <Award className="w-5 h-5 text-accent group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-bold text-ink text-sm group-hover:text-accent transition-colors">
                      {award.title}
                    </h4>
                    {award.year && (
                      <p className="text-xs text-accent font-mono font-medium mt-1">{award.year}</p>
                    )}
                    <p className="text-sm text-muted mt-1">{award.detail}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="font-mono text-sm font-bold text-ink mb-5 uppercase tracking-widest">
            Earlier engineering projects
          </h3>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-5">
          {earlierProjects.map((proj, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="card p-6">
                <span className="text-xs font-mono text-muted">{proj.year}</span>
                <h4 className="font-display font-bold text-ink mb-2 mt-1">{proj.title}</h4>
                <p className="text-[15px] text-ink/80">{proj.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact ───────────────────────── */
function Contact() {
  return (
    <section id="contact" className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute inset-0 tech-grid opacity-50" />
      <div className="blob w-[24rem] h-[24rem] bg-accent/25 top-10 -right-20" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <SectionHead
          kicker="08 · Contact"
          title="Get in touch"
          dark
          sub="I am actively seeking fully funded PhD positions for 2027. If my research in safe learning, power-system control, or low-carbon energy fits your group, I would welcome a message."
        />

        <div className="grid md:grid-cols-2 gap-6 mb-12 text-left">
          <Reveal delay={100}>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm h-full">
              <h3 className="text-white font-mono font-bold mb-5 text-xs uppercase tracking-widest">Contact information</h3>
              <div className="space-y-4">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-300 hover:text-accent-2 transition-colors">
                  <Mail className="w-5 h-5" />
                  <span className="text-sm font-mono">{profile.email}</span>
                </a>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 text-slate-300 hover:text-accent-2 transition-colors">
                  <Phone className="w-5 h-5" />
                  <span className="text-sm font-mono">{profile.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm font-mono">{profile.location}</span>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm h-full">
              <h3 className="text-white font-mono font-bold mb-5 text-xs uppercase tracking-widest">Profiles</h3>
              <div className="space-y-4">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-300 hover:text-accent-2 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm font-mono">LinkedIn</span>
                </a>
                <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-slate-300 hover:text-accent-2 transition-colors">
                  <Mail className="w-5 h-5" />
                  <span className="text-sm font-mono">Email</span>
                </a>
                <a href={profile.cvUrl} download className="flex items-center gap-3 text-slate-300 hover:text-accent-2 transition-colors">
                  <FileText className="w-5 h-5" />
                  <span className="text-sm font-mono">Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={240}>
          <div className="flex flex-wrap justify-center gap-4">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Email me <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-slate-500 text-sm font-mono">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="text-slate-600 text-xs mt-2 font-mono">Last updated: December 2026</p>
      </div>
    </footer>
  );
}

/* ───────────────────────── App ───────────────────────── */
export default function App() {
  useReveal();
  return (
    <div className="min-h-screen bg-paper font-sans antialiased">
      <a className="skip-link" href="#about">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Publications />
        <ResearchExperience />
        <SelectedProjects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
