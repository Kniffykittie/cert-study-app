'use client'
// Chapter 1.8 Part 2 scenes, file d: ipv6-why, hex, shorten, expand, prefixes, types, no-broadcast.
// Source of truth: docs/video-plans/network-plus-1-8b.md (APPROVED v3)
// + Part 1's shared sections. Cue keys come from ch-1-8b-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop,
// FeatureTracker, WrapBar, HexTiles; read the scratchpad l18/shared_report.md for every prop as built), np-1-7.js, np-1-6.js,
// np-1-5.js, np-1-4.js, np-1-3.js, np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: HexTable (EXPORTED to np-1-8e.js), PrefixRuler wiring (np-1-7 PlanBar + CC4 `tickFmt`).
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `ipv6-why` (ipv6-why)
// - `hex-digits` (hex)
// - `hex-shorten` (shorten)
// - `hex-expand` (expand)
// - `ipv6-prefix` (prefixes)
// - `ipv6-types` (types)
// - `ipv6-ndp` (no-broadcast)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-1-8'

registerAnims({
  'ipv6-why': StubScene,
  'hex-digits': StubScene,
  'hex-shorten': StubScene,
  'hex-expand': StubScene,
  'ipv6-prefix': StubScene,
  'ipv6-types': StubScene,
  'ipv6-ndp': StubScene,
})
