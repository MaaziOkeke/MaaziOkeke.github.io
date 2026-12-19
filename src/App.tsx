import { useState, useEffect } from "react";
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

/* ───────────────────────── Navbar ───────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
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
          ? "bg-white/98 backdrop-blur-md shadow-lg border-b border-slate-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className={`font-mono text-sm font-bold tracking-wider transition-colors ${
            scrolled ? "text-slate-900" : "text-white"
          }`}
        >
          U.H.OKEKE
        </a>
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold uppercase tracking-widest transition-colors hover:text-blue-500 ${
                scrolled ? "text-slate-700" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        <button
          className={`lg:hidden ${scrolled ? "text-slate-900" : "text-white"}`}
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
        <div className="lg:hidden bg-white/98 backdrop-blur-md border-t border-slate-200 px-6 py-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-semibold uppercase tracking-widest text-slate-700 hover:text-blue-500"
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
    <section id="top" className="relative min-h-screen py-32 flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Technical grid background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded border border-blue-500/30 bg-blue-500/10 backdrop-blur-sm">

              <span className="text-sm font-mono text-blue-300 uppercase tracking-wider">
                Seeking PhD – 2027
              </span>
            </div>
            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
              {profile.name}
            </h1>
            <div className="w-24 h-0.5 bg-blue-500 mb-6" />
            <p className="text-lg md:text-xl text-blue-300 font-medium mb-3">
              {profile.title}
            </p>
            <p className="text-sm md:text-base text-slate-400 mb-6 font-mono">
              {profile.university}
            </p>
            <p className="text-sm md:text-base text-slate-300 mb-8 leading-relaxed max-w-xl">
              {profile.tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#publications"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm uppercase tracking-wider rounded transition-all"
              >
                Research manuscripts
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border-2 border-slate-600 hover:border-blue-500 text-slate-300 hover:text-white font-semibold text-sm uppercase tracking-wider rounded transition-all"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Right: Profile Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-72 h-96 md:w-96 md:h-[30rem] rounded-lg overflow-hidden border-4 border-blue-500/30 shadow-2xl">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="w-full h-full object-cover object-[center_32%]"
                  width={1086}
                  height={1448}
                  fetchPriority="high"
                />
              </div>
              {/* Technical corner accents */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-blue-500" />
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-blue-500" />
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-blue-500" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-blue-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-blue-500 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── About ───────────────────────── */
function About() {
  return (
    <section id="about" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <h2 className="font-mono text-2xl md:text-3xl font-bold text-slate-900 mb-2 uppercase tracking-wide">
              About
            </h2>
            <div className="w-16 h-0.5 bg-blue-500 mb-8" />
            <div className="text-slate-700 space-y-4 leading-relaxed">
              <p>
                I am an MSc researcher in Electrical Engineering at the{" "}
                <strong className="text-slate-900">University of Electronic Science and Technology of China (UESTC)</strong>,
                developing safe and uncertainty-aware learning and control methods for renewable-rich
                power systems. My MSc thesis combines meta-reinforcement learning for
                multi-microgrid resynchronisation with risk-aware restoration under renewable
                uncertainty. Separate work covers PV–hydrogen dispatch, carbon-capture reserve
                operation and physics-informed solar-power forecasting.
              </p>
              <p>
                I expect to graduate in <strong className="text-slate-900">June 2027</strong> and am actively seeking{" "}
                <strong className="text-slate-900">fully funded PhD opportunities</strong> beginning in 2027. I am interested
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
          </div>
          <div>
            <h3 className="font-mono text-sm font-bold text-slate-900 mb-4 uppercase tracking-wider">Research Interests</h3>
            <div className="flex flex-wrap gap-2">
              {researchInterests.map((interest) => (
                <span
                  key={interest}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-mono rounded border border-slate-200 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-colors"
                >
                  {interest}
                </span>
              ))}
            </div>
            <div className="mt-8 p-4 bg-slate-50 rounded border border-slate-200">
              <h4 className="font-mono text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Quick Links</h4>
              <div className="space-y-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors font-mono"
                >
                  <i className="fab fa-linkedin w-4" /> LinkedIn Profile
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors font-mono"
                >
                  <i className="fas fa-envelope w-4" /> {profile.email}
                </a>
                <a
                  href={profile.cvUrl}
                  download
                  className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors font-mono"
                >
                  <i className="fas fa-file-pdf w-4" /> Download CV (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Education ───────────────────────── */
function Education() {
  return (
    <section id="education" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-slate-900 mb-2 uppercase tracking-wide">
          Education
        </h2>
        <div className="w-16 h-0.5 bg-blue-500 mb-12" />
        <div className="space-y-8">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="bg-white rounded border-l-4 border-blue-500 p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{edu.degree}</h3>
                  <p className="text-blue-700 font-medium text-sm">{edu.institution}</p>
                </div>
                <span className="text-sm text-slate-500 font-mono bg-slate-100 px-3 py-1 rounded self-start">
                  {edu.year}
                </span>
              </div>
              <ul className="space-y-2 mt-4">
                {edu.details.map((detail, i) => (
                  <li key={i} className="flex items-start gap-3 text-base text-slate-700">
                    <span className="w-1 h-1 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Publications ───────────────────────── */
function Publications() {
  const statusColors: Record<string, string> = {
    Submitted: "bg-slate-100 text-slate-700 border-slate-300",
    "Under Review": "bg-blue-100 text-blue-800 border-blue-300",
    "Under Second Review": "bg-purple-100 text-purple-800 border-purple-300",
    Published: "bg-green-100 text-green-800 border-green-300",
  };

  return (
    <section id="publications" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-slate-900 mb-2 uppercase tracking-wide">
          Research manuscripts
        </h2>
        <div className="w-16 h-0.5 bg-blue-500 mb-4" />
        <p className="text-sm text-slate-600 mb-12 font-mono">
          Submitted work and manuscripts under review. These articles have not yet been accepted for publication.
        </p>
        <div className="space-y-6">
          {publications.map((pub, idx) => (
            <div
              key={idx}
              className="group p-6 rounded border border-slate-200 hover:border-blue-300 hover:bg-blue-50/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-slate-100 rounded flex items-center justify-center font-mono font-bold text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-sm px-2 py-0.5 rounded font-mono font-medium bg-slate-100 text-slate-700 border border-slate-300">
                      Manuscript
                    </span>
                    <span
                      className={`text-sm px-2 py-0.5 rounded font-mono font-medium border ${
                        statusColors[pub.status] || "bg-slate-100 text-slate-700 border-slate-300"
                      }`}
                    >
                      {pub.status}
                    </span>

                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">
                    {pub.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-1">{pub.authors}</p>
                  <p className="text-sm text-slate-500 italic">
                    {pub.venue}
                    {pub.manuscriptId && (
                      <span className="not-italic text-slate-500 text-sm ml-2">Manuscript {pub.manuscriptId}</span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Research Experience ───────────────────────── */
function ResearchExperience() {
  return (
    <section id="research" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-slate-900 mb-2 uppercase tracking-wide">
          Research Experience
        </h2>
        <div className="w-16 h-0.5 bg-blue-500 mb-12" />
        <div className="relative">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-slate-300" />
          <div className="space-y-12">
            {researchExperience.map((exp, idx) => (
              <div key={idx} className="relative pl-12 md:pl-20">
                <div className="absolute left-[11px] md:left-[27px] top-1 w-3 h-3 rounded-full bg-blue-500 border-2 border-white shadow-sm" />
                <div className="bg-white rounded border-l-4 border-blue-500 p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{exp.title}</h3>
                      <p className="text-blue-700 font-medium text-sm">{exp.lab}</p>
                      <p className="text-sm text-slate-500">{exp.institution}</p>
                    </div>
                    <span className="text-sm text-slate-500 font-mono bg-slate-100 px-3 py-1 rounded self-start">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-base text-slate-700 mb-4">{exp.description}</p>
                  <ul className="space-y-2">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-slate-700">
                        <svg
                          className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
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
    <section id="projects" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-slate-900 mb-2 uppercase tracking-wide">
          Selected Projects
        </h2>
        <div className="w-16 h-0.5 bg-blue-500 mb-12" />
        <div className="grid md:grid-cols-2 gap-6">
          {selectedProjects.map((project, idx) => (
            <div
              key={idx}
              className="group p-6 rounded border border-slate-200 hover:border-blue-300 bg-white hover:bg-blue-50/30 transition-all"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                  <svg className="w-5 h-5 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {project.title}
                </h3>
              </div>
              <p className="text-base text-slate-700 mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 bg-slate-100 text-slate-600 text-sm rounded font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Skills ───────────────────────── */
function Skills() {
  const categories = [
    { label: "Programming & Modelling", items: skills.programming, icon: "💻" },
    { label: "Learning & Optimisation", items: skills.learning, icon: "🧠" },
    { label: "Energy Systems", items: skills.energy, icon: "⚡" },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-slate-900 mb-2 uppercase tracking-wide">
          Technical Skills
        </h2>
        <div className="w-16 h-0.5 bg-blue-500 mb-12" />
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {categories.map((cat) => (
            <div key={cat.label} className="p-6 bg-white rounded border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-mono font-bold text-slate-900 text-sm uppercase tracking-wider">{cat.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 bg-slate-100 text-slate-700 text-sm rounded font-mono"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div>
          <h3 className="font-mono text-lg font-bold text-slate-900 mb-6 uppercase tracking-wide">Languages</h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {skills.languages.map((lang) => (
              <div
                key={lang.name}
                className="p-5 bg-white rounded border border-slate-200 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">🌍</span>
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">{lang.name}</p>
                  <p className="text-sm text-slate-500 font-mono">{lang.level}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Experience ───────────────────────── */
function Experience() {
  return (
    <section id="experience" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-slate-900 mb-2 uppercase tracking-wide">
          Teaching & Engineering Experience
        </h2>
        <div className="w-16 h-0.5 bg-blue-500 mb-12" />

        {/* Teaching */}
        <h3 className="font-mono text-lg font-bold text-slate-900 mb-6 uppercase tracking-wide">Teaching</h3>
        <div className="space-y-6 mb-16">
          {teachingExperience.map((teach, idx) => (
            <div key={idx} className="p-6 bg-slate-50 rounded border-l-4 border-blue-500">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                <div>
                  <h4 className="text-base font-bold text-slate-900">{teach.title}</h4>
                  <p className="text-blue-700 font-medium text-sm">{teach.institution}</p>
                </div>
                <span className="text-sm text-slate-500 font-mono bg-white px-3 py-1 rounded self-start border border-slate-200">
                  {teach.period}
                </span>
              </div>
              <ul className="space-y-2 mt-3">
                {teach.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-base text-slate-700">
                    <span className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 flex-shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Engineering */}
        <h3 className="font-mono text-lg font-bold text-slate-900 mb-6 uppercase tracking-wide">Engineering</h3>
        <div className="space-y-6 mb-16">
          {engineeringExperience.map((eng, idx) => (
            <div key={idx} className="p-6 bg-slate-50 rounded border-l-4 border-blue-500">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                <div>
                  <h4 className="text-base font-bold text-slate-900">{eng.title}</h4>
                  <p className="text-blue-700 font-medium text-sm">{eng.institution}</p>
                </div>
                <span className="text-sm text-slate-500 font-mono bg-white px-3 py-1 rounded self-start border border-slate-200">
                  {eng.period}
                </span>
              </div>
              <ul className="space-y-2 mt-3">
                {eng.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-2 text-base text-slate-700">
                    <span className="w-1 h-1 rounded-full bg-slate-400 mt-1.5 flex-shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Awards */}
        <h3 className="font-mono text-lg font-bold text-slate-900 mb-6 uppercase tracking-wide">Awards & Certifications</h3>
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {awards.map((award, idx) => (
            <div
              key={idx}
              className="group relative p-6 rounded border border-slate-200 hover:border-blue-300 bg-white hover:bg-blue-50/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                  <svg className="w-5 h-5 text-blue-700" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors text-sm">
                    {award.title}
                  </h4>
                  <p className="text-sm text-blue-700 font-mono font-medium">{award.year}</p>
                  <p className="text-sm text-slate-600 mt-1">{award.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Earlier Projects */}
        <h3 className="font-mono text-lg font-bold text-slate-900 mb-6 uppercase tracking-wide">Earlier Engineering Projects</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {earlierProjects.map((proj, idx) => (
            <div
              key={idx}
              className="p-6 bg-slate-50 rounded border-l-4 border-blue-500 hover:border-blue-400 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm font-mono text-slate-500">{proj.year}</span>
              </div>
              <h4 className="text-base font-bold text-slate-900 mb-2">{proj.title}</h4>
              <p className="text-base text-slate-700">{proj.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact ───────────────────────── */
function Contact() {
  return (
    <section id="contact" className="py-20 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-mono text-2xl md:text-3xl font-bold text-white mb-2 uppercase tracking-wide">
          Contact
        </h2>
        <div className="w-16 h-0.5 bg-blue-500 mb-6 mx-auto" />
        <p className="text-base text-slate-300 mb-10 max-w-2xl mx-auto">
          I am actively seeking fully funded PhD positions for 2027. If my research interests in
          safe learning, power-system control, or low-carbon energy align with your group, I would
          love to hear from you.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="p-6 bg-white/5 backdrop-blur-sm rounded border border-slate-700">
            <h3 className="text-white font-mono font-bold mb-4 text-sm uppercase tracking-wider">Contact Information</h3>
            <div className="space-y-3 text-left">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-sm font-mono">{profile.email}</span>
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span className="text-sm font-mono">{profile.phone}</span>
              </a>
              <div className="flex items-center gap-3 text-slate-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-sm font-mono">{profile.location}</span>
              </div>
            </div>
          </div>
          <div className="p-6 bg-white/5 backdrop-blur-sm rounded border border-slate-700">
            <h3 className="text-white font-mono font-bold mb-4 text-sm uppercase tracking-wider">Professional Profiles</h3>
            <div className="space-y-3 text-left">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <i className="fab fa-linkedin w-5 text-center" />
                <span className="text-sm font-mono">LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <i className="fas fa-envelope w-5 text-center" />
                <span className="text-sm font-mono">Email</span>
              </a>
              <a
                href={profile.cvUrl}
                download
                className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-colors"
              >
                <i className="fas fa-file-pdf w-5 text-center" />
                <span className="text-sm font-mono">Download CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm uppercase tracking-wider rounded transition-all"
          >
            Email Me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border-2 border-slate-600 hover:border-blue-500 text-slate-300 hover:text-white font-semibold text-sm uppercase tracking-wider rounded transition-all"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer ───────────────────────── */
function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-slate-500 text-sm font-mono">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="text-slate-600 text-sm mt-2 font-mono">
          Last updated: December 2026
        </p>
      </div>
    </footer>
  );
}

/* ───────────────────────── App ───────────────────────── */
export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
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
