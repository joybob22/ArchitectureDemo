import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RuntimeSplitPanel } from "@/components/architecture/runtime-split-panel";

describe("RuntimeSplitPanel", () => {
  it("renders both runtime cards", () => {
    render(<RuntimeSplitPanel />);

    expect(screen.getByText("Runtime Split")).toBeInTheDocument();
    expect(screen.getByText("Frontend")).toBeInTheDocument();
    expect(screen.getByText("Next.js App Router")).toBeInTheDocument();
    expect(screen.getByText("Backend")).toBeInTheDocument();
    expect(screen.getByText("Spring Boot REST API")).toBeInTheDocument();
  });
});
