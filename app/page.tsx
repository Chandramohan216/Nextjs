const metrics = [
  { label: "Latency", value: "42ms", trend: "↓ 8% vs yesterday" },
  { label: "Pass Rate", value: "97.4%", trend: "↑ 1.2% this week" },
  { label: "Active Testers", value: "58", trend: "12 online now" },
];

const testSuites = [
  {
    name: "Payments Smoke",
    owner: "Team Mercury",
    nextRun: "Today · 4:30 PM",
    status: "Scheduled",
  },
  {
    name: "Checkout Regression",
    owner: "Team Apollo",
    nextRun: "Tomorrow · 9:00 AM",
    status: "Needs review",
  },
  {
    name: "Mobile Onboarding",
    owner: "Squad Vega",
    nextRun: "Mar 25 · 7:15 PM",
    status: "Running",
  },
];

const activity = [
  { time: "2m ago", entry: "Smoke suite finished on staging" },
  { time: "11m ago", entry: "New bug opened: Checkout spinner never stops" },
  { time: "43m ago", entry: "QA synced 124 screenshots" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 py-16 text-white">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
        <header className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-wide text-cyan-200/80">Testing Lab</p>
            <h1 className="mt-2 text-4xl font-semibold leading-tight">Unified QA cockpit</h1>
            <p className="mt-3 max-w-2xl text-base text-slate-100/80">
              Use this sandbox dashboard to validate layouts, cards, tables, and async states.
              Swap in your own data or connect it to a real API when you are ready.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="rounded-full bg-cyan-400/90 px-6 py-3 font-medium text-slate-950 shadow-lg shadow-cyan-400/40 transition hover:bg-cyan-300">
              Trigger Full Suite
            </button>
            <button className="rounded-full border border-white/30 px-6 py-3 font-medium text-white/80 hover:border-white hover:text-white">
              Add Data Source
            </button>
          </div>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <p className="text-sm text-white/70">{metric.label}</p>
              <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
              <p className="mt-1 text-sm text-emerald-300/80">{metric.trend}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Upcoming test suites</h2>
              <button className="text-sm text-cyan-200 hover:text-cyan-100">View schedule</button>
            </div>
            <div className="mt-4 space-y-3">
              {testSuites.map((suite) => (
                <div
                  key={suite.name}
                  className="rounded-2xl border border-white/10 bg-slate-900/60 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-medium">{suite.name}</p>
                      <p className="text-sm text-white/60">Owner · {suite.owner}</p>
                    </div>
                    <span className="rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-wide text-white/70">
                      {suite.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-white/70">Next run · {suite.nextRun}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
            <h2 className="text-xl font-semibold">Live activity</h2>
            <ul className="mt-4 space-y-4">
              {activity.map((item) => (
                <li key={item.entry} className="border-l border-cyan-400/50 pl-4">
                  <p className="text-xs uppercase tracking-wide text-cyan-200/80">{item.time}</p>
                  <p className="text-sm text-white/90">{item.entry}</p>
                </li>
              ))}
            </ul>
            <button className="mt-6 w-full rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 hover:border-white">
              Export log
            </button>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 p-8 text-center">
          <h2 className="text-2xl font-semibold">Need a different layout?</h2>
          <p className="mt-2 text-white/80">
            Duplicate this page, change the arrays above, or plug it into Storybook to compare
            states side-by-side.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-white px-6 py-3 font-medium text-slate-900">
              Duplicate Page
            </button>
            <button className="rounded-full border border-white/50 px-6 py-3 font-medium text-white/90">
              Open Figma Mock
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
