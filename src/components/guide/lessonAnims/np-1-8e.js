'use client'
// Chapter 1.8 Part 2 scenes, file e: slaac, eui64, dual-stack, tunnel, nat64, which-tool, final.
// Source of truth: docs/video-plans/network-plus-1-8b.md (APPROVED v3)
// + Part 1's shared sections. Cue keys come from ch-1-8b-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop,
// FeatureTracker, WrapBar, HexTiles; read the scratchpad l18/shared_report.md for every prop as built), np-1-7.js, np-1-6.js,
// np-1-5.js, np-1-4.js, np-1-3.js, np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: HexConv; imports MtuBar + WB_DECK_18B from np-1-8c.js and HexTable from np-1-8d.js.
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `ipv6-slaac` (slaac)
// - `eui64` (eui64)
// - `dual-stack` (dual-stack)
// - `ipv6-tunnel` (tunnel)
// - `nat64` (nat64)
// - `which-tool` (which-tool)
// - `wrap-final` (final)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-1-8'

registerAnims({
  'ipv6-slaac': StubScene,
  'eui64': StubScene,
  'dual-stack': StubScene,
  'ipv6-tunnel': StubScene,
  'nat64': StubScene,
  'which-tool': StubScene,
  'wrap-final': StubScene,
})
