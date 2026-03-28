import Link from "next/link";

import type { Message } from "@/models/message";

interface MessageListItemProps {
  message: Message;
}

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export function MessageListItem({ message }: MessageListItemProps) {
  return (
    <article className="rounded-[26px] border border-white/10 bg-slate-950/40 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="chip">{message.category}</span>
        <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
          {formatTimestamp(message.createdAt)}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">{message.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-300">{message.body}</p>
      <Link
        href={`/messages/${message.id}`}
        className="mt-5 inline-flex text-sm font-medium text-emerald-300 hover:text-emerald-200"
      >
        Open detail route
      </Link>
    </article>
  );
}
