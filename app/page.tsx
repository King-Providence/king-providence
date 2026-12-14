
const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive websites designed to communicate clearly and help businesses grow.",
  },
  {
    number: "02",
    title: "E-commerce Solutions",
    description:
      "Online stores and digital shopping experiences built around usability and business goals.",
  },
  {
    number: "03",
    title: "Landing Pages & Funnels",
    description:
      "Conversion-focused pages and sales systems that guide visitors towards taking action.",
  },
  {
    number: "04",
    title: "Digital Systems & Automation",
    description:
      "Practical digital solutions that simplify workflows, connect tools and reduce manual work.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-[#f5f2eb]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#" className="text-lg font-bold tracking-[0.18em]">
          KING <span className="text-[#c9a76a]">PROVIDENCE.</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-white/65 md:flex">
          <a href="#about" className="hover:text-[#c9a76a]">About</a>
          <a href="#services" className="hover:text-[#c9a76a]">What I Build</a>
          <a href="#contact" className="hover:text-[#c9a76a]">Contact</a>
        </div>
        <a
          href="#contact"
          className="rounded-full border border-[#c9a76a]/60 px-5 py-2.5 text-sm transition hover:bg-[#c9a76a] hover:text-black"
        >
          Let's Talk
        </a>
      </nav>

      <section className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-6 py-24">
        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.35em] text-[#c9a76a]">
          Digital Builder · Technology · Business
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-7xl lg:text-8xl">
          I build digital
          <br />
          <span className="text-[#c9a76a]">systems that work.</span>
        </h1>

        <p className="mt-8 max-w-2xl text-base leading-8 text-white/55 sm:text-lg">
          I&apos;m King Providence. I work at the intersection of technology,
          design and business, building useful digital experiences, websites
          and systems that solve real problems.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#services"
            className="rounded-full bg-[#c9a76a] px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#e0c18a]"
          >
            Explore What I Build ↗
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-7 py-4 text-sm transition hover:border-[#c9a76a]"
          >
            Get in Touch
          </a>
        </div>

        <div className="mt-24 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.2em] text-white/35">
          Building with purpose. Growing through execution.
        </div>
      </section>

      <section id="about" className="border-t border-white/10 bg-[#111111]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#c9a76a]">
              A little about me
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
              Beyond ideas.
              <br />
              Into execution.
            </h2>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-white/60">
              I&apos;m passionate about using technology and creative thinking
              to turn ideas into practical solutions.
            </p>
            <p className="mt-5 leading-8 text-white/45">
              My work spans website development, e-commerce, digital
              experiences, business systems and automation. I believe good
              technology should do more than look impressive. It should work,
              solve problems and create value.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-xs uppercase tracking-[0.3em] text-[#c9a76a]">
          What I build
        </p>
        <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">
          Ideas into useful solutions.
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.number}
              className="bg-[#0b0b0b] p-8 transition hover:bg-[#151515] sm:p-10"
            >
              <span className="text-sm text-[#c9a76a]">
                {service.number}
              </span>
              <h3 className="mt-8 text-2xl font-semibold">
                {service.title}
              </h3>
              <p className="mt-4 max-w-md leading-7 text-white/45">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111111]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c9a76a]">
            My approach
          </p>
          <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Designed to look good.
            <span className="text-[#c9a76a]"> Built to work.</span>
          </h2>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-28 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#c9a76a]">
          Have something in mind?
        </p>
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold sm:text-6xl">
          Let&apos;s build something useful.
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-7 text-white/50">
          Have a project, an idea or an opportunity? I&apos;d love to hear
          about it.
        </p>
        <a
          href="mailto:pro.digital.marketing100@gmail.com"
          className="mt-10 inline-block rounded-full bg-[#c9a76a] px-8 py-4 text-sm font-semibold text-black transition hover:bg-[#e0c18a]"
        >
          Start a Conversation ↗
        </a>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-white/40 sm:flex-row">
          <p>© 2026 King Providence. All rights reserved.</p>
          <p>Build Systems That Work.</p>
        </div>
      </footer>
    </main>
  );
}
