import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { RouteDemoCard } from "@/components/architecture/route-demo-card";

describe("RouteDemoCard", () => {
  it("renders the route title, description, and link target", () => {
    render(
      <RouteDemoCard
        href="/messages"
        title="Messages Route"
        description="Client-side page state fetches the list from the Spring API."
      />
    );

    expect(screen.getByText("Route Demo")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Messages Route/i })).toHaveAttribute(
      "href",
      "/messages"
    );
    expect(
      screen.getByText(
        "Client-side page state fetches the list from the Spring API."
      )
    ).toBeInTheDocument();
  });
});
