import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SoundToggle } from './SoundToggle';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('hides the sound control without Web Audio', () => {
  vi.stubGlobal('AudioContext', undefined);
  const { container } = render(<SoundToggle />);
  expect(container).toBeEmptyDOMElement();
});

function mockAudio(state: 'running' | 'suspended') {
  const notes: { time: number; frequency: number }[] = [];
  const context = Object.assign(new EventTarget(), {
    notes,
    state,
    currentTime: 0,
    sampleRate: 100,
    resume: vi.fn().mockResolvedValue(undefined),
    close: vi.fn().mockResolvedValue(undefined),
    createBuffer: (_channels: number, length: number) => ({
      getChannelData: () => new Float32Array(length),
    }),
    createConvolver: () => ({ connect: vi.fn() }),
    createStereoPanner: () => ({ pan: { value: 0 }, connect: vi.fn() }),
    createPeriodicWave: vi.fn(),
    createGain: () => ({
      connect: vi.fn(),
      gain: {
        value: 0,
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
        setTargetAtTime: vi.fn(),
      },
    }),
    createOscillator: vi.fn(() => ({
      frequency: { value: 0 },
      detune: { value: 0 },
      setPeriodicWave: vi.fn(),
      connect: (node: GainNode) => node,
      start(time: number) {
        notes.push({ time, frequency: this.frequency.value });
      },
      stop: vi.fn(),
    })),
  });
  vi.stubGlobal(
    'AudioContext',
    class {
      constructor() {
        return context;
      }
    },
  );
  return context;
}

it('stays silent until the sound button is clicked even when autoplay is allowed', () => {
  const context = mockAudio('running');
  render(<SoundToggle />);
  const button = screen.getByRole('button', { name: 'Sound off' });
  expect(button).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(document.body);
  expect(context.createOscillator).not.toHaveBeenCalled();

  fireEvent.click(button);
  expect(context.createOscillator).toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Sound on' })).toHaveAttribute('aria-pressed', 'true');
});

it('repeats the opening after 16 bars and stops scheduling when muted', () => {
  vi.useFakeTimers();
  const context = mockAudio('running');
  render(<SoundToggle />);
  const button = screen.getByRole('button', { name: 'Sound off' });
  fireEvent.click(button);
  const opening = context.notes.slice();
  const loopSeconds = 16 * 4 * (60 / 88);
  for (let second = 1; second <= loopSeconds; second++) {
    context.currentTime = second;
    vi.advanceTimersByTime(1000);
  }
  expect(context.notes.slice(-opening.length)).toEqual(
    opening.map(({ time, frequency }) => ({
      time: expect.closeTo(time + loopSeconds, 4),
      frequency,
    })),
  );

  const noteCount = context.notes.length;
  fireEvent.click(button);
  context.currentTime += 10;
  vi.advanceTimersByTime(10000);
  expect(context.notes).toHaveLength(noteCount);
  expect(context.close).toHaveBeenCalledOnce();
});

it('retries blocked playback on a second sound click and respects mute', () => {
  const context = mockAudio('suspended');
  render(<SoundToggle />);
  const button = screen.getByRole('button', { name: 'Sound off' });
  fireEvent.click(button);
  expect(button).toHaveTextContent('Play sound');
  expect(button).toHaveAttribute('aria-pressed', 'false');
  expect(context.resume).toHaveBeenCalledOnce();
  fireEvent.click(button);
  expect(context.resume).toHaveBeenCalledTimes(2);
  expect(context.close).not.toHaveBeenCalled();

  context.state = 'running';
  act(() => {
    context.dispatchEvent(new Event('statechange'));
  });
  expect(button).toHaveTextContent('Sound on');
  expect(button).toHaveAttribute('data-playing', 'true');
  fireEvent.click(button);
  expect(button).toHaveTextContent('Sound off');
  context.state = 'suspended';
  fireEvent.keyDown(document.body, { key: 'Enter' });
  expect(context.resume).toHaveBeenCalledTimes(2);
});

it('retries on page interactions while autoplay is blocked', () => {
  const context = mockAudio('suspended');
  render(<SoundToggle />);
  fireEvent.keyDown(document.body, { key: 'Enter' });
  expect(context.resume).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Sound off' }));
  fireEvent.pointerDown(document.body);
  fireEvent.touchEnd(document.body);
  fireEvent.click(document.body);
  fireEvent.keyDown(document.body, { key: 'Enter' });
  expect(context.resume).toHaveBeenCalledTimes(5);
});
