const runtimeCards = [
  {
    eyebrow: "Frontend",
    title: "Next.js App Router",
    description:
      "Renders routes and calls the backend through a dedicated API service file.",
    className: "border-emerald-300/15 bg-emerald-400/10",
    eyebrowClassName: "text-emerald-300/80"
  },
  {
    eyebrow: "Backend",
    title: "Spring Boot REST API",
    description:
      "Exposes `/api/messages`, persists message entities with JPA, and returns DTOs to the frontend.",
    className: "border-sky-300/15 bg-sky-400/10",
    eyebrowClassName: "text-sky-300/80"
  }
];

export function RuntimeSplitPanel() {
  return (
    <div className="panel flex flex-col justify-between px-7 py-8">
      <div>
        <p className="section-title">Runtime Split</p>
        <div className="mt-5 space-y-4">
          {runtimeCards.map((card) => (
            <div
              key={card.title}
              className={`rounded-3xl border p-5 ${card.className}`}
            >
              <p
                className={`text-sm uppercase tracking-[0.24em] ${card.eyebrowClassName}`}
              >
                {card.eyebrow}
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                {card.title}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
