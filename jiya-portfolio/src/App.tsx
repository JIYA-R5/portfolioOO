import { FaGithub as Github, FaLinkedin as Linkedin } from 'react-icons/fa';
import { useState, type FormEvent } from 'react';
import {
  Mail,
  ExternalLink,
  Code2,
  Copy,
  Check,
  Menu,
  X,
  FileText,
  ArrowDown,
} from 'lucide-react';
import {
  profileData,
  projectsData,
  skillsData,
  statsData,
  journeyData,
  type Project,
} from './data/portfolioData';

// Reusable Typed Component for each Project Card
function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="bg-white/75 backdrop-blur-md border border-white/90 shadow-xl shadow-slate-900/5 rounded-3xl p-5 flex flex-col justify-between hover:-translate-y-1.5 transition duration-300">
      <div>
        {/* Monitor Frame Preview */}
        <div className="bg-slate-900 rounded-2xl p-2.5 shadow-lg mb-5">
          <div className="rounded-xl overflow-hidden aspect-[16/10] flex flex-col">
            {project.theme === 'canteen' && (
              <div className="bg-amber-50 h-full flex flex-col">
                <div className="bg-amber-400 px-3 py-2 text-center">
                  <p className="text-[11px] font-extrabold text-slate-900">SVIT CANTEEN</p>
                  <p className="text-[8px] text-slate-800">"Fast Food At Your Fingertips"</p>
                </div>
                <div className="p-2.5 grid grid-cols-3 gap-1.5 flex-1">
                  {['Café', 'Thali', 'Snacks'].map((item) => (
                    <div
                      key={item}
                      className="bg-white rounded-md p-1.5 shadow-sm flex flex-col justify-between text-center"
                    >
                      <span className="text-[9px] font-bold text-slate-800">{item}</span>
                      <span className="text-[7px] bg-amber-400 text-slate-900 font-semibold rounded py-0.5">
                        Order
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.theme === 'agritrack' && (
              <div className="bg-stone-50 h-full flex">
                <div className="w-1/4 bg-emerald-900 p-2 text-white flex flex-col gap-1.5">
                  <span className="text-[8px] font-bold text-emerald-300">AgriTrack</span>
                  <span className="text-[7px] bg-emerald-800 px-1.5 py-0.5 rounded">Overview</span>
                  <span className="text-[7px] text-emerald-200/80 px-1.5">Sensors</span>
                  <span className="text-[7px] text-emerald-200/80 px-1.5">Reports</span>
                </div>
                <div className="flex-1 p-2.5 flex flex-col gap-2">
                  <span className="text-[9px] font-bold text-slate-800">Farm Analytics</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    <div className="bg-white p-1.5 rounded border border-stone-200 text-center">
                      <p className="text-[9px] font-bold text-emerald-600">68%</p>
                      <p className="text-[6px] text-slate-500">Moisture</p>
                    </div>
                    <div className="bg-white p-1.5 rounded border border-stone-200 text-center">
                      <p className="text-[9px] font-bold text-amber-600">27°C</p>
                      <p className="text-[6px] text-slate-500">Temp</p>
                    </div>
                    <div className="bg-white p-1.5 rounded border border-stone-200 text-center">
                      <p className="text-[9px] font-bold text-cyan-600">6.5</p>
                      <p className="text-[6px] text-slate-500">Soil pH</p>
                    </div>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 rounded p-1.5 text-[7px] text-emerald-800">
                    ✓ Irrigation schedule optimal
                  </div>
                </div>
              </div>
            )}

            {project.theme === 'skillora' && (
              <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-950 h-full p-3 flex items-center justify-between text-white">
                <div className="space-y-1.5 w-3/5">
                  <span className="text-[10px] font-extrabold text-cyan-300">Skillora</span>
                  <p className="text-[8px] font-semibold leading-tight text-slate-100">
                    Know Your Match. Bridge Your Gaps.
                  </p>
                  <span className="inline-block px-2 py-0.5 rounded bg-indigo-500 text-[7px] font-bold">
                    Analyze Resume
                  </span>
                </div>
                <div className="w-2/5 bg-white/10 border border-white/20 rounded-lg p-2 text-center">
                  <p className="text-[7px] text-slate-300">ATS Score</p>
                  <p className="text-sm font-extrabold text-emerald-400">86%</p>
                  <p className="text-[6px] text-cyan-200 mt-0.5">3 skills matched</p>
                </div>
              </div>
            )}
          </div>
          <div className="h-2 flex items-center justify-center mt-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-bold text-slate-900 mb-1.5">{project.title}</h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
          {project.description}
        </p>
      </div>

      <div>
        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-100/80 text-sky-800"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2.5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-emerald-500 hover:opacity-95 shadow-md shadow-cyan-500/20 transition"
          >
            {project.liveLabel}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition"
          >
            <Code2 className="w-3.5 h-3.5" />
            {project.repoLabel}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  // Typed React State hooks
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [senderName, setSenderName] = useState<string>('');
  const [senderEmail, setSenderEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [formStatus, setFormStatus] = useState<string>('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus(
      `Thanks ${senderName}! (Demo mode: connect Formspree or Web3Forms to receive emails live.)`
    );
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <div
      className="min-h-screen text-slate-900 antialiased selection:bg-teal-200 selection:text-teal-950"
      style={{
        background:
          'radial-gradient(circle at 10% 15%, rgba(186, 230, 253, 0.75) 0%, transparent 45%), radial-gradient(circle at 88% 20%, rgba(167, 243, 208, 0.65) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(196, 181, 253, 0.45) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(204, 251, 241, 0.75) 0%, transparent 45%), #f8fafc',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* ==================== STICKY CONSISTENT NAVBAR ==================== */}
      <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 lg:px-8">
        <nav className="max-w-6xl mx-auto bg-white/75 backdrop-blur-lg border border-white/90 shadow-lg shadow-slate-900/5 rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-teal-500/20 group-hover:scale-105 transition">
              {profileData.initials}
            </div>
            <span className="font-extrabold tracking-tight text-slate-900 text-lg">
              {profileData.brand}
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#home" className="hover:text-teal-600 transition">Home</a>
            <a href="#projects" className="hover:text-teal-600 transition">Projects</a>
            <a href="#skills" className="hover:text-teal-600 transition">Skills & Stats</a>
            <a href="#journey" className="hover:text-teal-600 transition">Journey & Connect</a>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-xl text-slate-700 hover:bg-white hover:text-slate-950 transition"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200/80 transition"
            >
              <FileText className="w-4 h-4" />
              Resume
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition"
            >
              Contact
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-700 hover:bg-white/80"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden max-w-6xl mx-auto mt-2 bg-white/90 backdrop-blur-lg border border-white rounded-2xl p-4 flex flex-col gap-2 text-sm font-semibold text-slate-700 shadow-xl">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 rounded-xl hover:bg-teal-50">Home</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 rounded-xl hover:bg-teal-50">Projects</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 rounded-xl hover:bg-teal-50">Skills & Stats</a>
            <a href="#journey" onClick={() => setMobileMenuOpen(false)} className="py-2 px-3 rounded-xl hover:bg-teal-50">Journey & Connect</a>
            <div className="pt-2 border-t border-slate-200 flex gap-2">
              <a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-200">
                Resume
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="flex-1 text-center py-2 rounded-xl bg-slate-900 text-white">
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ==================== 1. HERO SECTION ==================== */}
      <section id="home" className="min-h-screen pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-white shadow-sm text-xs font-bold tracking-wider text-teal-700 uppercase">
              <span>👋</span> Welcome to my portfolio
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900">
                Hi, I&apos;m {profileData.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-600">{profileData.tagline}</p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed max-w-xl">{profileData.bio}</p>

            <div className="flex flex-wrap gap-2.5">
              {profileData.highlights.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded-xl bg-white/75 border border-white shadow-sm text-xs font-semibold text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl font-semibold text-sm text-slate-800 bg-white/90 hover:bg-white border border-slate-200/80 shadow-sm transition hover:-translate-y-0.5"
              >
                Download Resume
              </a>

              <div className="flex items-center gap-2.5 ml-1">
                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 rounded-xl bg-white/90 hover:bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-slate-700 hover:text-blue-600 transition"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 rounded-xl bg-white/90 hover:bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-slate-700 hover:text-slate-950 transition"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Email"
                  className="w-11 h-11 rounded-xl bg-white/90 hover:bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-slate-700 hover:text-teal-600 transition"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Avatar Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-300/40" />
              <div className="absolute inset-4 rounded-full border-2 border-emerald-300/50" />

              <div className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-sky-100 via-teal-50 to-indigo-100 flex items-center justify-center">
                {/* Tip: Drop avatar.png in public/ and use <img src="/avatar.png" ... /> */}
                <div className="text-center p-6">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-white flex items-center justify-center text-3xl font-extrabold shadow-lg mb-3">
                    {profileData.initials}
                  </div>
                  <p className="text-xs font-semibold text-slate-600">
                    Add <code className="bg-white px-1.5 py-0.5 rounded">public/avatar.png</code> to show your photo
                  </p>
                </div>
              </div>

              <div className="absolute top-2 left-0 px-3.5 py-2 rounded-xl bg-white/95 shadow-lg border border-slate-100 text-xs font-semibold text-slate-800">
                🌱 Exploring DSA in Python
              </div>
              <div className="absolute bottom-4 right-0 px-3.5 py-2 rounded-xl bg-white/95 shadow-lg border border-slate-100 text-xs font-semibold text-slate-800">
                💻 Open to Internships
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-teal-700 transition"
          >
            Scroll to explore my journey <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* ==================== 2. PROJECTS SECTION ==================== */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-2 mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">My Projects</h2>
            <p className="text-sm sm:text-base text-slate-600">
              Selected Computer Engineering Projects • Deployed & Active
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projectsData.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              className="bg-white/75 backdrop-blur-md border border-white/90 shadow-md rounded-2xl px-6 py-4 text-center hover:bg-white transition"
            >
              <p className="text-sm font-bold text-slate-800">
                💡 Interested in building something together?
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Have a project or hackathon idea? Let&apos;s collaborate!
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 3. SKILLS & STATS SECTION ==================== */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-2 mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Skills & Stats</h2>
            <p className="text-sm sm:text-base text-slate-600">
              Technologies I work with & my current engineering progress
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {skillsData.map((group) => (
              <div
                key={group.category}
                className="bg-white/75 backdrop-blur-md border border-white/90 shadow-md rounded-2xl p-5"
              >
                <h3 className="text-sm font-bold text-teal-700 uppercase tracking-wider mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-lg bg-white text-xs font-semibold text-slate-700 border border-slate-200/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statsData.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/75 backdrop-blur-md border border-white/90 shadow-md rounded-2xl p-5 text-center"
              >
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-600">{stat.value}</p>
                <p className="text-xs font-semibold text-slate-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. JOURNEY & CONNECT SECTION ==================== */}
      <section id="journey" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">My Journey</h2>
              <p className="text-sm text-slate-600 mt-1">Education, milestones, and hands-on learning</p>
            </div>

            <div className="space-y-4">
              {journeyData.map((item) => (
                <div
                  key={item.title}
                  className={`bg-white/75 backdrop-blur-md border border-white/90 shadow-md rounded-2xl p-5 border-l-4 ${
                    item.accentColor === 'teal' ? 'border-l-teal-500' : 'border-l-cyan-500'
                  }`}
                >
                  <span className="text-xs font-bold text-teal-700 uppercase">{item.period}</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.subtitle}</p>
                  <p className="text-xs text-slate-500 mt-2">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="contact" className="lg:col-span-6">
            <div className="bg-white/75 backdrop-blur-md border border-white/90 shadow-xl rounded-3xl p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Let&apos;s Connect</h2>
                <p className="text-sm text-slate-600 mt-1">
                  Open to internships, hackathons, and collaborative tech projects.
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/90 border border-slate-200">
                <span className="text-xs sm:text-sm font-semibold text-slate-700 truncate">
                  {profileData.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-100 transition shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy Email
                    </>
                  )}
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Mehta"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Message</label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Jiya, I saw your portfolio..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-95 shadow-lg shadow-teal-500/20 transition"
                >
                  Send Message
                </button>
                {formStatus && (
                  <p className="text-xs font-semibold text-teal-700 text-center pt-1">{formStatus}</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-8 px-4 border-t border-white/60 text-center text-xs text-slate-500">
        <p>
          Designed & Built by <span className="font-bold text-slate-700">{profileData.name}</span> • SY Computer Engineering
        </p>
      </footer>
    </div>
  );
}