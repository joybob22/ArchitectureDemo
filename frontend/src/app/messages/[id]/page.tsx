"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { MessageDetailCard } from "@/components/messages/message-detail-card";
import type { Message } from "@/models/message";
import { getMessageById } from "@/services/message-api";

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

      <MessageDetailCard
        routePath={`/messages/${params.id}`}
        isLoading={isLoading}
        error={error}
        message={message}
      />
    </div>
  );
}
