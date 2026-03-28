import Link from "next/link";

interface RouteDemoCardProps {
  href: string;
  title: string;
  description: string;
}

export function RouteDemoCard({
  href,
  title,
  description
}: RouteDemoCardProps) {
  return (
    <Link
      href={href}
      className="panel block px-7 py-8 transition hover:-translate-y-1 hover:border-emerald-300/25 hover:bg-white/10"
    >
      <p className="section-title">Route Demo</p>
      <h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
        {description}
      </p>
    </Link>
  );
}
