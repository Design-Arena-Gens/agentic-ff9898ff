import Image from "next/image";

const stats = [
  { label: "Max Flow Rate", value: "420 m³/hr" },
  { label: "Energy Savings", value: "32%" },
  { label: "Uptime Reliability", value: "99.4%" },
  { label: "Warranty", value: "5 years" },
];

const features = [
  {
    title: "Smart Performance Loop",
    description:
      "Adaptive RPM control balances demand spikes, trimming power draw while maintaining constant discharge pressure.",
  },
  {
    title: "Industrial Armor Build",
    description:
      "Marine-grade stainless housing with ceramic seals, corrosion-resistant impeller, and IP68 sealed electronics.",
  },
  {
    title: "Modular Skid System",
    description:
      "Pre-plumbed base ships ready to deploy, connecting to existing manifolds with zero on-site welding.",
  },
  {
    title: "Predictive Analytics",
    description:
      "Edge sensors stream vibration, flow, and temp data to AquaPulse Cloud for downtime alerts and actionable insights.",
  },
  {
    title: "Rapid Service Access",
    description:
      "Tool-less service hatch reveals cartridge filters and quick-swap impeller assembly, cutting maintenance windows in half.",
  },
  {
    title: "Seamless Integrations",
    description:
      "Open MODBUS/TCP and BACnet support, paired with REST APIs for integrating with plant SCADA or facility dashboards.",
  },
];

const specs = [
  { label: "Motor Output", value: "18.5 kW (3-phase)" },
  { label: "Max Head", value: "68 m / 223 ft" },
  { label: "Operating Temp", value: "-10°C to 85°C" },
  { label: "Voltage Range", value: "200-480 VAC" },
  { label: "Ingress Rating", value: "IP68 / NEMA 6" },
  { label: "Materials", value: "316L stainless, Viton seals" },
];

const testimonials = [
  {
    quote:
      "The AquaPulse platform lets our team see anomalies days before a shutdown would happen. It paid for itself in the first quarter.",
    author: "Morgan Lee",
    role: "Facility Engineer, Hydronix Manufacturing",
  },
  {
    quote:
      "Installation took less than four hours with the modular skid. Power consumption dropped 27% compared to our prior pumps.",
    author: "Ravi Patel",
    role: "Operations Director, Pacific Agritech",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-[-240px] h-[520px] bg-gradient-to-b from-sky-500/40 via-cyan-500/20 to-slate-950 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/20 text-sky-400 ring-1 ring-sky-500/40">
            <span className="text-lg font-semibold">AQ</span>
          </span>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              AquaPulse
            </p>
            <p className="text-base font-semibold text-slate-200">
              Centrifugal Systems
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-white">
            Features
          </a>
          <a href="#specs" className="transition hover:text-white">
            Specs
          </a>
          <a href="#testimonials" className="transition hover:text-white">
            Stories
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>
        <a
          href="#contact"
          className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
        >
          Request Quote
        </a>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-32 px-6 pb-24 lg:px-8">
        <section className="relative flex flex-col gap-12 pt-16 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/60 px-4 py-2 text-xs uppercase tracking-[0.25em] text-slate-300">
              New Release · 2024 Series
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Drive unstoppable water flow with intelligent pump automation.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              AquaPulse combines a high-efficiency centrifugal pump with
              predictive telemetry and remote orchestration. Deliver consistent
              pressure, eliminate downtime, and slash operating costs across
              municipal, agricultural, and industrial installations.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
              >
                Schedule a Live Demo
              </a>
              <a
                href="#specs"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:text-white"
              >
                Download Spec Sheet
              </a>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 shadow-inner shadow-sky-500/10"
                >
                  <p className="text-sm text-slate-400">{stat.label}</p>
                  <p className="mt-1 text-xl font-semibold text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-sky-500/10 blur-2xl" />
            <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-800/80 p-6 shadow-2xl shadow-sky-500/20 backdrop-blur">
              <div className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                  <span>Flow Monitor</span>
                  <span>Realtime</span>
                </div>
                <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
                  <Image
                    src="/pump-blueprint.svg"
                    alt="AquaPulse pump cutaway"
                    fill
                    priority
                    className="object-contain p-6"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-slate-300">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Discharge
                    </p>
                    <p className="text-lg font-semibold text-white">118 PSI</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Energy Draw
                    </p>
                    <p className="text-lg font-semibold text-white">12.4 kWh</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Vibration
                    </p>
                    <p className="text-lg font-semibold text-white">
                      0.36 mm/s
                    </p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Status
                    </p>
                    <p className="text-lg font-semibold text-emerald-400">
                      Optimal
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="space-y-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Engineered for relentless throughput and smart oversight.
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Every AquaPulse unit combines mechanical resilience with connected
              intelligence, ensuring every gallon pumped is tracked, optimized,
              and protected.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group flex flex-col gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 transition hover:border-sky-500/50 hover:bg-slate-900/70"
              >
                <span className="h-1 w-12 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 transition group-hover:scale-x-110" />
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-12 rounded-3xl border border-slate-800/70 bg-slate-900/50 p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Built to run nonstop in the harshest environments.
            </h2>
            <p className="text-lg text-slate-300">
              The reinforced volute, dual mechanical seals, and dynamic cooling
              channels allow AquaPulse to operate in extreme climates without
              cavitation or overheating. Remote firmware updates keep control
              logic tuned with zero downtime.
            </p>
            <ul className="grid grid-cols-1 gap-3 text-sm text-slate-300 sm:grid-cols-2">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <span>Self-priming design handles sediment-heavy water.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <span>Acoustic dampening reduces operating noise by 40%.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <span>Heat-exchange manifold keeps bearings below 45°C.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <span>Cloud-based diagnostics accessible from any device.</span>
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-sky-500/10 via-cyan-500/10 to-transparent blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950/60 shadow-2xl shadow-sky-500/20">
              <Image
                src="/pump-blueprint.svg"
                alt="Exploded view of AquaPulse pump"
                width={640}
                height={480}
                className="w-full bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8"
              />
            </div>
          </div>
        </section>

        <section
          id="specs"
          className="grid gap-10 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-10 md:grid-cols-[1fr_1.2fr]"
        >
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Technical specifications
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Verified performance metrics to help engineering teams model
              throughput, power consumption, and system compatibility.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-5"
              >
                <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {spec.label}
                </dt>
                <dd className="mt-2 text-lg font-semibold text-white">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section
          id="testimonials"
          className="grid gap-6 rounded-3xl border border-slate-800/80 bg-slate-900/50 p-10 md:grid-cols-2"
        >
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.author}
              className="flex flex-col gap-6 rounded-3xl border border-slate-800/70 bg-slate-950/60 p-8 shadow-lg shadow-sky-500/10"
            >
              <p className="text-lg italic text-slate-200">
                “{testimonial.quote}”
              </p>
              <footer className="text-sm text-slate-400">
                <p className="font-semibold text-slate-100">
                  {testimonial.author}
                </p>
                <p>{testimonial.role}</p>
              </footer>
            </blockquote>
          ))}
        </section>

        <section
          id="contact"
          className="grid gap-10 rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-10 lg:grid-cols-[1fr_1fr]"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Ready to move more water with less energy?
            </h2>
            <p className="text-lg text-slate-300">
              Our engineers will audit your current pumping infrastructure and
              deliver a custom deployment roadmap in under 48 hours.
            </p>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-sky-300">
                  24/7
                </span>
                <span>Round-the-clock monitoring and dispatch support.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-sky-300">
                  48h
                </span>
                <span>Deployment readiness report delivered within 2 days.</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-sky-300">
                  ISO
                </span>
                <span>ISO 9001 and 14001 compliant manufacturing.</span>
              </li>
            </ul>
          </div>
          <form className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm">
                <span className="text-slate-300">Name</span>
                <input
                  type="text"
                  placeholder="Alex Rivera"
                  className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm">
                <span className="text-slate-300">Company</span>
                <input
                  type="text"
                  placeholder="Rivera Utilities"
                  className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-slate-300">Email</span>
              <input
                type="email"
                placeholder="you@company.com"
                className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-slate-300">Project Scope</span>
              <textarea
                rows={4}
                placeholder="Describe your pumping requirements, volume targets, and timeline…"
                className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/30 transition hover:bg-sky-400"
            >
              Send Project Brief
            </button>
            <p className="text-xs text-slate-500">
              By submitting, you agree to the AquaPulse privacy policy and to
              receive operational updates.
            </p>
          </form>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} AquaPulse Systems. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition hover:text-slate-300">
              Privacy
            </a>
            <a href="#" className="transition hover:text-slate-300">
              Terms
            </a>
            <a href="#" className="transition hover:text-slate-300">
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
