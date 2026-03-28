import Link from "next/link";

const frontendStructure = [
  "src/app/page.tsx",
  "src/app/messages/page.tsx",
  "src/app/messages/[id]/page.tsx",
  "src/models/message.ts",
  "src/services/message-api.ts"
];

const backendStructure = [
  "message/MessageController.java",
  "message/MessageService.java",
  "message/MessageRepository.java",
  "message/MessageEntity.java",
  "message/dto/CreateMessageRequest.java",
  "message/dto/MessageResponse.java"
];

const routeCards = [
  {
    href: "/messages",
    title: "Messages Route",
    description:
      "Client-side page state fetches the list from the Spring API and posts new messages."
  },
  {
    href: "/messages/1",
    title: "Dynamic Detail Route",
    description:
      "A dynamic route fetches a single record using the message id from the URL."
  }
];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="panel px-7 py-8">
          <p className="section-title">Demo Goals</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white">
            Show a split full stack setup where Next.js and Spring Boot run
            separately but communicate cleanly over HTTP.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
            The frontend owns routing, typed models, API service modules, and
            page-local React state. The backend keeps the
            controller-service-repository-entity-dto pattern inside a
            feature-first package.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="chip">Frontend: http://localhost:3000</span>
            <span className="chip">Backend: http://localhost:8080</span>
            <span className="chip">API: /api/messages</span>
          </div>
        </div>

        <div className="panel flex flex-col justify-between px-7 py-8">
          <div>
            <p className="section-title">Runtime Split</p>
            <div className="mt-5 space-y-4">
              <div className="rounded-3xl border border-emerald-300/15 bg-emerald-400/10 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-300/80">
                  Frontend
                </p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Next.js App Router
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Renders routes and calls the backend through a dedicated API
                  service file.
                </p>
              </div>
              <div className="rounded-3xl border border-sky-300/15 bg-sky-400/10 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-sky-300/80">
                  Backend
                </p>
                <p className="mt-2 text-lg font-semibold text-white">
                  Spring Boot REST API
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Exposes `/api/messages`, persists message entities with JPA,
                  and returns DTOs to the frontend.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="panel px-7 py-8">
          <p className="section-title">Frontend Structure</p>
          <ul className="mt-5 space-y-3 font-mono text-sm text-slate-200">
            {frontendStructure.map((entry) => (
              <li
                key={entry}
                className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3"
              >
                {entry}
              </li>
            ))}
          </ul>
        </div>

        <div className="panel px-7 py-8">
          <p className="section-title">Backend Feature Package</p>
          <ul className="mt-5 space-y-3 font-mono text-sm text-slate-200">
            {backendStructure.map((entry) => (
              <li
                key={entry}
                className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3"
              >
                {entry}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {routeCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="panel block px-7 py-8 transition hover:-translate-y-1 hover:border-emerald-300/25 hover:bg-white/10"
          >
            <p className="section-title">Route Demo</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">
              {card.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
              {card.description}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
