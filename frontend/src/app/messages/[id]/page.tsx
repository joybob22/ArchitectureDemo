"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import type { Message } from "@/models/message";
import { getMessageById } from "@/services/message-api";

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short"
  }).format(new Date(value));
}

export default function MessageDetailPage() {
  const params = useParams<{ id: string }>();
  const messageId = Number(params.id);

  const [message, setMessage] = useState<Message | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isInteger(messageId)) {
      setError("The route parameter is not a valid numeric id.");
      setIsLoading(false);
      return;
    }

    let isMounted = true;

    async function loadMessage() {
      try {
        const data = await getMessageById(messageId);

        if (isMounted) {
          setMessage(data);
          setError(null);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load the selected message."
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    void loadMessage();

    return () => {
      isMounted = false;
    };
  }, [messageId]);

  return (
    <div className="space-y-6">
      <Link
        href="/messages"
        className="inline-flex text-sm font-medium text-emerald-300 hover:text-emerald-200"
      >
        Back to messages
      </Link>

      <section className="panel px-7 py-8">
        <p className="section-title">Dynamic Route</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">
          {`/messages/${params.id}`}
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
          This page reads the id from the URL, calls the API service, and owns
          its own loading and error state locally.
        </p>

        {isLoading ? (
          <p className="mt-8 text-sm text-slate-300">Loading message...</p>
        ) : null}

        {error ? (
          <div className="mt-8 rounded-3xl border border-rose-400/25 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">
            {error}
          </div>
        ) : null}

        {message ? (
          <article className="mt-8 rounded-[28px] border border-white/10 bg-slate-950/40 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="chip">{message.category}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {formatTimestamp(message.createdAt)}
              </span>
            </div>

            <h3 className="mt-5 text-3xl font-semibold text-white">
              {message.title}
            </h3>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
              {message.body}
            </p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <dt className="text-xs uppercase tracking-[0.24em] text-slate-400">
                  Message Id
                </dt>
                <dd className="mt-2 text-lg font-semibold text-white">
                  {message.id}
                </dd>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <dt className="text-xs uppercase tracking-[0.24em] text-slate-400">
                  API Source
                </dt>
                <dd className="mt-2 text-lg font-semibold text-white">
                  <code className="rounded bg-white/10 px-2 py-1 font-mono text-sm text-emerald-200">
                    {`/api/messages/${message.id}`}
                  </code>
                </dd>
              </div>
            </dl>
          </article>
        ) : null}
      </section>
    </div>
  );
}
