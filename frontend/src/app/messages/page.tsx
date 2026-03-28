"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

import type { CreateMessageRequest, Message } from "@/models/message";
import { createMessage, getMessages } from "@/services/message-api";

const initialForm: CreateMessageRequest = {
  title: "",
  body: "",
  category: "architecture"
};

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [form, setForm] = useState<CreateMessageRequest>(initialForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadMessages() {
      try {
        const data = await getMessages();

        if (isMounted) {
          setMessages(data);
          setError(null);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load messages."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadMessages();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setError(null);

    try {
      const createdMessage = await createMessage(form);
      setMessages((currentMessages) => [createdMessage, ...currentMessages]);
      setForm(initialForm);
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Unable to save the message."
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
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

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Title
            </label>
            <input
              className="input"
              value={form.title}
              maxLength={80}
              onChange={(event) =>
                setForm((currentForm) => ({
                  ...currentForm,
                  title: event.target.value
                }))
              }
              placeholder="Feature-first backend"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Category
            </label>
            <input
              className="input"
              value={form.category}
              maxLength={40}
              onChange={(event) =>
                setForm((currentForm) => ({
                  ...currentForm,
                  category: event.target.value
                }))
              }
              placeholder="frontend, backend, integration"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Message
            </label>
            <textarea
              className="input min-h-36 resize-y"
              value={form.body}
              maxLength={300}
              onChange={(event) =>
                setForm((currentForm) => ({
                  ...currentForm,
                  body: event.target.value
                }))
              }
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
          <div className="mt-6 rounded-3xl border border-rose-400/25 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <p className="mt-6 text-sm text-slate-300">Loading messages...</p>
        ) : (
          <div className="mt-6 space-y-4">
            {messages.map((message) => (
              <article
                key={message.id}
                className="rounded-[26px] border border-white/10 bg-slate-950/40 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="chip">{message.category}</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {formatTimestamp(message.createdAt)}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {message.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  {message.body}
                </p>
                <Link
                  href={`/messages/${message.id}`}
                  className="mt-5 inline-flex text-sm font-medium text-emerald-300 hover:text-emerald-200"
                >
                  Open detail route
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
