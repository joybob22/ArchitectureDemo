import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MessageFeedCard } from "@/components/messages/message-feed-card";

describe("MessageFeedCard", () => {
  it("renders a loading state", () => {
    render(<MessageFeedCard messages={[]} isLoading error={null} />);

    expect(screen.getByText("Loading messages...")).toBeInTheDocument();
    expect(screen.getByText("0 records")).toBeInTheDocument();
  });

  it("renders an error banner when the fetch fails", () => {
    render(
      <MessageFeedCard
        messages={[]}
        isLoading={false}
        error="Unable to load messages."
      />
    );

    expect(screen.getByText("Unable to load messages.")).toBeInTheDocument();
  });

  it("renders the empty state and loaded messages", () => {
    const { rerender } = render(
      <MessageFeedCard messages={[]} isLoading={false} error={null} />
    );

    expect(
      screen.getByText("No messages yet. Use the form to create the first one.")
    ).toBeInTheDocument();

    rerender(
      <MessageFeedCard
        messages={[
          {
            id: 1,
            title: "Feature-first packages",
            body: "Controller, service, repository, entity, and dto live together.",
            category: "backend",
            createdAt: "2026-03-28T10:00:00"
          }
        ]}
        isLoading={false}
        error={null}
      />
    );

    expect(screen.getByText("1 records")).toBeInTheDocument();
    expect(screen.getByText("Feature-first packages")).toBeInTheDocument();
  });
});
