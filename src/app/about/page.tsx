export default function About() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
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
