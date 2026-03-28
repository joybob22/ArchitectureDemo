import type { FormEvent } from "react";

import type { CreateMessageRequest } from "@/models/message";

interface MessageFormCardProps {
  form: CreateMessageRequest;
  isSaving: boolean;
  onFieldChange: (field: keyof CreateMessageRequest, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function MessageFormCard({
  form,
  isSaving,
  onFieldChange,
  onSubmit
}: MessageFormCardProps) {
  return (
    <section className="panel px-7 py-8">
      <p className="section-title">Create Message</p>
      <h2 className="mt-4 text-3xl font-semibold text-white">
        Page-local state owns the form and the resulting list update.
      </h2>
      <p className="mt-4 text-sm leading-6 text-slate-300">
        This page talks to the backend through{" "}
        <code className="rounded bg-white/10 px-2 py-1 font-mono text-xs text-emerald-200">
          src/services/message-api.ts
        </code>
        , then updates its own local React state after a successful POST.
      </p>

      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <div>
          <label
            htmlFor="message-title"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Title
          </label>
          <input
            id="message-title"
            className="input"
            value={form.title}
            maxLength={80}
            onChange={(event) => onFieldChange("title", event.target.value)}
            placeholder="Feature-first backend"
            required
          />
        </div>

        <div>
          <label
            htmlFor="message-category"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Category
          </label>
          <input
            id="message-category"
            className="input"
            value={form.category}
            maxLength={40}
            onChange={(event) => onFieldChange("category", event.target.value)}
            placeholder="frontend, backend, integration"
            required
          />
        </div>

        <div>
          <label
            htmlFor="message-body"
            className="mb-2 block text-sm font-medium text-slate-200"
          >
            Message
          </label>
          <textarea
            id="message-body"
            className="input min-h-36 resize-y"
            value={form.body}
            maxLength={300}
            onChange={(event) => onFieldChange("body", event.target.value)}
            placeholder="Describe the architecture detail you want to send to the API."
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-emerald-400/50"
        >
          {isSaving ? "Saving..." : "POST to Spring Boot"}
        </button>
      </form>
    </section>
  );
}
