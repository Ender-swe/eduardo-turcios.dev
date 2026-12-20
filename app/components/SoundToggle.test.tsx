import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { MusicProvider, SoundToggle } from "./SoundToggle";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function mockAudio(state: AudioContextState) {
  const start = vi.fn();
  const context = Object.assign(new EventTarget(), {
    state,
    currentTime: 0,
    resume: vi.fn().mockResolvedValue(undefined),
    close: vi.fn().mockResolvedValue(undefined),
    createGain: () => ({
      connect: vi.fn(),
      gain: {
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
        setTargetAtTime: vi.fn(),
      },
    }),
    createOscillator: () => ({
      frequency: {},
      connect: (node: AudioNode) => node,
      start,
      stop: vi.fn(),
    }),
  });
  vi.stubGlobal("AudioContext", class { constructor() { return context; } });
  return { context, start };
}

it("plays immediately on load when autoplay is allowed", () => {
  const { start } = mockAudio("running");
  render(<MusicProvider><SoundToggle /></MusicProvider>);
  expect(start).toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Sound on" })).toHaveAttribute("aria-pressed", "true");
});

it("retries blocked autoplay on interaction and starts from the first sound click", () => {
  vi.useFakeTimers();
  const { context, start } = mockAudio("suspended");
  render(<MusicProvider><SoundToggle /></MusicProvider>);
  const button = screen.getByRole("button", { name: "Start sound" });
  expect(button).toHaveAttribute("aria-pressed", "false");
  expect(context.resume).toHaveBeenCalledOnce();
  fireEvent.click(document.body);
  expect(context.resume).toHaveBeenCalledTimes(2);
  fireEvent.click(button);
  expect(context.resume).toHaveBeenCalledTimes(3);
  expect(context.close).not.toHaveBeenCalled();
  act(() => {
    context.state = "running";
    context.dispatchEvent(new Event("statechange"));
  });
  expect(start).toHaveBeenCalled();
  expect(button).toHaveTextContent("Sound on");
  fireEvent.click(button);
  expect(button).toHaveTextContent("Sound off");
  vi.advanceTimersByTime(200);
  expect(context.close).toHaveBeenCalledOnce();
  fireEvent.keyDown(document.body, { key: "Enter" });
  expect(context.resume).toHaveBeenCalledTimes(3);
});

it("keeps the same music playing when the route replaces its controls", () => {
  const { context, start } = mockAudio("running");
  const view = (page: string) => (
    <MusicProvider><SoundToggle key={page} /></MusicProvider>
  );
  const { rerender } = render(view("home"));
  const notes = start.mock.calls.length;
  rerender(view("project"));
  expect(context.close).not.toHaveBeenCalled();
  expect(start).toHaveBeenCalledTimes(notes);
  expect(screen.getByRole("button", { name: "Sound on" })).toBeInTheDocument();
});
