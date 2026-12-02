// Bloomfield Valley — tiny synthesized sounds, no audio files.
// WebAudio beeps and chirps: plant, water, harvest, coin, error, win.

let ctx = null;
let muted = false;

export function setMuted(m) {
  muted = m;
}

export function isMuted() {
  return muted;
}

function audioCtx() {
  if (!ctx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    } catch (e) {
      ctx = null;
    }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type, vol, when = 0) {
  if (muted) return;
  const ac = audioCtx();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ac.currentTime + when);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + when + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(ac.currentTime + when);
    osc.stop(ac.currentTime + when + dur + 0.02);
  } catch (e) {
    // Sound is garnish; never let it break the game.
  }
}

export function playPlant() {
  tone(392, 0.12, 'sine', 0.18);
  tone(523, 0.14, 'sine', 0.15, 0.08);
}

export function playWater() {
  tone(880, 0.1, 'sine', 0.1);
  tone(660, 0.12, 'sine', 0.1, 0.07);
  tone(440, 0.16, 'sine', 0.1, 0.14);
}

export function playHarvest() {
  tone(523, 0.1, 'triangle', 0.2);
  tone(659, 0.1, 'triangle', 0.2, 0.08);
  tone(784, 0.18, 'triangle', 0.2, 0.16);
}

export function playCoin() {
  tone(988, 0.09, 'square', 0.08);
  tone(1319, 0.16, 'square', 0.08, 0.07);
}

export function playError() {
  tone(180, 0.18, 'sawtooth', 0.08);
}

export function playQuest() {
  tone(523, 0.1, 'triangle', 0.18);
  tone(659, 0.1, 'triangle', 0.18, 0.09);
  tone(784, 0.1, 'triangle', 0.18, 0.18);
  tone(1047, 0.22, 'triangle', 0.18, 0.27);
}

export function playDay() {
  tone(330, 0.14, 'sine', 0.12);
  tone(415, 0.2, 'sine', 0.12, 0.1);
}
