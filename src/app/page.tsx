import ScrollSideNav from '../components/ScrollSideNav';
import Link from 'next/link';
import { Suspense } from 'react';
import { HeroAvailabilityBadge, HeroHireButton, HeroOpenTo } from '../components/HeroFreelanceElements';
import { getEducation, getFeaturedCaseStudies, getMilestones, getResumeSettings } from '@/lib/content';

export default function Home() {
  const skills = [
    'Blazor',
    'ASP.NET',
    'Angular',
    'React',
    'TypeScript',
    'C#',
    'REST APIs',
    'SQL Server',
  ];

  const projects = getFeaturedCaseStudies();
  const educationList = getEducation();
  const resume = getResumeSettings();
  const milestones = getMilestones();

  return (
    <main>
      <ScrollSideNav />
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.18),transparent_25%),linear-gradient(to_bottom,rgba(15,23,42,1),rgba(2,6,23,1))]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          
          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Suspense fallback={null}>
                <HeroAvailabilityBadge />
              </Suspense>
              <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
                I build ASP.NET and Blazor web apps that businesses can rely on.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                I’m Yasmin Khalid, a Full Stack Developer building Blazor and Angular frontends on ASP.NET backends, with REST APIs,
                TypeScript, and SQL Server. I create responsive websites, internal business systems, and user-focused
                digital products for companies and growing teams.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-2xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-2xl shadow-emerald-500/20 transition hover:-translate-y-0.5"
                >
                  View Projects
                </a>
                <Suspense fallback={null}>
                  <HeroHireButton />
                </Suspense>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-[32px] bg-emerald-400/20 blur-3xl" />
              <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
                <div className="rounded-[28px] border border-white/10 bg-slate-900 p-8">
                  <div className="mb-8 flex items-center gap-4">
                    <div className="flex h-20 w-20 overflow-hidden rounded-2xl border border-white/20 bg-slate-800 shrink-0">
                      <img 
                        src="/Yasmin Khalid.jpg" 
                        alt="Yasmin Khalid" 
                        className="h-full w-full object-cover" 
                      />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold">Yasmin Khalid</h2>
                      <p className="text-sm text-slate-400">{resume.headline}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-2xl border border-white/10 bg-slate-800/80 p-4">
                      <p className="text-sm text-slate-400">Focus</p>
                      <p className="mt-1 font-medium text-white">Business web apps and internal enterprise systems</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-800/80 p-4">
                      <p className="text-sm text-slate-400">Strength</p>
                      <p className="mt-1 font-medium text-white">Test-driven delivery: over 80% automated test coverage with xUnit and Playwright</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-slate-800/80 p-4">
                      <p className="text-sm text-slate-400">Open to</p>
                      <Suspense fallback={null}>
                        <HeroOpenTo />
                      </Suspense>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="career" className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Career Progression</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl text-white">
              From intern to enterprise engineer
            </h2>
          </div>
          <Link
            href="/enterprise/full-time-work"
            className="shrink-0 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500 hover:text-slate-950"
          >
            View full timeline &rarr;
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {milestones.map((item) => (
            <div
              key={item.id}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-emerald-300/30 hover:bg-white/[0.07]"
            >
              <span className="text-xs font-mono font-medium text-emerald-400">{item.year}</span>
              <h3 className="mt-3 text-xl font-semibold text-white">{item.role}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.company}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{item.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Featured Projects</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl text-white">
            Work that shows both technical skill and product thinking
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            These projects are designed to highlight problem-solving, clean implementation, and the ability to build useful digital solutions.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-emerald-300/30 hover:bg-white/[0.07]"
            >
              <div className="mb-6 overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-4">
                <div className="relative h-44 w-full overflow-hidden rounded-[18px] border border-white/10 bg-slate-950/60">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex justify-end text-sm">
                <Link
                  href={`/portfolio/personal-projects/${project.slug}`}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold tracking-wide hover:bg-emerald-500 hover:text-slate-950 transition duration-200"
                >
                  Read Case Study &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="education" className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">Academic Background</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl text-white">
            Education & Foundations
          </h2>
          <p className="mt-4 text-slate-400 leading-relaxed">
            A strong academic grounding in software engineering, algorithms, and full-stack system design.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {educationList.map((edu) => (
            <div
              key={edu.id}
              className="group relative flex flex-col justify-between rounded-[28px] border border-white/10 bg-white/5 p-7 md:p-8 transition hover:-translate-y-1 hover:border-emerald-300/30 hover:bg-white/[0.07]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
                      {edu.badge}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-white/5 text-slate-400 text-xs font-medium">
                      {edu.type}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-medium text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-800/40">
                    {edu.year}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {edu.role}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300 mt-1.5 mb-4 font-medium">
                  <span className="text-white font-semibold">{edu.company}</span>
                  {edu.organization && edu.organization !== edu.company && (
                    <>
                      <span className="text-slate-600">&bull;</span>
                      <span className="text-slate-400">{edu.organization}</span>
                    </>
                  )}
                  <span className="text-slate-600">&bull;</span>
                  <span className="text-slate-400">{edu.location}</span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {edu.summary}
                </p>

                {edu.highlights.length > 0 && (
                  <div className="space-y-2.5 mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Key Highlights
                    </p>
                    {edu.highlights.map((point, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300 leading-normal">
                        <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {edu.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {edu.metrics && (
                  <div className="text-right shrink-0 ml-auto">
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      {edu.metrics.label}
                    </div>
                    <div className="text-sm font-bold text-emerald-400">
                      {edu.metrics.value}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 md:p-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-300">About Me</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Full stack developer who ships reliable enterprise software</h2>
            </div>
            <div className="space-y-5 leading-8 text-slate-300">
              <p>
                I’m a full stack developer with about two years of professional experience building enterprise systems in ASP.NET and Blazor. Before that, I built Angular applications in my first role and on side projects, and I work in React and TypeScript too. I care about tested, maintainable code and about how it works for the people who use it.
              </p>
              <p>
                Before engineering, I worked as a lecturer assistant and was active across university committees, which built my communication and leadership skills. I’ve even explained programming to five-year-olds through Minecraft. That experience helps me explain technical trade-offs to non-technical stakeholders and understand what clients actually need.
              </p>
              <p>
                I’m looking for a mid-level full stack role on an enterprise or product team, where I can own features end to end and grow with a strong team.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
