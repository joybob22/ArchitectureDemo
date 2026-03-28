import Link from "next/link";

const links = [
  {
    href: "/",
    label: "Architecture"
  },
  {
    href: "/messages",
    label: "Messages"
  },
  {
    href: "/messages/1",
    label: "Message Detail"
  }
];

export function SiteHeader() {
  return (
    <header className="panel sticky top-6 z-10 flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-300/80">
          Full Stack Architecture Demo
        </p>
        <h1 className="mt-1 text-xl font-semibold text-white">
          Next.js frontend + Spring Boot backend
        </h1>
      </div>

      <nav className="flex flex-wrap gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-300/40 hover:bg-emerald-400/10 hover:text-white"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
