export function ArchitectureHero() {
  return (
    <div className="panel px-7 py-8">
      <p className="section-title">Demo Goals</p>
      <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-white">
        Show a split full stack setup where Next.js and Spring Boot run
        separately but communicate cleanly over HTTP.
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
        The frontend owns routing, typed models, API service modules, and
        page-local React state. The backend keeps the
        controller-service-repository-entity-dto pattern inside a feature-first
        package.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <span className="chip">Frontend: http://localhost:3000</span>
        <span className="chip">Backend: http://localhost:8080</span>
        <span className="chip">API: /api/messages</span>
      </div>
    </div>
  );
}
