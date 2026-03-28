import type { Message } from "@/models/message";

import { MessageListItem } from "@/components/messages/message-list-item";
import { StatusBanner } from "@/components/messages/status-banner";

interface MessageFeedCardProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

export function MessageFeedCard({
  messages,
  isLoading,
  error
}: MessageFeedCardProps) {
  return (
    <section className="panel px-7 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="section-title">Message Feed</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">
            GET /api/messages
          </h2>
        </div>
        <span className="chip">{messages.length} records</span>
      </div>

      {error ? (
        <div className="mt-6">
          <StatusBanner message={error} />
        </div>
      ) : null}

      {isLoading ? (
        <p className="mt-6 text-sm text-slate-300">Loading messages...</p>
      ) : null}

      {!isLoading && !error && messages.length === 0 ? (
        <p className="mt-6 text-sm text-slate-300">
          No messages yet. Use the form to create the first one.
        </p>
      ) : null}

      {!isLoading && messages.length > 0 ? (
        <div className="mt-6 space-y-4">
          {messages.map((message) => (
            <MessageListItem key={message.id} message={message} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
