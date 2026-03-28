interface StructurePanelProps {
  title: string;
  items: string[];
}

export function StructurePanel({ title, items }: StructurePanelProps) {
  return (
    <div className="panel px-7 py-8">
      <p className="section-title">{title}</p>
      <ul className="mt-5 space-y-3 font-mono text-sm text-slate-200">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-2xl border border-white/10 bg-slate-950/40 px-4 py-3"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
