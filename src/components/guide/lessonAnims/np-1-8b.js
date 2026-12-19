'use client'
// Chapter 1.8 Part 1 scenes, file b: git, conflict, old-wan, sd-wan, tuesday, zero-trust, patel, sase, one-policy, final.
// Source of truth: docs/video-plans/network-plus-1-8.md (APPROVED v3)
// + Part 1's shared sections. Cue keys come from ch-1-8-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop,
// FeatureTracker, WrapBar, HexTiles; read the scratchpad l18/shared_report.md for every prop as built), np-1-7.js, np-1-6.js,
// np-1-5.js, np-1-4.js, np-1-3.js, np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: CommitGraph, DiffCard (on LogLines), DocCard, MeterChip, Castle, CheckGate, HotelKey, SseStack, the
// tuesday North inset (scene-level); imports AlertCard, PlaneStack, CtrlMap, PolicyCard from np-1-8a.js.
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `git-graph` (git)
// - `git-conflict` (conflict)
// - `wan-hairpin` (old-wan)
// - `sd-wan-overlay` (sd-wan)
// - `sd-wan-tuesday` (tuesday)
// - `zero-trust` (zero-trust)
// - `zt-patel` (patel)
// - `sase-pops` (sase)
// - `sase-everywhere` (one-policy)
// - `final-1-8` (final)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-1-8'

registerAnims({
  'git-graph': StubScene,
  'git-conflict': StubScene,
  'wan-hairpin': StubScene,
  'sd-wan-overlay': StubScene,
  'sd-wan-tuesday': StubScene,
  'zero-trust': StubScene,
  'zt-patel': StubScene,
  'sase-pops': StubScene,
  'sase-everywhere': StubScene,
  'final-1-8': StubScene,
})
