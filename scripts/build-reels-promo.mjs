import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwright = require('/usr/local/share/bun-global/node_modules/playwright-core');

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'videos');
const CHECK_DIR = '/tmp/reels-check';
const OUT_MP4 = path.join(OUT_DIR, 'pashalan-reels-promo.mp4');
const OUT_POSTER = path.join(OUT_DIR, 'pashalan-reels-poster.jpg');
const TMP_WAV = '/tmp/pashalan-reels-audio.wav';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(CHECK_DIR, { recursive: true });

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;
const DURATION = 30.0;
const TOTAL_FRAMES = Math.round(FPS * DURATION); // 900 frames

// ---------------------------------------------------------------------------
// 1. SYNTHESIZE UPBEAT COMMERCIAL ELECTRONIC TRACK + TIMED SFX (124 BPM WAV)
// ---------------------------------------------------------------------------
function generateAudioWav(filePath, durationSec) {
  const sr = 44100;
  const totalSamples = Math.floor(sr * durationSec);
  const left = new Float32Array(totalSamples);
  const right = new Float32Array(totalSamples);

  const bpm = 124;
  const beatDur = 60 / bpm; // ~0.48387s
  const sixteenth = beatDur / 4;

  // Deterministic PRNG for clean hi-hats & whooshes
  let seed = 133742;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 4294967296) * 2 - 1;
  };

  // Helper: add mono/stereo sample safely
  const add = (i, l, r = l) => {
    if (i >= 0 && i < totalSamples) {
      left[i] += l;
      right[i] += r;
    }
  };

  // Midi note -> frequency
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // Uplifting modern tech progression: Am7 -> Fmaj7 -> Cmaj7 -> G6 (each 4 beats)
  const chords = [
    { bass: 45, notes: [57, 60, 64, 67] }, // A minor 7
    { bass: 41, notes: [53, 57, 60, 64] }, // F maj 7
    { bass: 48, notes: [60, 64, 67, 71] }, // C maj 7
    { bass: 43, notes: [55, 59, 62, 64] }, // G 6
  ];

  // Add subtle notification pop SFX at DM pop-in timestamps
  const addPop = (timeSec, baseFreq = 880, vol = 0.24) => {
    const start = Math.floor(timeSec * sr);
    const len = Math.floor(0.14 * sr);
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 32) * Math.min(1, t * 250);
      const freq = baseFreq + 420 * Math.exp(-t * 45);
      const s = (Math.sin(2 * Math.PI * freq * t) + 0.35 * Math.sin(2 * Math.PI * freq * 1.5 * t)) * env * vol;
      add(start + i, s * 0.92, s * 1.08);
    }
  };

  // Add smooth swoosh transition SFX
  const addWhoosh = (timeSec, dur = 0.42, vol = 0.22) => {
    const start = Math.floor((timeSec - dur * 0.55) * sr);
    const len = Math.floor(dur * sr);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const u = i / len;
      const env = Math.sin(Math.PI * u) * Math.sin(Math.PI * u);
      const cutoff = 0.03 + 0.35 * Math.sin(Math.PI * u);
      lp += cutoff * (rand() - lp);
      const s = lp * env * vol;
      const pan = u;
      add(start + i, s * (1 - pan * 0.4), s * (0.6 + pan * 0.4));
    }
  };

  // Add bright golden shimmer chord hit (for Order Received & 20M Offer slam)
  const addChime = (timeSec, freqs = [523.25, 659.25, 783.99, 1046.5], vol = 0.14) => {
    const start = Math.floor(timeSec * sr);
    const len = Math.floor(0.95 * sr);
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const env = Math.exp(-t * 4.2) * Math.min(1, t * 180);
      let sL = 0;
      let sR = 0;
      for (let k = 0; k < freqs.length; k++) {
        const f = freqs[k];
        const w = Math.sin(2 * Math.PI * f * t + k * 0.4) * (1 - k * 0.12);
        sL += w * (k % 2 === 0 ? 1.1 : 0.75);
        sR += w * (k % 2 === 1 ? 1.1 : 0.75);
      }
      add(start + i, sL * env * vol * 0.35, sR * env * vol * 0.35);
    }
  };

  // Add impact bass drop
  const addDrop = (timeSec, vol = 0.42) => {
    const start = Math.floor(timeSec * sr);
    const len = Math.floor(0.65 * sr);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      const f = 140 * Math.exp(-t * 7.5) + 42;
      phase += (2 * Math.PI * f) / sr;
      const env = Math.exp(-t * 4.5) * Math.min(1, t * 300);
      const s = Math.tanh(Math.sin(phase) * 1.6) * env * vol;
      add(start + i, s, s);
    }
  };

  // Musical bed loop per beat
  const totalBeats = Math.ceil(durationSec / beatDur);
  for (let b = 0; b < totalBeats; b++) {
    const tBeat = b * beatDur;
    if (tBeat >= durationSec - 0.35) break;

    const bar = Math.floor(b / 4);
    const beatInBar = b % 4;
    const chord = chords[bar % chords.length];

    // Section energy envelope
    const isIntro = tBeat < 4.2;
    const isDropZone = tBeat >= 4.2 && tBeat < 28.8;
    const isOfferPeak = tBeat >= 17.5 && tBeat < 25.0;
    const energy = isIntro ? 0.52 : isOfferPeak ? 1.05 : isDropZone ? 0.92 : 0.65;

    // 1. Punchy Kick Drum on every beat after 4.2s (and light pulse on beats 0,2 in intro)
    if (!isIntro || beatInBar % 2 === 0) {
      const kStart = Math.floor(tBeat * sr);
      const kLen = Math.floor(0.24 * sr);
      let kPhase = 0;
      const kVol = (isIntro ? 0.24 : 0.40) * energy;
      for (let i = 0; i < kLen; i++) {
        const t = i / sr;
        const f = 155 * Math.exp(-t * 28) + 46;
        kPhase += (2 * Math.PI * f) / sr;
        const click = Math.exp(-t * 220) * 0.28;
        const env = Math.exp(-t * 14);
        const s = Math.tanh((Math.sin(kPhase) + click) * 1.35) * env * kVol;
        add(kStart + i, s, s);
      }
    }

    // 2. Crisp Clap / Snare on beats 2 & 4 (beatInBar 1 & 3) after intro
    if (!isIntro && (beatInBar === 1 || beatInBar === 3)) {
      const cStart = Math.floor(tBeat * sr);
      const cLen = Math.floor(0.16 * sr);
      let hp = 0;
      let prev = 0;
      for (let i = 0; i < cLen; i++) {
        const t = i / sr;
        const n = rand();
        hp = 0.85 * (hp + n - prev);
        prev = n;
        const burst = (t < 0.012 ? 1 : t < 0.025 ? 0.8 : 1) * Math.exp(-t * 26);
        const body = Math.sin(2 * Math.PI * 190 * t) * Math.exp(-t * 36) * 0.35;
        const s = (hp * 0.55 + body) * burst * 0.26 * energy;
        add(cStart + i, s * 0.96, s * 1.04);
      }
    }

    // 3. Off-beat Hi-hats (every eighth/sixteenth)
    for (let sub = 0; sub < 4; sub++) {
      if (isIntro && sub % 2 === 1) continue;
      const hTime = tBeat + sub * sixteenth;
      const hStart = Math.floor(hTime * sr);
      const openHat = sub === 2 && !isIntro;
      const hLen = Math.floor((openHat ? 0.11 : 0.045) * sr);
      let prev = 0;
      const hVol = (openHat ? 0.11 : 0.055) * energy;
      for (let i = 0; i < hLen; i++) {
        const t = i / sr;
        const n = rand();
        const hp = n - prev;
        prev = n;
        const env = Math.exp(-t * (openHat ? 24 : 75));
        const s = hp * env * hVol;
        add(hStart + i, s * (sub % 2 === 0 ? 1.15 : 0.85), s * (sub % 2 === 1 ? 1.15 : 0.85));
      }
    }

    // 4. Driving Syncopated Bassline (every 2 eighths)
    const bassFreq = mtof(chord.bass);
    const bassSteps = isIntro ? [0] : [0, 1.5, 2.5, 3];
    for (const step of bassSteps) {
      const bStart = Math.floor((tBeat + step * sixteenth) * sr);
      const bLen = Math.floor(0.22 * sr);
      const bVol = (isIntro ? 0.12 : 0.22) * energy;
      for (let i = 0; i < bLen; i++) {
        const t = i / sr;
        const env = Math.exp(-t * 10) * Math.min(1, t * 200);
        // Warm saw-ish sub
        const s = (Math.sin(2 * Math.PI * bassFreq * t) * 0.72 +
                   Math.sin(2 * Math.PI * bassFreq * 2 * t) * 0.22 +
                   Math.sin(2 * Math.PI * bassFreq * 3 * t) * 0.06) * env * bVol;
        add(bStart + i, s, s);
      }
    }

    // 5. Catchy Pluck Arpeggio (bright commercial synth)
    const arpPattern = [0, 1, 2, 3, 2, 1, 3, 2];
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const noteIdx = arpPattern[(beatInBar * 4 + sIdx) % arpPattern.length];
      const noteFreq = mtof(chord.notes[noteIdx] + (isOfferPeak ? 12 : 0));
      const pStart = Math.floor((tBeat + sIdx * sixteenth) * sr);
      const pLen = Math.floor(0.26 * sr);
      const pVol = (isIntro ? 0.055 : 0.095) * energy;
      const panL = sIdx % 2 === 0 ? 1.2 : 0.7;
      const panR = sIdx % 2 === 1 ? 1.2 : 0.7;
      for (let i = 0; i < pLen; i++) {
        const t = i / sr;
        const env = Math.exp(-t * 13) * Math.min(1, t * 320);
        const bright = Math.exp(-t * 22);
        const wave = Math.sin(2 * Math.PI * noteFreq * t) * 0.7 +
                     Math.sin(2 * Math.PI * noteFreq * 2 * t) * 0.25 * bright +
                     Math.sin(2 * Math.PI * noteFreq * 3 * t) * 0.12 * bright;
        add(pStart + i, wave * env * pVol * panL, wave * env * pVol * panR);
      }
    }

    // 6. Lush Warm Sidechained Pad on beat 0 of every bar
    if (beatInBar === 0) {
      const padStart = Math.floor(tBeat * sr);
      const padLen = Math.floor(beatDur * 4 * sr);
      const padVol = 0.045 * energy;
      const padFreqs = chord.notes.map(mtof);
      for (let i = 0; i < padLen; i++) {
        const t = i / sr;
        const beatPhase = (t % beatDur) / beatDur;
        // Sidechain pump on every beat
        const duck = isIntro ? 1 : 0.35 + 0.65 * Math.min(1, beatPhase * 2.4);
        const fade = Math.min(1, t * 4) * Math.min(1, (beatDur * 4 - t) * 4);
        let sumL = 0;
        let sumR = 0;
        for (let k = 0; k < padFreqs.length; k++) {
          const f = padFreqs[k];
          sumL += Math.sin(2 * Math.PI * f * t);
          sumR += Math.sin(2 * Math.PI * (f * 1.003) * t);
        }
        add(padStart + i, sumL * 0.25 * duck * fade * padVol, sumR * 0.25 * duck * fade * padVol);
      }
    }
  }

  // Timed SFX synced strictly to visual storyboard events!
  // Scene 1: 4 Instagram DM notification pops
  addPop(0.35, 920, 0.22);
  addPop(0.95, 1020, 0.22);
  addPop(1.55, 1100, 0.24);
  addPop(2.15, 760, 0.26);

  // Scene transitions + drops + chimes
  addWhoosh(4.15, 0.45, 0.25);
  addDrop(4.2, 0.42);
  addChime(6.8, [523.25, 659.25, 783.99, 1046.5], 0.16); // New order toast chime

  addWhoosh(11.15, 0.40, 0.22);
  addDrop(11.2, 0.28);

  addWhoosh(17.45, 0.50, 0.28);
  addDrop(17.5, 0.46);
  addChime(18.6, [587.33, 739.99, 880.0, 1174.66], 0.18); // 20M Offer slam chime

  addWhoosh(24.45, 0.45, 0.24);
  addDrop(24.5, 0.36);
  addChime(25.2, [523.25, 659.25, 783.99, 1046.5], 0.14); // Final brand CTA shimmer

  // Master limiter + smooth fade-out at 29.2s..30.0s
  const fadeOutStart = Math.floor(29.1 * sr);
  const fadeOutLen = totalSamples - fadeOutStart;

  const pcm = Buffer.alloc(totalSamples * 4);
  for (let i = 0; i < totalSamples; i++) {
    let gain = 1.0;
    if (i < 1500) gain = i / 1500;
    if (i >= fadeOutStart) gain = Math.max(0, 1 - (i - fadeOutStart) / fadeOutLen);

    const l = Math.tanh(left[i] * 1.15) * 0.88 * gain;
    const r = Math.tanh(right[i] * 1.15) * 0.88 * gain;
    pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(l * 32767))), i * 4);
    pcm.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(r * 32767))), i * 4 + 2);
  }

  // Write WAV header
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(2, 22); // Stereo
  header.writeUInt32LE(sr, 24);
  header.writeUInt32LE(sr * 4, 28);
  header.writeUInt16LE(4, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);

  fs.writeFileSync(filePath, Buffer.concat([header, pcm]));
  console.log(`[audio] Generated ${filePath} (${((44 + pcm.length) / 1024 / 1024).toFixed(2)} MB)`);
}

// ---------------------------------------------------------------------------
// 2. HTML5 MOTION GRAPHICS STAGE (DETERMINISTIC window.setTime(t))
// ---------------------------------------------------------------------------
function buildReelsHtml(baseUrl) {
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8" />
<style>
  @font-face {
    font-family: 'Vazirmatn';
    src: url('${baseUrl}/fonts/Vazirmatn-var.woff2') format('woff2');
    font-weight: 100 900;
    font-style: normal;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-font-smoothing: antialiased;
  }

  html, body {
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    background: #050914;
    font-family: 'Vazirmatn', system-ui, sans-serif;
    color: #ffffff;
    direction: rtl;
  }

  #stage {
    position: relative;
    width: ${WIDTH}px;
    height: ${HEIGHT}px;
    overflow: hidden;
    background: #050914;
  }

  /* Dynamic atmospheric background */
  .bg-grid {
    position: absolute;
    inset: -80px;
    background-image:
      linear-gradient(rgba(148, 163, 184, 0.065) 1px, transparent 1px),
      linear-gradient(90deg, rgba(148, 163, 184, 0.065) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(circle at 50% 45%, rgba(0,0,0,0.95) 20%, transparent 78%);
  }

  .orb {
    position: absolute;
    border-radius: 9999px;
    filter: blur(115px);
    will-change: transform, opacity;
  }

  /* Top reels progress bar */
  #progress-track {
    position: absolute;
    top: 34px;
    left: 60px;
    right: 60px;
    height: 8px;
    border-radius: 99px;
    background: rgba(255,255,255,0.12);
    z-index: 90;
    overflow: hidden;
  }
  #progress-fill {
    height: 100%;
    width: 0%;
    border-radius: 99px;
    background: linear-gradient(90deg, #38bdf8, #34d399, #fbbf24);
    box-shadow: 0 0 22px rgba(52, 211, 153, 0.7);
  }

  /* Top subtle brand watermark (inside Reels safe area) */
  #top-brand {
    position: absolute;
    top: 72px;
    left: 68px;
    right: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 80;
  }
  .brand-chip {
    display: flex;
    align-items: center;
    gap: 16px;
    background: rgba(15, 23, 42, 0.65);
    border: 1.5px solid rgba(255,255,255,0.14);
    backdrop-filter: blur(16px);
    padding: 12px 22px 12px 26px;
    border-radius: 999px;
  }
  .brand-chip img {
    width: 44px;
    height: 44px;
    border-radius: 12px;
  }
  .brand-chip .brand-name {
    font-size: 27px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: #fff;
  }
  .brand-chip .brand-url {
    font-size: 23px;
    font-weight: 700;
    color: #34d399;
    direction: ltr;
  }
  .live-tag {
    display: flex;
    align-items: center;
    gap: 12px;
    background: rgba(16, 185, 129, 0.14);
    border: 1.5px solid rgba(52, 211, 153, 0.35);
    padding: 12px 24px;
    border-radius: 999px;
    font-size: 24px;
    font-weight: 700;
    color: #6ee7b7;
  }
  .live-dot {
    width: 14px;
    height: 14px;
    border-radius: 99px;
    background: #34d399;
    box-shadow: 0 0 18px #34d399;
  }

  /* Scene wrapper respects Instagram Reels safe margins (top 180px, bottom 320px, right 110px for IG icons, left 72px) */
  .scene {
    position: absolute;
    inset: 0;
    padding: 185px 96px 320px 80px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    opacity: 0;
    pointer-events: none;
    will-change: transform, opacity;
  }

  /* Typography */
  .kicker {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    align-self: flex-start;
    padding: 12px 26px;
    border-radius: 999px;
    font-size: 27px;
    font-weight: 800;
    margin-bottom: 28px;
  }
  .headline-xl {
    font-size: 82px;
    font-weight: 900;
    line-height: 1.24;
    letter-spacing: -0.025em;
    text-shadow: 0 14px 40px rgba(0, 0, 0, 0.48);
  }
  .headline-lg {
    font-size: 70px;
    font-weight: 900;
    line-height: 1.25;
    letter-spacing: -0.02em;
    text-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
  }
  .grad-gold {
    background: linear-gradient(135deg, #fde68a 0%, #fbbf24 45%, #f59e0b 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .grad-emerald {
    background: linear-gradient(135deg, #6ee7b7 0%, #34d399 45%, #38bdf8 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .grad-rose {
    background: linear-gradient(135deg, #fda4af 0%, #fb7185 50%, #f43f5e 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  /* Scene 1: Instagram DM Chaos Cards */
  .dm-stack {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 38px;
    margin-bottom: 36px;
  }
  .dm-card {
    display: flex;
    align-items: center;
    gap: 22px;
    background: rgba(15, 23, 42, 0.82);
    border: 1.5px solid rgba(255, 255, 255, 0.14);
    border-radius: 30px;
    padding: 24px 28px;
    box-shadow: 0 22px 48px rgba(0, 0, 0, 0.45);
  }
  .dm-card.alert {
    background: rgba(136, 19, 55, 0.42);
    border-color: rgba(251, 113, 133, 0.55);
  }
  .dm-avatar {
    width: 72px;
    height: 72px;
    border-radius: 999px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .dm-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
  }
  .dm-user {
    font-size: 24px;
    font-weight: 700;
    color: #94a3b8;
    direction: ltr;
    text-align: right;
  }
  .dm-text {
    font-size: 34px;
    font-weight: 800;
    color: #f8fafc;
    line-height: 1.35;
  }
  .dm-badge {
    background: #f43f5e;
    color: #fff;
    font-size: 22px;
    font-weight: 800;
    padding: 8px 18px;
    border-radius: 999px;
    flex-shrink: 0;
  }
  .pain-banner {
    background: linear-gradient(135deg, rgba(244, 63, 94, 0.22), rgba(245, 158, 11, 0.16));
    border: 2px solid rgba(251, 113, 133, 0.48);
    border-radius: 30px;
    padding: 28px 34px;
    font-size: 38px;
    font-weight: 900;
    line-height: 1.45;
    color: #ffe4e6;
    text-align: center;
    box-shadow: 0 24px 50px rgba(244, 63, 94, 0.22);
  }

  /* Scene 2: Transformation & Live Store Showcases */
  .showcase-stage {
    position: relative;
    height: 740px;
    margin-top: 32px;
    margin-bottom: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .phone-frame {
    position: relative;
    width: 660px;
    height: 700px;
    border-radius: 46px;
    background: #0b1224;
    border: 3px solid rgba(148, 163, 184, 0.34);
    box-shadow:
      0 35px 90px rgba(0, 0, 0, 0.65),
      0 0 80px rgba(37, 99, 235, 0.32);
    overflow: hidden;
  }
  .browser-bar {
    height: 68px;
    background: rgba(15, 23, 42, 0.96);
    border-bottom: 1px solid rgba(255,255,255,0.1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 26px;
  }
  .dots {
    display: flex;
    gap: 10px;
  }
  .dots span {
    width: 14px;
    height: 14px;
    border-radius: 99px;
  }
  .url-pill {
    background: rgba(30, 41, 59, 0.95);
    border: 1px solid rgba(52, 211, 153, 0.35);
    color: #6ee7b7;
    font-size: 23px;
    font-weight: 700;
    padding: 8px 24px;
    border-radius: 999px;
    direction: ltr;
  }
  .demo-viewport {
    position: relative;
    width: 100%;
    height: 632px;
    overflow: hidden;
  }
  .demo-slide {
    position: absolute;
    inset: 0;
    opacity: 0;
  }
  .demo-slide img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .demo-caption-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(0deg, rgba(5,9,20,0.96) 0%, rgba(5,9,20,0.82) 72%, transparent 100%);
    padding: 58px 28px 26px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }
  .demo-title {
    font-size: 34px;
    font-weight: 900;
    color: #fff;
  }
  .demo-sub {
    font-size: 23px;
    font-weight: 600;
    color: #93c5fd;
    margin-top: 4px;
  }
  .demo-growth {
    background: #10b981;
    color: #022c22;
    font-size: 24px;
    font-weight: 900;
    padding: 10px 20px;
    border-radius: 18px;
    white-space: nowrap;
  }
  .order-toast {
    position: absolute;
    top: 90px;
    left: 24px;
    right: 24px;
    background: rgba(6, 78, 59, 0.94);
    border: 2px solid #34d399;
    border-radius: 26px;
    padding: 20px 26px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
    z-index: 25;
  }
  .order-toast-title {
    font-size: 27px;
    font-weight: 900;
    color: #ecfdf5;
  }
  .order-toast-sub {
    font-size: 22px;
    font-weight: 600;
    color: #a7f3d0;
    margin-top: 2px;
  }
  .order-toast-amount {
    font-size: 30px;
    font-weight: 900;
    color: #fde68a;
    white-space: nowrap;
  }
  .stat-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  .stat-pill {
    background: rgba(15, 23, 42, 0.8);
    border: 1.5px solid rgba(56, 189, 248, 0.35);
    border-radius: 26px;
    padding: 22px 26px;
    text-align: center;
  }
  .stat-pill strong {
    display: block;
    font-size: 38px;
    font-weight: 900;
    color: #38bdf8;
  }
  .stat-pill span {
    display: block;
    font-size: 24px;
    font-weight: 700;
    color: #e2e8f0;
    margin-top: 4px;
  }

  /* Scene 3: Services Bento Grid */
  .services-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 22px;
    margin-top: 38px;
  }
  .srv-card {
    background: linear-gradient(155deg, rgba(15, 23, 42, 0.92), rgba(30, 41, 59, 0.72));
    border: 1.5px solid rgba(148, 163, 184, 0.24);
    border-radius: 32px;
    padding: 28px 26px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    box-shadow: 0 20px 44px rgba(0, 0, 0, 0.4);
  }
  .srv-icon {
    width: 68px;
    height: 68px;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .srv-title {
    font-size: 32px;
    font-weight: 900;
    color: #ffffff;
    line-height: 1.3;
  }
  .srv-desc {
    font-size: 23px;
    font-weight: 600;
    color: #cbd5e1;
    line-height: 1.45;
  }
  .srv-footer-bar {
    margin-top: 26px;
    background: linear-gradient(90deg, rgba(29, 78, 216, 0.35), rgba(5, 150, 105, 0.35));
    border: 1.5px solid rgba(52, 211, 153, 0.45);
    border-radius: 26px;
    padding: 22px 30px;
    text-align: center;
    font-size: 31px;
    font-weight: 800;
    color: #ecfdf5;
  }

  /* Scene 4: Offers & Competitive Pricing */
  .compare-box {
    position: relative;
    background: rgba(30, 41, 59, 0.65);
    border: 1.5px solid rgba(248, 113, 113, 0.4);
    border-radius: 28px;
    padding: 24px 34px;
    margin-top: 26px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .compare-label {
    font-size: 29px;
    font-weight: 700;
    color: #cbd5e1;
  }
  .compare-price {
    position: relative;
    font-size: 38px;
    font-weight: 900;
    color: #fda4af;
  }
  .strike-line {
    position: absolute;
    left: -10px;
    right: -10px;
    top: 50%;
    height: 6px;
    background: #f43f5e;
    border-radius: 99px;
    transform-origin: right center;
    box-shadow: 0 0 18px #f43f5e;
  }

  .hero-price-card {
    margin-top: 26px;
    background: linear-gradient(145deg, rgba(15, 23, 42, 0.96), rgba(29, 78, 216, 0.38));
    border: 3px solid #fbbf24;
    border-radius: 40px;
    padding: 36px 36px 32px;
    text-align: center;
    box-shadow:
      0 28px 75px rgba(0, 0, 0, 0.6),
      0 0 70px rgba(251, 191, 36, 0.25);
  }
  .hero-price-tag {
    display: inline-block;
    background: linear-gradient(90deg, #f59e0b, #fbbf24);
    color: #0f172a;
    font-size: 26px;
    font-weight: 900;
    padding: 10px 28px;
    border-radius: 999px;
    margin-bottom: 18px;
  }
  .hero-price-num {
    font-size: 98px;
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -0.03em;
  }
  .hero-price-unit {
    font-size: 38px;
    font-weight: 800;
    color: #fde68a;
    margin-top: 6px;
  }
  .starter-note {
    margin-top: 18px;
    display: inline-block;
    background: rgba(15, 23, 42, 0.72);
    border: 1.5px solid rgba(56, 189, 248, 0.4);
    border-radius: 18px;
    padding: 10px 24px;
    font-size: 27px;
    font-weight: 800;
    color: #7dd3fc;
  }

  .offers-list {
    display: flex;
    flex-direction: column;
    gap: 18px;
    margin-top: 26px;
  }
  .offer-row {
    display: flex;
    align-items: center;
    gap: 20px;
    background: rgba(6, 78, 59, 0.36);
    border: 1.5px solid rgba(52, 211, 153, 0.5);
    border-radius: 26px;
    padding: 20px 28px;
  }
  .offer-check {
    width: 52px;
    height: 52px;
    border-radius: 16px;
    background: #10b981;
    color: #022c22;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 32px;
    font-weight: 900;
    flex-shrink: 0;
  }
  .offer-text {
    font-size: 32px;
    font-weight: 900;
    color: #ecfdf5;
    flex: 1;
  }
  .offer-free-pill {
    background: #fbbf24;
    color: #0f172a;
    font-size: 24px;
    font-weight: 900;
    padding: 8px 20px;
    border-radius: 999px;
  }

  /* Scene 5: Final Brand Lockup & Dual CTA */
  .cta-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 28px;
  }
  .big-logo-ring {
    width: 180px;
    height: 180px;
    border-radius: 44px;
    padding: 10px;
    background: linear-gradient(135deg, #38bdf8, #34d399, #fbbf24);
    box-shadow: 0 28px 80px rgba(52, 211, 153, 0.38);
  }
  .big-logo-ring img {
    width: 100%;
    height: 100%;
    border-radius: 36px;
    display: block;
  }
  .cta-card-primary {
    width: 100%;
    background: linear-gradient(135deg, #2563eb 0%, #059669 100%);
    border: 2.5px solid rgba(255, 255, 255, 0.38);
    border-radius: 36px;
    padding: 36px 34px;
    box-shadow: 0 28px 70px rgba(16, 185, 129, 0.34);
  }
  .cta-card-primary .cta-main {
    font-size: 46px;
    font-weight: 900;
    color: #ffffff;
    line-height: 1.35;
  }
  .cta-card-primary .cta-sub {
    font-size: 28px;
    font-weight: 700;
    color: #d1fae5;
    margin-top: 10px;
  }
  .cta-card-url {
    width: 100%;
    background: rgba(15, 23, 42, 0.9);
    border: 2.5px solid #fbbf24;
    border-radius: 34px;
    padding: 28px 34px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
  .cta-url-big {
    font-size: 62px;
    font-weight: 900;
    color: #fde68a;
    direction: ltr;
    letter-spacing: 0.02em;
  }
  .cta-url-hint {
    font-size: 28px;
    font-weight: 700;
    color: #e2e8f0;
  }
</style>
</head>
<body>
<div id="stage">
  <div class="bg-grid" id="bg-grid"></div>
  <div class="orb" id="orb-1" style="width:760px;height:760px;top:-140px;right:-180px;background:#1d4ed8;opacity:0.42;"></div>
  <div class="orb" id="orb-2" style="width:720px;height:720px;bottom:-120px;left:-180px;background:#059669;opacity:0.36;"></div>
  <div class="orb" id="orb-3" style="width:540px;height:540px;top:640px;left:260px;background:#f43f5e;opacity:0.0;"></div>

  <div id="progress-track"><div id="progress-fill"></div></div>

  <div id="top-brand">
    <div class="brand-chip">
      <img src="${baseUrl}/icon.svg" alt="پاشالان" />
      <span class="brand-name">پاشالان</span>
      <span class="brand-url">pashalan.ir</span>
    </div>
    <div class="live-tag">
      <span class="live-dot"></span>
      <span>پلتفرم طراحی سایت</span>
    </div>
  </div>

  <!-- SCENE 1: 0.0s - 4.2s (HOOK + PAIN) -->
  <section class="scene" id="scene-1">
    <div class="kicker" id="s1-kicker" style="background:rgba(244,63,94,0.18);border:1.5px solid rgba(251,113,133,0.45);color:#fda4af;">
      <span>⚠️</span>
      <span>هشدار به پیج‌های فروشگاهی اینستاگرام</span>
    </div>
    <h1 class="headline-xl" id="s1-title">
      هنوز شبانه‌روز<br/>تو دایرکت <span class="grad-rose">قیمت میدی؟!</span>
    </h1>

    <div class="dm-stack">
      <div class="dm-card" id="dm-1">
        <div class="dm-avatar" style="background:linear-gradient(135deg,#ec4899,#8b5cf6);">س</div>
        <div class="dm-meta">
          <div class="dm-user">@sara_style98 • الان</div>
          <div class="dm-text">سلام ببخشید قیمت این مدل چنده؟</div>
        </div>
        <div class="dm-badge">جدید</div>
      </div>

      <div class="dm-card" id="dm-2">
        <div class="dm-avatar" style="background:linear-gradient(135deg,#3b82f6,#06b6d4);">ا</div>
        <div class="dm-meta">
          <div class="dm-user">@amir.rezaei • ۱ دقیقه پیش</div>
          <div class="dm-text">سایز ۴۲ موجوده؟ شماره کارت بفرست…</div>
        </div>
        <div class="dm-badge">خوانده نشده</div>
      </div>

      <div class="dm-card" id="dm-3">
        <div class="dm-avatar" style="background:linear-gradient(135deg,#f59e0b,#ef4444);">ن</div>
        <div class="dm-meta">
          <div class="dm-user">@niloofar_k • ۰۲:۱۵ بامداد</div>
          <div class="dm-text">چرا جواب نمیدی؟ رفتم از سایت خریدم!</div>
        </div>
        <div class="dm-badge">از دست رفت</div>
      </div>

      <div class="dm-card alert" id="dm-4">
        <div class="dm-avatar" style="background:#f43f5e;">!</div>
        <div class="dm-meta">
          <div class="dm-user" style="color:#fda4af;">Instagram Warning</div>
          <div class="dm-text" style="color:#ffe4e6;">افت شدید ویو و ریسک پریدن پیج!</div>
        </div>
      </div>
    </div>

    <div class="pain-banner" id="s1-pain">
      وقتی خوابی، مشتری‌هات می‌رن سراغ رقیبی که <span style="color:#fde68a;">سایت داره!</span>
    </div>
  </section>

  <!-- SCENE 2: 4.2s - 11.2s (TRANSFORMATION: IG -> 24/7 WEBSITE + REAL DEMOS) -->
  <section class="scene" id="scene-2">
    <div class="kicker" id="s2-kicker" style="background:rgba(16,185,129,0.18);border:1.5px solid rgba(52,211,153,0.45);color:#6ee7b7;">
      <span>⚡</span>
      <span>تبدیل پیج اینستاگرام به فروشگاه خودکار</span>
    </div>
    <h2 class="headline-lg" id="s2-title">
      فالوورهات رو تبدیل کن به<br/><span class="grad-emerald">مشتری ۲۴ ساعته سایت!</span>
    </h2>

    <div class="showcase-stage">
      <div class="phone-frame" id="s2-phone">
        <div class="browser-bar">
          <div class="dots">
            <span style="background:#ef4444;"></span>
            <span style="background:#f59e0b;"></span>
            <span style="background:#10b981;"></span>
          </div>
          <div class="url-pill" id="s2-url">https://dorsagold.com</div>
        </div>
        <div class="demo-viewport">
          <div class="demo-slide" id="demo-0">
            <img src="${baseUrl}/images/ig-demos/ig-demo-06.jpg" alt="طلا و جواهر" />
            <div class="demo-caption-bar">
              <div>
                <div class="demo-title">گالری طلا و جواهر</div>
                <div class="demo-sub">قیمت لحظه‌ای طلا + فاکتور رسمی</div>
              </div>
              <div class="demo-growth">فروش خودکار</div>
            </div>
          </div>

          <div class="demo-slide" id="demo-1">
            <img src="${baseUrl}/images/ig-demos/ig-demo-01.jpg" alt="پوشاک و مزون" />
            <div class="demo-caption-bar">
              <div>
                <div class="demo-title">مزون پوشاک و مانتو</div>
                <div class="demo-sub">جدول سایز + اقساطی اسنپ‌پی</div>
              </div>
              <div class="demo-growth">+۹۲٪ سفارش</div>
            </div>
          </div>

          <div class="demo-slide" id="demo-2">
            <img src="${baseUrl}/images/ig-demos/ig-demo-05.jpg" alt="عطر و ادکلن" />
            <div class="demo-caption-bar">
              <div>
                <div class="demo-title">فروشگاه عطر و ادکلن</div>
                <div class="demo-sub">اینماد + پرداخت امن شاپرک</div>
              </div>
              <div class="demo-growth">+۱۲۵٪ اعتماد</div>
            </div>
          </div>

          <div class="demo-slide" id="demo-3">
            <img src="${baseUrl}/images/ig-demos/ig-demo-03.jpg" alt="آرایشی و مراقبت پوست" />
            <div class="demo-caption-bar">
              <div>
                <div class="demo-title">آرایشی و مراقبت پوست</div>
                <div class="demo-sub">باشگاه مشتریان + ورود پیامکی</div>
              </div>
              <div class="demo-growth">۲.۳x فروش</div>
            </div>
          </div>

          <div class="order-toast" id="s2-toast">
            <div>
              <div class="order-toast-title">✅ سفارش جدید ثبت شد!</div>
              <div class="order-toast-sub">پرداخت موفق درگاه شاپرک • ۰۳:۴۰ بامداد</div>
            </div>
            <div class="order-toast-amount">۴,۸۵۰,۰۰۰ ت</div>
          </div>
        </div>
      </div>
    </div>

    <div class="stat-row" id="s2-stats">
      <div class="stat-pill">
        <strong>+۱۴۰ طرح زنده</strong>
        <span>آماده برای هر صنف و شغلی</span>
      </div>
      <div class="stat-pill" style="border-color:rgba(52,211,153,0.45);">
        <strong style="color:#34d399;">تست رایگان برند</strong>
        <span>اسم و لوگوت رو قبل سفارش ببین</span>
      </div>
    </div>
  </section>

  <!-- SCENE 3: 11.2s - 17.5s (FULL ENGINEERING SERVICES) -->
  <section class="scene" id="scene-3">
    <div class="kicker" id="s3-kicker" style="background:rgba(56,189,248,0.16);border:1.5px solid rgba(56,189,248,0.45);color:#7dd3fc;">
      <span>🚀</span>
      <span>خدمات کامل و مهندسی پاشالان</span>
    </div>
    <h2 class="headline-lg" id="s3-title">
      همه امکانات فروش حرفه‌ای<br/><span class="grad-emerald">آماده روی سایتت!</span>
    </h2>

    <div class="services-grid">
      <div class="srv-card" id="srv-0">
        <div class="srv-icon" style="background:rgba(16,185,129,0.2);border:1.5px solid rgba(52,211,153,0.5);">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.2"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>
        </div>
        <div class="srv-title">درگاه بله و شاپرک</div>
        <div class="srv-desc">پرداخت آنلاین امن، مستقیم به حساب خودت</div>
      </div>

      <div class="srv-card" id="srv-1">
        <div class="srv-icon" style="background:rgba(59,130,246,0.2);border:1.5px solid rgba(96,165,250,0.5);">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2.2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        </div>
        <div class="srv-title">اقساطی اسنپ‌پی</div>
        <div class="srv-desc">فروش ۴ قسطه بدون ضامن؛ جهش ۲ برابری خرید</div>
      </div>

      <div class="srv-card" id="srv-2">
        <div class="srv-icon" style="background:rgba(245,158,11,0.2);border:1.5px solid rgba(251,191,36,0.5);">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>
        <div class="srv-title">اتصال ترب و سئو گوگل</div>
        <div class="srv-desc">جذب مشتری رایگان هر روز از صفحه اول گوگل</div>
      </div>

      <div class="srv-card" id="srv-3">
        <div class="srv-icon" style="background:rgba(168,85,247,0.2);border:1.5px solid rgba(192,132,252,0.5);">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
        </div>
        <div class="srv-title">اینماد و ورود OTP</div>
        <div class="srv-desc">اعتماد ۱۰۰٪ مشتری + ورود سریع با پیامک</div>
      </div>

      <div class="srv-card" id="srv-4">
        <div class="srv-icon" style="background:rgba(14,165,233,0.2);border:1.5px solid rgba(56,189,248,0.5);">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><path d="M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11"/><path d="M14 9h4l4 4v4c0 .6-.4 1-1 1h-2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>
        </div>
        <div class="srv-title">پست پیشتاز و تیپاکس</div>
        <div class="srv-desc">محاسبه خودکار کرایه ارسال سراسر ایران</div>
      </div>

      <div class="srv-card" id="srv-5">
        <div class="srv-icon" style="background:rgba(244,63,94,0.2);border:1.5px solid rgba(251,113,133,0.5);">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div class="srv-title">تحویل ۴۸ تا ۷۲ ساعته</div>
        <div class="srv-desc">سریع، اختصاصی و آماده فروش در کمترین زمان</div>
      </div>
    </div>

    <div class="srv-footer-bar" id="s3-footer">
      + پنل مدیریت فارسی ساده روی موبایل و پشتیبانی فنی کامل
    </div>
  </section>

  <!-- SCENE 4: 17.5s - 24.5s (UNBEATABLE OFFERS + COMPETITIVE PRICE) -->
  <section class="scene" id="scene-4">
    <div class="kicker" id="s4-kicker" style="background:rgba(251,191,36,0.18);border:1.5px solid rgba(251,191,36,0.55);color:#fde68a;">
      <span>🔥</span>
      <span>آفر ویژه + قیمت بی‌رقیب بازار</span>
    </div>
    <h2 class="headline-lg" id="s4-title">
      به جای هزینه‌های سنگین<br/><span class="grad-gold">هوشمندانه سایتت رو بساز!</span>
    </h2>

    <div class="compare-box" id="s4-compare">
      <div class="compare-label">تعرفه معمول بازار:</div>
      <div class="compare-price">
        ۴۵ تا ۸۰ میلیون تومان
        <div class="strike-line" id="s4-strike"></div>
      </div>
    </div>

    <div class="hero-price-card" id="s4-hero-price">
      <div class="hero-price-tag">پکیج کامل VIP پاشالان</div>
      <div class="hero-price-num grad-gold">فقط ۲۰ میلیون</div>
      <div class="hero-price-unit">تومان — مقطوع و بدون هزینه پنهان</div>
      <div class="starter-note">طرح‌های آماده شروع از فقط ۸ میلیون تومان!</div>
    </div>

    <div class="offers-list">
      <div class="offer-row" id="off-0">
        <div class="offer-check">✓</div>
        <div class="offer-text">دامنه بین‌المللی .com به نام خودت</div>
        <div class="offer-free-pill">رایگان</div>
      </div>
      <div class="offer-row" id="off-1">
        <div class="offer-check">✓</div>
        <div class="offer-text">هاست ابری پرسرعت + SSL امن</div>
        <div class="offer-free-pill">رایگان</div>
      </div>
      <div class="offer-row" id="off-2">
        <div class="offer-check">✓</div>
        <div class="offer-text">۴ افزونه حیاتی فروش و سئو</div>
        <div class="offer-free-pill">۰ تومان</div>
      </div>
    </div>
  </section>

  <!-- SCENE 5: 24.5s - 30.0s (FINALE + DUAL CTA) -->
  <section class="scene" id="scene-5">
    <div class="cta-wrap">
      <div class="big-logo-ring" id="s5-logo">
        <img src="${baseUrl}/icon.svg" alt="Pashalan" />
      </div>

      <h2 class="headline-xl" id="s5-title" style="font-size:74px;">
        فروش ۲۴ ساعته رو<br/><span class="grad-emerald">همین امروز شروع کن!</span>
      </h2>

      <div class="cta-card-primary" id="s5-cta1">
        <div class="cta-main">کلمه «سایت» رو کامنت کن 👇</div>
        <div class="cta-sub">لینک ۱۴۰ نمونه زنده شغل خودت فوری برات ارسال می‌شه</div>
      </div>

      <div class="cta-card-url" id="s5-cta2">
        <div class="cta-url-big">pashalan.ir</div>
        <div class="cta-url-hint">ورود مستقیم + تست رایگان نام برند روی سایت</div>
      </div>
    </div>
  </section>
</div>

<script>
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeOutBack = (x) => {
    const t = clamp(x);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const prog = (t, start, dur) => clamp((t - start) / dur);

  const $ = (id) => document.getElementById(id);

  function setSceneVis(el, t, start, end) {
    const fadeIn = easeOutCubic(prog(t, start, 0.34));
    const fadeOut = 1 - easeOutCubic(prog(t, end - 0.28, 0.28));
    const active = t >= start - 0.05 && t <= end + 0.05;
    if (!active) {
      el.style.opacity = '0';
      el.style.transform = 'scale(0.96)';
      return -1;
    }
    const op = Math.min(fadeIn, end >= ${DURATION} ? 1 : fadeOut);
    const sc = lerp(0.95, 1.0, fadeIn) * lerp(1.0, 1.03, end >= ${DURATION} ? 0 : (1 - fadeOut));
    el.style.opacity = op.toFixed(4);
    el.style.transform = 'scale(' + sc.toFixed(4) + ')';
    return t - start;
  }

  function reveal(id, localT, start, dur = 0.42, dy = 44, spring = false) {
    const el = $(id);
    if (!el) return;
    const p = prog(localT, start, dur);
    const e = spring ? easeOutBack(p) : easeOutCubic(p);
    el.style.opacity = clamp(p * 1.4).toFixed(4);
    el.style.transform = 'translateY(' + ((1 - e) * dy).toFixed(2) + 'px) scale(' + lerp(0.92, 1, e).toFixed(4) + ')';
  }

  const demoUrls = [
    'https://dorsagold.com',
    'https://sorenastudio.ir',
    'https://kianparfum.com',
    'https://rozhinaglow.ir'
  ];

  window.setTime = function (t) {
    // Progress bar & subtle rhythmic pulse synced to 124 BPM
    const beatPulse = Math.pow(Math.max(0, Math.sin(t * Math.PI * (124 / 60))), 6);
    $('progress-fill').style.width = ((t / ${DURATION}) * 100).toFixed(3) + '%';

    // Subtle floating grid & ambient orbs
    $('bg-grid').style.transform = 'translateY(' + ((t * 18) % 64).toFixed(2) + 'px)';
    $('orb-1').style.transform = 'translate(' + (Math.sin(t * 0.7) * 45).toFixed(1) + 'px,' + (Math.cos(t * 0.5) * 35).toFixed(1) + 'px) scale(' + (1 + beatPulse * 0.06).toFixed(3) + ')';
    $('orb-2').style.transform = 'translate(' + (Math.cos(t * 0.6) * 45).toFixed(1) + 'px,' + (Math.sin(t * 0.8) * 35).toFixed(1) + 'px) scale(' + (1 + beatPulse * 0.05).toFixed(3) + ')';
    $('orb-3').style.opacity = t < 4.2 ? (0.30 + beatPulse * 0.14).toFixed(3) : (t >= 17.5 && t < 24.5 ? '0.22' : '0.0');
    $('orb-3').style.background = t < 4.2 ? '#f43f5e' : '#f59e0b';

    // SCENE 1 (0.0 - 4.2s)
    const s1 = setSceneVis($('scene-1'), t, 0.0, 4.2);
    if (s1 >= 0) {
      reveal('s1-kicker', s1, 0.0, 0.32, 24);
      reveal('s1-title', s1, 0.08, 0.40, 38);
      reveal('dm-1', s1, 0.35, 0.34, 48, true);
      reveal('dm-2', s1, 0.95, 0.34, 48, true);
      reveal('dm-3', s1, 1.55, 0.34, 48, true);
      reveal('dm-4', s1, 2.15, 0.36, 48, true);
      reveal('s1-pain', s1, 2.75, 0.40, 42, true);
    }

    // SCENE 2 (4.2 - 11.2s)
    const s2 = setSceneVis($('scene-2'), t, 4.2, 11.2);
    if (s2 >= 0) {
      reveal('s2-kicker', s2, 0.0, 0.34, 24);
      reveal('s2-title', s2, 0.10, 0.42, 36);
      reveal('s2-stats', s2, 0.65, 0.45, 36);

      // Gentle 3D float on phone frame
      const phoneIn = easeOutBack(prog(s2, 0.18, 0.55));
      const floatY = Math.sin(s2 * 2.2) * 8;
      $('s2-phone').style.opacity = clamp(prog(s2, 0.15, 0.35) * 1.4).toFixed(4);
      $('s2-phone').style.transform =
        'translateY(' + (lerp(70, 0, phoneIn) + floatY).toFixed(2) + 'px) scale(' + lerp(0.90, 1.0, phoneIn).toFixed(4) + ')';

      // Cycle 4 real niche demo websites cleanly every 1.65s
      const slideDur = 1.65;
      const idx = Math.min(3, Math.floor(s2 / slideDur));
      $('s2-url').textContent = demoUrls[idx];
      for (let i = 0; i < 4; i++) {
        const el = $('demo-' + i);
        const startI = i * slideDur;
        const localI = s2 - startI;
        if (i === idx) {
          const fade = i === 0 ? 1 : easeOutCubic(prog(localI, 0, 0.32));
          const kenBurns = lerp(1.0, 1.07, clamp(localI / slideDur));
          el.style.opacity = fade.toFixed(4);
          el.style.zIndex = '5';
          el.querySelector('img').style.transform = 'scale(' + kenBurns.toFixed(4) + ')';
        } else if (i === idx - 1 && localI < slideDur + 0.35) {
          el.style.opacity = '1';
          el.style.zIndex = '2';
        } else {
          el.style.opacity = '0';
          el.style.zIndex = '1';
        }
      }

      // Live Order Received toast pops in at s2 = 2.6s (t = 6.8s)
      const toastIn = easeOutBack(prog(s2, 2.55, 0.42));
      const toastOut = 1 - easeOutCubic(prog(s2, 5.5, 0.35));
      const toastOp = s2 < 2.55 ? 0 : Math.min(clamp(prog(s2, 2.55, 0.25) * 1.4), toastOut);
      $('s2-toast').style.opacity = toastOp.toFixed(4);
      $('s2-toast').style.transform = 'translateY(' + lerp(-46, 0, toastIn).toFixed(2) + 'px) scale(' + lerp(0.9, 1, toastIn).toFixed(4) + ')';
    }

    // SCENE 3 (11.2 - 17.5s)
    const s3 = setSceneVis($('scene-3'), t, 11.2, 17.5);
    if (s3 >= 0) {
      reveal('s3-kicker', s3, 0.0, 0.32, 24);
      reveal('s3-title', s3, 0.08, 0.40, 36);
      for (let i = 0; i < 6; i++) {
        reveal('srv-' + i, s3, 0.35 + i * 0.28, 0.42, 42, true);
      }
      reveal('s3-footer', s3, 2.35, 0.45, 34, true);
    }

    // SCENE 4 (17.5 - 24.5s)
    const s4 = setSceneVis($('scene-4'), t, 17.5, 24.5);
    if (s4 >= 0) {
      reveal('s4-kicker', s4, 0.0, 0.30, 24);
      reveal('s4-title', s4, 0.08, 0.38, 34);
      reveal('s4-compare', s4, 0.32, 0.38, 30);

      // Animated red strikethrough slash across market price
      const slash = easeOutCubic(prog(s4, 0.72, 0.35));
      $('s4-strike').style.transform = 'scaleX(' + slash.toFixed(4) + ')';

      // Main 20M hero price card slams in at s4 = 1.05s (t = 18.55s)
      const heroIn = easeOutBack(prog(s4, 1.02, 0.48));
      const pulse = 1 + beatPulse * 0.018;
      $('s4-hero-price').style.opacity = clamp(prog(s4, 1.0, 0.25) * 1.4).toFixed(4);
      $('s4-hero-price').style.transform =
        'translateY(' + lerp(54, 0, heroIn).toFixed(2) + 'px) scale(' + (lerp(0.84, 1, heroIn) * pulse).toFixed(4) + ')';

      // 3 Free Offer ribbons
      reveal('off-0', s4, 1.85, 0.40, 38, true);
      reveal('off-1', s4, 2.35, 0.40, 38, true);
      reveal('off-2', s4, 2.85, 0.40, 38, true);
    }

    // SCENE 5 (24.5 - 30.0s)
    const s5 = setSceneVis($('scene-5'), t, 24.5, 30.0);
    if (s5 >= 0) {
      const logoIn = easeOutBack(prog(s5, 0.05, 0.50));
      $('s5-logo').style.opacity = clamp(prog(s5, 0.05, 0.3) * 1.4).toFixed(4);
      $('s5-logo').style.transform = 'scale(' + (lerp(0.65, 1, logoIn) * (1 + beatPulse * 0.035)).toFixed(4) + ')';
      reveal('s5-title', s5, 0.25, 0.45, 36);
      reveal('s5-cta1', s5, 0.70, 0.48, 42, true);
      reveal('s5-cta2', s5, 1.20, 0.48, 42, true);
    }
  };
</script>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// 3. LOCAL STATIC SERVER FOR FONTS & DEMO IMAGES + PLAYWRIGHT -> FFMPEG PIPE
// ---------------------------------------------------------------------------
function startAssetServer() {
  const pubDir = path.join(ROOT, 'public');
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.woff2': 'font/woff2',
    '.svg': 'image/svg+xml',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
  };

  let htmlCache = '';
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    if (cleanUrl === '/stage.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(htmlCache);
      return;
    }
    const filePath = path.join(pubDir, cleanUrl.replace(/^\/+/, ''));
    if (!filePath.startsWith(pubDir) || !fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      const baseUrl = `http://127.0.0.1:${port}`;
      htmlCache = buildReelsHtml(baseUrl);
      resolve({ server, baseUrl });
    });
  });
}

async function main() {
  const t0 = Date.now();
  generateAudioWav(TMP_WAV, DURATION);

  const { server, baseUrl } = await startAssetServer();
  console.log(`[stage] Local asset server ready at ${baseUrl}`);

  const browser = await playwright.chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });

  const context = await browser.newContext({
    viewport: { width: WIDTH, height: HEIGHT },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/stage.html`, { waitUntil: 'networkidle' });

  // Ensure Vazirmatn font and all images are 100% loaded before frame 0
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve()
          : new Promise((res) => {
              img.onload = res;
              img.onerror = res;
            })
      )
    );
  });

  // Spawn FFmpeg receiving raw JPEG frames on stdin + WAV audio track
  const ffmpeg = spawn(
    'ffmpeg',
    [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'mjpeg',
      '-framerate', String(FPS),
      '-i', 'pipe:0',
      '-i', TMP_WAV,
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', '18',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-shortest',
      '-movflags', '+faststart',
      OUT_MP4,
    ],
    { stdio: ['pipe', 'inherit', 'pipe'] }
  );

  let ffmpegErr = '';
  ffmpeg.stderr.on('data', (d) => {
    ffmpegErr += d.toString();
  });

  // Keyframe inspection timestamps (seconds)
  const inspectFrames = new Map([
    [Math.round(3.1 * FPS), 'scene1_hook.jpg'],
    [Math.round(7.4 * FPS), 'scene2_demos.jpg'],
    [Math.round(14.8 * FPS), 'scene3_services.jpg'],
    [Math.round(21.4 * FPS), 'scene4_offers.jpg'],
    [Math.round(27.5 * FPS), 'scene5_cta.jpg'],
  ]);

  const cdp = await context.newCDPSession(page);

  for (let frame = 0; frame < TOTAL_FRAMES; frame++) {
    const t = frame / FPS;
    await page.evaluate((time) => window.setTime(time), t);
    const { data } = await cdp.send('Page.captureScreenshot', {
      format: 'jpeg',
      quality: 94,
    });
    const buf = Buffer.from(data, 'base64');

    if (inspectFrames.has(frame)) {
      const checkName = inspectFrames.get(frame);
      fs.writeFileSync(path.join(CHECK_DIR, checkName), buf);
      if (checkName === 'scene4_offers.jpg') {
        fs.writeFileSync(OUT_POSTER, buf);
      }
    }

    const ok = ffmpeg.stdin.write(buf);
    if (!ok) {
      await new Promise((res) => ffmpeg.stdin.once('drain', res));
    }

    if ((frame + 1) % 150 === 0 || frame === TOTAL_FRAMES - 1) {
      console.log(`[render] ${frame + 1}/${TOTAL_FRAMES} frames (${(((frame + 1) / TOTAL_FRAMES) * 100).toFixed(0)}%)`);
    }
  }

  ffmpeg.stdin.end();

  await new Promise((resolve, reject) => {
    ffmpeg.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg exited with code ${code}:\n${ffmpegErr.slice(-1500)}`));
    });
  });

  await browser.close();
  server.close();
  try {
    fs.unlinkSync(TMP_WAV);
  } catch {}

  const stats = fs.statSync(OUT_MP4);
  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`[done] Rendered ${OUT_MP4} (${(stats.size / 1024 / 1024).toFixed(2)} MB) in ${elapsed}s`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
