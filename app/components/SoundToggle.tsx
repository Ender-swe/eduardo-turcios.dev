import { useEffect, useRef, useState } from 'react';
import { playLetDown } from '~/lib/letDown';

export function SoundToggle() {
  const audio = useRef<AudioContext | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (!window.AudioContext) {
      setSupported(false);
      return;
    }
    if (!enabled) return;

    const context = new AudioContext();
    audio.current = context;
    let stop: (() => void) | undefined;

    // Browsers can leave resume() pending until a user gesture.
    function resume(event?: Event) {
      if (event?.target instanceof Element && event.target.closest('.sound')) return;
      if (context.state === 'suspended') void context.resume().catch(() => {});
    }

    function syncPlayback() {
      const running = context.state === 'running';
      setPlaying(running);
      if (running) stop ??= playLetDown(context);
    }

    context.addEventListener('statechange', syncPlayback);
    const gestures = ['pointerdown', 'touchend', 'click', 'keydown'];
    for (const gesture of gestures) window.addEventListener(gesture, resume, true);
    syncPlayback();
    resume();

    return () => {
      audio.current = null;
      for (const gesture of gestures) window.removeEventListener(gesture, resume, true);
      context.removeEventListener('statechange', syncPlayback);
      if (stop) stop();
      else void context.close();
    };
  }, [enabled]);

  if (!supported) return null;
  return (
    <button
      type='button'
      className='sound'
      onClick={() => {
        if (enabled && !playing) {
          void audio.current?.resume().catch(() => {});
          return;
        }
        setPlaying(false);
        setEnabled((value) => !value);
      }}
      title={enabled && !playing ? 'Play ambient music' : 'Toggle ambient music'}
      aria-pressed={playing}
      data-playing={playing}
    >
      <span className='wave' aria-hidden='true'>
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className='sr-only'>{playing ? 'Sound on' : enabled ? 'Play sound' : 'Sound off'}</span>
    </button>
  );
}
