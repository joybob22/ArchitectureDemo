import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ArchitectureHero } from "@/components/architecture/architecture-hero";

describe("ArchitectureHero", () => {
  it("renders the overview copy and runtime chips", () => {
    render(<ArchitectureHero />);

    expect(screen.getByText("Demo Goals")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /Show a split full stack setup/i
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Frontend: http://localhost:3000")).toBeInTheDocument();
    expect(screen.getByText("Backend: http://localhost:8080")).toBeInTheDocument();
    expect(screen.getByText("API: /api/messages")).toBeInTheDocument();
  });
});
