import { useEffect, useRef, useState } from 'react';

// A quiet, looping electric-piano progression. Schedule with the audio clock
// so the notes stay in time even when animation frames are slow.
function playSkyline(context: AudioContext) {
  const master = context.createGain();
  master.gain.value = 0.14;
  master.connect(context.destination);

  function note(midi: number, start: number, length: number, gain: number) {
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(gain, start + 0.065);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + length);
    oscillator.connect(volume).connect(master);
    oscillator.start(start);
    oscillator.stop(start + length);
  }

  const chords = [
    [41, 57, 60, 64, 67],
    [40, 55, 59, 62, 67],
    [38, 53, 57, 60, 64],
    [43, 53, 57, 60, 62],
    [41, 57, 60, 64, 67],
    [40, 55, 59, 62, 67],
    [45, 55, 59, 60, 64],
    [43, 53, 59, 62, 69],
  ];
  let bar = 0;
  let next = context.currentTime;
  function schedule() {
    if (next < context.currentTime) next = context.currentTime;
    while (next < context.currentTime + 4) {
      const chord = chords[bar];
      chord.forEach((pitch, i) => note(pitch, next + i * 0.052, 5, i === 0 ? 0.65 : 0.28));
      note(chord[3] + 12, next + 1.2, 2.6, 0.13);
      note(chord[bar % 2 ? 1 : 2] + 12, next + 2, 2.3, 0.12);
      if (bar % 2) note(chord[2] + 12, next + 2.8, 2, 0.09);
      next += 3.2;
      bar = (bar + 1) % chords.length;
    }
  }
  schedule();
  const interval = window.setInterval(schedule, 1000);
  return () => {
    window.clearInterval(interval);
    master.gain.setTargetAtTime(0, context.currentTime, 0.03);
    window.setTimeout(() => void context.close(), 180);
  };
}

export function SoundToggle() {
  const audio = useRef<AudioContext | null>(null);
  const [enabled, setEnabled] = useState(true);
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
      if (running) stop ??= playSkyline(context);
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
