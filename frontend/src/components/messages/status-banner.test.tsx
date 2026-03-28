import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StatusBanner } from "@/components/messages/status-banner";

describe("StatusBanner", () => {
  it("renders the provided status message", () => {
    render(<StatusBanner message="Unable to load messages." />);

    expect(screen.getByText("Unable to load messages.")).toBeInTheDocument();
  });
});
