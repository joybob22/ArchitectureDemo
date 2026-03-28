import type { CreateMessageRequest, Message } from "@/models/message";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080/api";

async function parseResponse<T>(response: Response): Promise<T> {
  const contentType = response.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json")
    ? ((await response.json()) as T | { message?: string })
    : null;

  if (!response.ok) {
    const message =
      data &&
      typeof data === "object" &&
      "message" in data &&
      typeof data.message === "string"
        ? data.message
        : `Request failed with status ${response.status}.`;

    throw new Error(message);
  }

  return data as T;
}

export async function getMessages(): Promise<Message[]> {
  const response = await fetch(`${API_BASE_URL}/messages`, {
    headers: {
      Accept: "application/json"
    }
  });

  return parseResponse<Message[]>(response);
}

export async function getMessageById(id: number): Promise<Message> {
  const response = await fetch(`${API_BASE_URL}/messages/${id}`, {
    headers: {
      Accept: "application/json"
    }
  });

  return parseResponse<Message>(response);
}

export async function createMessage(
  payload: CreateMessageRequest
): Promise<Message> {
  const response = await fetch(`${API_BASE_URL}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });

  return parseResponse<Message>(response);
}
