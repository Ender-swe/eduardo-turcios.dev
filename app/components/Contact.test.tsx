import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { profile as defaults } from "~/load-context";
import { Contact } from "./Contact";

const profile = { ...defaults, email: "test@example.org" };

describe("Contact", () => {
  it("omits email controls when the address is unset", () => {
    render(<Contact profile={{ ...profile, email: "" }} />);
    expect(screen.queryByRole("link", { name: "Email" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Copy email address" })).toBeNull();
  });

  it("copies the public address and announces success", async () => {
    const user = userEvent.setup();
    render(<Contact profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Copy email address" }));
    expect(await navigator.clipboard.readText()).toEqual(profile.email);
    expect(screen.getByRole("status")).toHaveTextContent("Email copied");
  });

  it("selects the address for manual copying if clipboard permission is denied", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValueOnce(new Error("Denied"));
    render(<Contact profile={profile} />);
    await user.click(screen.getByRole("button", { name: "Copy email address" }));
    expect(window.getSelection()?.toString()).toEqual(profile.email);
    expect(screen.getByRole("status")).toHaveTextContent("Email selected");
  });

  it("links to the website source on GitHub even without a resume", () => {
    render(<Contact profile={{ ...profile, resumeUrl: "" }} />);
    const link = screen.getByRole("link", { name: "View code" });
    expect(link).toHaveAttribute("href", "https://github.com/Ender-swe/eduardo-turcios.dev");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("opens the configured resume in a new tab", () => {
    const resumeUrl = "https://example.org/shared/resume";
    render(<Contact profile={{ ...profile, resumeUrl }} />);
    const link = screen.getByRole("link", { name: "View resume" });
    expect(link).toHaveAttribute("href", resumeUrl);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("hides the resume link when no URL is configured", () => {
    render(<Contact profile={{ ...profile, resumeUrl: "" }} />);
    expect(screen.queryByRole("link", { name: /resume/i })).toBeNull();
  });
});
