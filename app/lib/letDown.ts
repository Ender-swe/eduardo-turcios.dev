// Radiohead, "Let Down" — instrumental arrangement of the final verse.
const beat = 60 / 88;
const chords = [
  [45, 52, 57, 61], // A
  [40, 52, 56, 59], // E
  [42, 49, 57, 61], // F#m
  [40, 52, 56, 59], // E
];

// Two bars per row, one MIDI pitch per eighth note. Zeros let a note ring.
const melody = [
  [57, 0, 0, 57, 0, 0, 0, 0, 57, 0, 0, 57, 0, 56, 0, 57],
  [56, 0, 0, 56, 0, 0, 0, 0, 56, 0, 0, 56, 0, 54, 0, 56],
  [54, 0, 0, 54, 0, 0, 0, 0, 54, 0, 0, 54, 52, 0, 54, 0],
  [52, 0, 0, 52, 0, 0, 0, 0, 52, 0, 54, 0, 56, 0, 0, 59],
  [57, 0, 0, 57, 0, 0, 0, 0, 57, 0, 0, 57, 56, 0, 57, 0],
  [56, 0, 0, 56, 0, 0, 0, 0, 56, 0, 56, 0, 54, 52, 0, 56],
  [54, 0, 0, 54, 0, 0, 0, 0, 54, 0, 54, 0, 52, 49, 0, 54],
  [52, 0, 54, 52, 0, 0, 0, 0, 52, 0, 52, 0, 54, 56, 0, 59],
];

// The higher voice enters on "one day" and answers the lower line three times.
// Each entry gives the beat, pitch and length within the second eight bars.
const harmony = [
  [0, 64, 1.5],
  [1.5, 69, 5.5],
  [7, 68, 1],
  [8, 64, 5.5],
  [14, 64, 1],
  [15, 69, 1],
  [16, 68, 1],
  [17, 66, 1],
  [18, 66, 3.5],
  [22, 64, 1],
  [23, 69, 1],
  [24, 68, 1],
  [25, 66, 1],
  [26, 64, 2.5],
  [29, 64, 0.5],
  [29.5, 69, 0.5],
  [30, 68, 0.5],
  [30.5, 66, 0.5],
  [31, 64, 1],
];

// Groups of five eighth notes shift the accents across the four-beat bars.
const picking = [81, 76, 80, 76].flatMap((top) => [73, 74, 73, 74, top]);

// Independent decays on the left and right let notes ring across the loop.
function createRoom(context: AudioContext) {
  const room = context.createConvolver();
  const impulse = context.createBuffer(2, context.sampleRate * 4, context.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const samples = impulse.getChannelData(channel);
    for (let i = 0; i < samples.length; i++) {
      samples[i] = (Math.random() * 2 - 1) * Math.exp((-6 * i) / samples.length);
    }
  }
  room.buffer = impulse;
  return room;
}

export function playLetDown(context: AudioContext) {
  const master = context.createGain();
  master.gain.value = 0.12;
  master.connect(context.destination);
  const room = createRoom(context);
  room.connect(master);

  function voice(harmonics: number[], pan: number, attack: number, sustain: number) {
    const wave = context.createPeriodicWave(new Float32Array(harmonics.length), harmonics);
    const output = context.createStereoPanner();
    output.pan.value = pan;
    output.connect(master);
    output.connect(room);

    return (midi: number, start: number, beats: number, level: number) => {
      const tone = context.createOscillator();
      tone.setPeriodicWave(wave);
      tone.frequency.value = 440 * 2 ** ((midi - 69) / 12);
      tone.detune.value = pan * 10;
      const end = start + beats * beat;
      const volume = context.createGain();
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(level, start + attack);
      volume.gain.exponentialRampToValueAtTime(level * sustain, end);
      volume.gain.exponentialRampToValueAtTime(0.0001, end + 1.3);
      tone.connect(volume).connect(output);
      tone.start(start);
      tone.stop(end + 1.3);
    };
  }

  const pad = voice([0, 1, 0.27, 0.11, 0.04], -0.12, 0.75, 0.48);
  const guitar = voice([0, 1, 0.48, 0.26, 0.13, 0.06, 0.04], -0.45, 0.012, 0.012);
  const piano = voice([0, 1, 0.54, 0.18, 0.11, 0.04, 0.015], 0.06, 0.018, 0.05);
  const high = voice([0, 1, 0.17, 0.07], 0.35, 0.16, 0.42);

  function playPhrase(index: number, start: number) {
    const chord = chords[index % chords.length];
    chord.forEach((pitch, i) => pad(pitch, start + i * 0.045, 8, i ? 0.105 : 0.32));
    piano(chord[0], start, 5, 0.4);
    piano(chord[1], start + 4 * beat, 4, 0.19);

    melody[index].forEach((pitch, i) => {
      const time = start + (i * beat) / 2;
      const step = index * 16 + i;
      guitar(picking[step % picking.length], time, 2.5, step % 5 === 4 ? 0.125 : 0.065);
      if (pitch) piano(pitch, time, 3, i % 8 === 0 || i === 3 ? 0.52 : 0.34);
    });

    const offset = (index - 4) * 8;
    for (const [at, pitch, length] of harmony) {
      if (at >= offset && at < offset + 8) high(pitch, start + (at - offset) * beat, length, 0.24);
    }
  }

  let index = 0;
  let next = context.currentTime;
  function schedule() {
    next = Math.max(next, context.currentTime);
    while (next < context.currentTime + 4) {
      playPhrase(index, next);
      next += 8 * beat;
      index = (index + 1) % melody.length;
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
