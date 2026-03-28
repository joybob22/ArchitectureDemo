import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MessageListItem } from "@/components/messages/message-list-item";

describe("MessageListItem", () => {
  it("renders a message summary and detail link", () => {
    render(
      <MessageListItem
        message={{
          id: 4,
          title: "Live sanity check",
          body: "Posted while both servers were running.",
          category: "integration",
          createdAt: "2026-03-28T10:48:02.63642"
        }}
      />
    );

    expect(screen.getByText("integration")).toBeInTheDocument();
    expect(screen.getByText("Live sanity check")).toBeInTheDocument();
    expect(
      screen.getByText("Posted while both servers were running.")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open detail route" })).toHaveAttribute(
      "href",
      "/messages/4"
    );
  });
});
