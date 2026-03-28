import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MessageDetailCard } from "@/components/messages/message-detail-card";

describe("MessageDetailCard", () => {
  it("renders loading and error states", () => {
    const { rerender } = render(
      <MessageDetailCard
        routePath="/messages/4"
        isLoading
        error={null}
        message={null}
      />
    );

    expect(screen.getByText("Loading message...")).toBeInTheDocument();

    rerender(
      <MessageDetailCard
        routePath="/messages/4"
        isLoading={false}
        error="Unable to load the selected message."
        message={null}
      />
    );

    expect(
      screen.getByText("Unable to load the selected message.")
    ).toBeInTheDocument();
  });

  it("renders the loaded message details", () => {
    render(
      <MessageDetailCard
        routePath="/messages/4"
        isLoading={false}
        error={null}
        message={{
          id: 4,
          title: "Live sanity check",
          body: "Posted while both servers were running.",
          category: "integration",
          createdAt: "2026-03-28T10:48:02.63642"
        }}
      />
    );

    expect(screen.getByText("/messages/4")).toBeInTheDocument();
    expect(screen.getByText("Live sanity check")).toBeInTheDocument();
    expect(
      screen.getByText("Posted while both servers were running.")
    ).toBeInTheDocument();
    expect(screen.getByText("Message Id")).toBeInTheDocument();
    expect(screen.getByText("/api/messages/4")).toBeInTheDocument();
  });
});
