import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteHeader } from "@/components/site-header";

describe("SiteHeader", () => {
  it("renders the title and navigation links", () => {
    render(<SiteHeader />);

    expect(screen.getByText("Full Stack Architecture Demo")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Next.js frontend + Spring Boot backend"
      })
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Architecture" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByRole("link", { name: "Messages" })).toHaveAttribute(
      "href",
      "/messages"
    );
    expect(screen.getByRole("link", { name: "Message Detail" })).toHaveAttribute(
      "href",
      "/messages/1"
    );
  });
});
