
const principles = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Start with the purpose, the people using the solution, and the problem it needs to solve.",
  },
  {
    number: "02",
    title: "Plan with clarity",
    description:
      "Establish the structure, functionality, and direction before moving into development.",
  },
  {
    number: "03",
    title: "Build with purpose",
    description:
      "Bring the solution together with attention to usability, performance, and practical value.",
  },
];

export default function Approach() {
  return (
    <section className="border-y border-white/10 bg-[#111f36]/60">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#83c5ff] uppercase">
            How I approach projects
          </p>

          <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
            Good solutions start with clear thinking.
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#a5b5ca] sm:text-base">
            A useful digital product is more than how it looks.
            It should solve a real problem and make the experience
            straightforward for the people using it.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {principles.map((principle) => (
            <div key={principle.number} className="border-t border-[#83c5ff]/30 pt-6">
              <span className="text-sm font-semibold text-[#83c5ff]">
                {principle.number}
              </span>

              <h3 className="mt-5 text-xl font-semibold text-white">
                {principle.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#a5b5ca]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
