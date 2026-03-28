import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StructurePanel } from "@/components/architecture/structure-panel";

describe("StructurePanel", () => {
  it("renders the title and all structure items", () => {
    render(
      <StructurePanel
        title="Frontend Structure"
        items={["src/app/page.tsx", "src/services/message-api.ts"]}
      />
    );

    expect(screen.getByText("Frontend Structure")).toBeInTheDocument();
    expect(screen.getByText("src/app/page.tsx")).toBeInTheDocument();
    expect(screen.getByText("src/services/message-api.ts")).toBeInTheDocument();
  });
});
