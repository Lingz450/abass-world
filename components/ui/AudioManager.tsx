"use client";

import * as React from "react";
import { useWorld } from "@/store/useWorld";

/**
 * Generative ambient music — Web Audio API, no audio files.
 *
 * A soft kalimba-style melody wanders over an A-major pentatonic scale on top
 * of a warm, filtered pad, all fed through a gentle echo. Calm, pleasant, and
 * never repeats exactly. Fades in/out with the mute toggle.
 */

// A-major pentatonic across two octaves — melodic and impossible to make dissonant.
const SCALE = [220.0, 246.94, 277.18, 329.63, 369.99, 440.0, 493.88, 554.37, 659.26];
// Pad chord: A2, E3, A3, C#4 — warm root voicing.
const PAD = [110.0, 164.81, 220.0, 277.18];

export function AudioManager() {
  const muted = useWorld((s) => s.muted);
  const ctxRef = React.useRef<AudioContext | null>(null);
  const masterRef = React.useRef<GainNode | null>(null);
  const echoRef = React.useRef<GainNode | null>(null);
  const timerRef = React.useRef<number | null>(null);
  const lastNoteRef = React.useRef(4); // start mid-scale

  const ensure = React.useCallback(() => {
    if (ctxRef.current) return ctxRef.current;
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctor();

      const master = ctx.createGain();
      master.gain.value = 0;
      // Gentle limiter so overlapping notes never clip or harshen.
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -24;
      comp.knee.value = 24;
      comp.ratio.value = 4;
      master.connect(comp);
      comp.connect(ctx.destination);

      // Echo bus — long, quiet repeats for a dreamy space.
      const delay = ctx.createDelay(2);
      delay.delayTime.value = 0.46;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.34;
      const echoTone = ctx.createBiquadFilter();
      echoTone.type = "lowpass";
      echoTone.frequency.value = 1800;
      const echoOut = ctx.createGain();
      echoOut.gain.value = 0.35;
      delay.connect(echoTone);
      echoTone.connect(feedback);
      feedback.connect(delay);
      echoTone.connect(echoOut);
      echoOut.connect(master);

      const echoSend = ctx.createGain();
      echoSend.gain.value = 1;
      echoSend.connect(delay);

      ctxRef.current = ctx;
      masterRef.current = master;
      echoRef.current = echoSend;
      return ctx;
    } catch {
      return null;
    }
  }, []);

  /** One soft kalimba/bell pluck. */
  const pluck = React.useCallback((freq: number, when: number, vel = 0.09) => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    const echo = echoRef.current;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    // A quiet upper partial gives the kalimba "tine" shimmer.
    const partial = ctx.createOscillator();
    partial.type = "sine";
    partial.frequency.value = freq * 3.98;

    const g = ctx.createGain();
    const gp = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vel, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 2.2);
    gp.gain.setValueAtTime(0.0001, when);
    gp.gain.exponentialRampToValueAtTime(vel * 0.18, when + 0.008);
    gp.gain.exponentialRampToValueAtTime(0.0001, when + 0.5);

    osc.connect(g);
    partial.connect(gp);
    g.connect(master);
    gp.connect(master);
    if (echo) g.connect(echo);

    osc.start(when);
    partial.start(when);
    osc.stop(when + 2.4);
    partial.stop(when + 0.6);
  }, []);

  const startMusic = React.useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master || timerRef.current !== null) return;

    // Warm pad — slow attack, filtered triangles, barely-there.
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 420;
    padFilter.Q.value = 0.4;
    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    padGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 6);
    padFilter.connect(padGain);
    padGain.connect(master);

    PAD.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = f;
      o.detune.value = (i % 2 === 0 ? 1 : -1) * 4;
      o.connect(padFilter);
      o.start();
      // Slow filter breathing.
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.04 + i * 0.013;
      const lfoAmt = ctx.createGain();
      lfoAmt.gain.value = 90;
      lfo.connect(lfoAmt);
      lfoAmt.connect(padFilter.frequency);
      lfo.start();
    });

    // Melody scheduler — a random walk on the pentatonic scale, so phrases
    // always feel connected instead of jumping randomly.
    const scheduleNext = () => {
      const now = ctx.currentTime;
      const step = Math.random() < 0.5 ? 1 : Math.random() < 0.75 ? 2 : 3;
      const dir = Math.random() < 0.5 ? -1 : 1;
      let idx = lastNoteRef.current + dir * step;
      if (idx < 0 || idx >= SCALE.length) idx = lastNoteRef.current - dir * step;
      idx = Math.max(0, Math.min(SCALE.length - 1, idx));
      lastNoteRef.current = idx;

      pluck(SCALE[idx], now + 0.05, 0.07 + Math.random() * 0.05);
      // Occasionally answer with a soft second note, like a reply.
      if (Math.random() < 0.35) {
        const echoIdx = Math.max(0, idx - 2);
        pluck(SCALE[echoIdx], now + 0.42, 0.045);
      }

      const gap = 1500 + Math.random() * 1700; // unhurried
      timerRef.current = window.setTimeout(scheduleNext, gap);
    };
    scheduleNext();
  }, [pluck]);

  // React to the mute toggle.
  React.useEffect(() => {
    const ctx = ensure();
    const master = masterRef.current;
    if (!ctx || !master) return;
    if (!muted) {
      void ctx.resume().then(() => {
        startMusic();
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.5, ctx.currentTime, 1.2);
      });
    } else {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.35);
    }
  }, [muted, ensure, startMusic]);

  // Soft chime when a zone opens (quieter than the melody, same palette).
  React.useEffect(() => {
    const unsub = useWorld.subscribe((s, prev) => {
      if (s.activeZone && s.activeZone !== prev.activeZone && !s.muted) {
        const ctx = ctxRef.current;
        if (ctx && ctx.state === "running") {
          pluck(659.26, ctx.currentTime + 0.02, 0.05);
          pluck(880.0, ctx.currentTime + 0.14, 0.035);
        }
      }
    });
    return unsub;
  }, [pluck]);

  // Cleanup.
  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      void ctxRef.current?.close().catch(() => undefined);
    };
  }, []);

  return null;
}
