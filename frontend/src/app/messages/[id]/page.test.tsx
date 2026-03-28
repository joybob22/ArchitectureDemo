import React from "react";
import { render, screen } from "@testing-library/react";
import { useParams } from "next/navigation";
import { describe, expect, it, vi } from "vitest";

import MessageDetailPage from "@/app/messages/[id]/page";
import * as messageApi from "@/services/message-api";

vi.mock("@/services/message-api", () => ({
  getMessageById: vi.fn()
}));

vi.mock("next/navigation", () => ({
  useParams: vi.fn()
}));

const mockedUseParams = vi.mocked(useParams);
const mockedGetMessageById = vi.mocked(messageApi.getMessageById);

describe("MessageDetailPage", () => {
  it("loads a message based on the route id", async () => {
    mockedUseParams.mockReturnValue({ id: "4" });
    mockedGetMessageById.mockResolvedValue({
      id: 4,
      title: "Detail message",
      body: "Loaded from the API service.",
      category: "backend",
      createdAt: "2026-03-28T11:00:00"
    });

    render(<MessageDetailPage />);

    expect(screen.getByText("Loading message...")).toBeInTheDocument();
    expect(await screen.findByText("Detail message")).toBeInTheDocument();
    expect(mockedGetMessageById).toHaveBeenCalledWith(4);
  });

  it("shows a validation error for a non-numeric route id", async () => {
    mockedUseParams.mockReturnValue({ id: "abc" });

    render(<MessageDetailPage />);

    expect(
      await screen.findByText("The route parameter is not a valid numeric id.")
    ).toBeInTheDocument();
    expect(mockedGetMessageById).not.toHaveBeenCalled();
  });
});
