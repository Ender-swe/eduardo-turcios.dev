import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SoundToggle } from "./SoundToggle";

afterEach(() => vi.unstubAllGlobals());

it("enables music by default and retries blocked playback until muted", () => {
  const context = Object.assign(new EventTarget(), {
    state: "suspended",
    resume: vi.fn().mockResolvedValue(undefined),
    close: vi.fn().mockResolvedValue(undefined),
  });
  vi.stubGlobal("AudioContext", class { constructor() { return context; } });
  render(<SoundToggle />);
  const button = screen.getByRole("button", { name: "Sound on" });
  expect(button).toHaveAttribute("aria-pressed", "true");
  expect(button).toHaveAttribute("data-playing", "false");
  expect(context.resume).toHaveBeenCalledOnce();
  fireEvent.click(document.body);
  expect(context.resume).toHaveBeenCalledTimes(2);
  fireEvent.click(button);
  expect(button).toHaveTextContent("Sound off");
  expect(context.close).toHaveBeenCalledOnce();
  fireEvent.keyDown(document.body, { key: "Enter" });
  expect(context.resume).toHaveBeenCalledTimes(2);
});
