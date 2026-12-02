"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny synthesised sound kit (no audio files): a rubber-stamp thud and a paper rustle.
 * Off by default; the visitor turns it on from the nav. The choice is remembered.
 */

let ctx: AudioContext | null = null;
let enabled = false;
const listeners = new Set<() => void>();
const KEY = "poste-sound";

if (typeof window !== "undefined") {
  enabled = localStorage.getItem(KEY) === "on";
}

function audio() {
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function noiseBuffer(c: AudioContext, seconds: number) {
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * seconds), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

export function setSound(on: boolean) {
  enabled = on;
  localStorage.setItem(KEY, on ? "on" : "off");
  if (on) {
    audio();
    playStamp(0.5);
  }
  listeners.forEach((l) => l());
}

export function useSound() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => enabled,
    () => false,
  );
}

/** Rubber stamp hitting paper: a low thump plus a short muffled slap. */
export function playStamp(volume = 0.7) {
  if (!enabled) return;
  const c = audio();
  const t = c.currentTime;

  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(140, t);
  osc.frequency.exponentialRampToValueAtTime(45, t + 0.16);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + 0.25);

  const n = c.createBufferSource();
  n.buffer = noiseBuffer(c, 0.08);
  const f = c.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = 900;
  const ng = c.createGain();
  ng.gain.setValueAtTime(volume * 0.5, t);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
  n.connect(f).connect(ng).connect(c.destination);
  n.start(t);
}

/** Paper card flick / rustle. */
export function playPaper(volume = 0.25) {
  if (!enabled) return;
  const c = audio();
  const t = c.currentTime;
  const n = c.createBufferSource();
  n.buffer = noiseBuffer(c, 0.3);
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.setValueAtTime(2200, t);
  f.frequency.exponentialRampToValueAtTime(5200, t + 0.18);
  f.Q.value = 0.9;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(volume, t + 0.03);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
  n.connect(f).connect(g).connect(c.destination);
  n.start(t);
}
