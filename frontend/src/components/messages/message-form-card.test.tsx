import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { MessageFormCard } from "@/components/messages/message-form-card";

describe("MessageFormCard", () => {
  it("renders the current form state and notifies field changes", async () => {
    const user = userEvent.setup();
    const onFieldChange = vi.fn();
    const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) =>
      event.preventDefault()
    );

    render(
      <MessageFormCard
        form={{
          title: "Initial title",
          body: "Initial body",
          category: "architecture"
        }}
        isSaving={false}
        onFieldChange={onFieldChange}
        onSubmit={onSubmit}
      />
    );

    expect(screen.getByDisplayValue("Initial title")).toBeInTheDocument();
    expect(screen.getByDisplayValue("architecture")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Initial body")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Title"), {
      target: {
        value: "Updated title"
      }
    });
    await user.click(screen.getByRole("button", { name: "POST to Spring Boot" }));

    expect(onFieldChange).toHaveBeenCalledWith("title", "Updated title");
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it("shows the saving label and disables submit when saving", () => {
    render(
      <MessageFormCard
        form={{
          title: "",
          body: "",
          category: "architecture"
        }}
        isSaving
        onFieldChange={vi.fn()}
        onSubmit={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Saving..." })).toBeDisabled();
  });
});
