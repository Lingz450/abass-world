"use client";

import * as React from "react";
import { useWorld } from "@/store/useWorld";

/**
 * Procedural audio — a soft ambient pad plus UI blips, all synthesized with the
 * Web Audio API. No audio files, no licensing, and it respects the mute toggle.
 */
export function AudioManager() {
  const muted = useWorld((s) => s.muted);
  const ctxRef = React.useRef<AudioContext | null>(null);
  const masterRef = React.useRef<GainNode | null>(null);
  const startedRef = React.useRef(false);

  const ensure = React.useCallback(() => {
    if (ctxRef.current) return ctxRef.current;
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctor();
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      ctxRef.current = ctx;
      masterRef.current = master;
      return ctx;
    } catch {
      return null;
    }
  }, []);

  const startPad = React.useCallback((ctx: AudioContext, master: GainNode) => {
    if (startedRef.current) return;
    startedRef.current = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 700;
    filter.connect(master);

    // Detuned pad voices for a calm drone.
    const freqs = [110, 164.81, 220]; // A2, E3, A3
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? "triangle" : "sine";
      osc.frequency.value = f;
      osc.detune.value = (i - 1) * 6;
      const g = ctx.createGain();
      g.gain.value = 0.12;
      // slow shimmer
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.05 + i * 0.02;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.05;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      lfo.start();
    });
  }, []);

  const blip = React.useCallback((freq = 660) => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master || ctx.state !== "running") return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + 0.08);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    osc.connect(g);
    g.connect(master);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);
  }, []);

  // React to mute toggle: fade the master gain, resume/suspend context.
  React.useEffect(() => {
    const ctx = ensure();
    const master = masterRef.current;
    if (!ctx || !master) return;
    if (!muted) {
      void ctx.resume();
      startPad(ctx, master);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.18, ctx.currentTime, 0.6);
      blip(720);
    } else {
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
    }
  }, [muted, ensure, startPad, blip]);

  // Blip whenever a zone opens.
  React.useEffect(() => {
    const unsub = useWorld.subscribe((s, prev) => {
      if (s.activeZone && s.activeZone !== prev.activeZone) blip(600);
    });
    return unsub;
  }, [blip]);

  return null;
}
