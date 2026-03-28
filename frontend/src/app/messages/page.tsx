"use client";

import { FormEvent, useEffect, useState } from "react";

import { MessageFeedCard } from "@/components/messages/message-feed-card";
import { MessageFormCard } from "@/components/messages/message-form-card";
import type { CreateMessageRequest, Message } from "@/models/message";
import { createMessage, getMessages } from "@/services/message-api";

const initialForm: CreateMessageRequest = {
  title: "",
  body: "",
  category: "architecture"
};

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

  function handleFieldChange(
    field: keyof CreateMessageRequest,
    value: string
  ) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value
    }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <MessageFormCard
        form={form}
        isSaving={isSaving}
        onFieldChange={handleFieldChange}
        onSubmit={handleSubmit}
      />
      <MessageFeedCard messages={messages} isLoading={isLoading} error={error} />
    </div>
  );
}
