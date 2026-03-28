import { afterEach, describe, expect, it, vi } from "vitest";

import {
  createMessage,
  getMessageById,
  getMessages
} from "@/services/message-api";

const fetchMock = vi.fn();

describe("message-api", () => {
  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
  });

  it("requests the message collection with the expected headers", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify([{ id: 1, title: "Message" }]), {
        status: 200,
        headers: {
          "Content-Type": "application/json"
        }
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    await getMessages();

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8080/api/messages",
      {
        headers: {
          Accept: "application/json"
        }
      }
    );
  });

  it("posts a new message payload to the backend", async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          id: 4,
          title: "New message",
          body: "Created from the test",
          category: "integration",
          createdAt: "2026-03-28T10:00:00"
        }),
        {
          status: 201,
          headers: {
            "Content-Type": "application/json"
          }
        }
      )
    );
    vi.stubGlobal("fetch", fetchMock);

    await createMessage({
      title: "New message",
      body: "Created from the test",
      category: "integration"
    });

    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:8080/api/messages",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          title: "New message",
          body: "Created from the test",
          category: "integration"
        })
      })
    );
  });

  it("surfaces backend error messages for a single-message lookup", async () => {
    fetchMock.mockResolvedValue(
      new Response(JSON.stringify({ message: "Message 99 was not found." }), {
        status: 404,
        headers: {
          "Content-Type": "application/json"
        }
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    await expect(getMessageById(99)).rejects.toThrow(
      "Message 99 was not found."
    );
  });
});
