import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { SoundToggle } from './SoundToggle';

afterEach(() => vi.unstubAllGlobals());

it('hides the sound control without Web Audio', () => {
  vi.stubGlobal('AudioContext', undefined);
  const { container } = render(<SoundToggle />);
  expect(container).toBeEmptyDOMElement();
});

function mockAudio(state: 'running' | 'suspended') {
  const context = Object.assign(new EventTarget(), {
    state,
    currentTime: 0,
    resume: vi.fn().mockResolvedValue(undefined),
    close: vi.fn().mockResolvedValue(undefined),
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
      connect: (node: GainNode) => node,
      start: vi.fn(),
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

it('starts music immediately when autoplay is allowed', () => {
  const context = mockAudio('running');
  render(<SoundToggle />);
  expect(context.createOscillator).toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Sound on' })).toHaveAttribute('aria-pressed', 'true');
});

it('retries blocked playback on the first sound click and respects mute', () => {
  const context = mockAudio('suspended');
  render(<SoundToggle />);
  const button = screen.getByRole('button', { name: 'Play sound' });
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
  fireEvent.pointerDown(document.body);
  fireEvent.touchEnd(document.body);
  fireEvent.click(document.body);
  fireEvent.keyDown(document.body, { key: 'Enter' });
  expect(context.resume).toHaveBeenCalledTimes(5);
});
