import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import MessagesPage from "@/app/messages/page";
import * as messageApi from "@/services/message-api";

vi.mock("@/services/message-api", () => ({
  createMessage: vi.fn(),
  getMessages: vi.fn()
}));

const mockedGetMessages = vi.mocked(messageApi.getMessages);
const mockedCreateMessage = vi.mocked(messageApi.createMessage);

describe("MessagesPage", () => {
  it("loads and renders messages from the API service", async () => {
    mockedGetMessages.mockResolvedValue([
      {
        id: 1,
        title: "Loaded message",
        body: "Fetched from the API service.",
        category: "frontend",
        createdAt: "2026-03-28T10:00:00"
      }
    ]);

    render(<MessagesPage />);

    expect(screen.getByText("Loading messages...")).toBeInTheDocument();
    expect(await screen.findByText("Loaded message")).toBeInTheDocument();
    expect(screen.getByText("1 records")).toBeInTheDocument();
  });

  it("submits a new message and prepends it to the local list", async () => {
    const user = userEvent.setup();

    mockedGetMessages.mockResolvedValue([]);
    mockedCreateMessage.mockResolvedValue({
      id: 4,
      title: "New message",
      body: "Created inside the test.",
      category: "integration",
      createdAt: "2026-03-28T10:30:00"
    });

    render(<MessagesPage />);

    expect(
      await screen.findByText("No messages yet. Use the form to create the first one.")
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText("Title"), "New message");
    await user.clear(screen.getByLabelText("Category"));
    await user.type(screen.getByLabelText("Category"), "integration");
    await user.type(
      screen.getByLabelText("Message"),
      "Created inside the test."
    );

    await user.click(screen.getByRole("button", { name: "POST to Spring Boot" }));

    await waitFor(() => {
      expect(mockedCreateMessage).toHaveBeenCalledWith({
        title: "New message",
        body: "Created inside the test.",
        category: "integration"
      });
    });

    expect(await screen.findByText("New message")).toBeInTheDocument();
    expect(screen.getByText("1 records")).toBeInTheDocument();
  });
});
