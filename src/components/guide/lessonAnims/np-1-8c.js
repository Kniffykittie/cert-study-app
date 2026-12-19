'use client'
// Chapter 1.8 Part 2 scenes, file c: open, vxlan-why, vxlan-wrap, vxlan-walk, headers (its b4–b5 MtuBar builder), tenants, dci.
// Source of truth: docs/video-plans/network-plus-1-8b.md (APPROVED v3)
// + Part 1's shared sections. Cue keys come from ch-1-8b-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop,
// FeatureTracker, WrapBar, HexTiles; read the scratchpad l18/shared_report.md for every prop as built), np-1-7.js, np-1-6.js,
// np-1-5.js, np-1-4.js, np-1-3.js, np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: TenantBox, VmChip, MtuBar (on np-1-7 PlanBar), ShipBox, WB_DECK_18B (MtuBar and WB_DECK_18B EXPORTED
// to np-1-8e.js). The headers scene's lesson data uses np-1-1 `header-fields` (with the CC9 ruler) for all its beats: its
// b4–b5 MtuBar needs a wrapper registered here (e.g. 'headers-mtu' drawing HeaderFields for b0–b3, then the MtuBar) and
// the scene's visual name changed to it in ch-1-8b-lesson.js.
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `wrap-open` (open)
// - `vxlan-why` (vxlan-why)
// - `vxlan-wrap` (vxlan-wrap)
// - `vxlan-walk` (vxlan-walk)
// - `vxlan-tenants` (tenants)
// - `dci` (dci)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-1-8'

registerAnims({
  'wrap-open': StubScene,
  'vxlan-why': StubScene,
  'vxlan-wrap': StubScene,
  'vxlan-walk': StubScene,
  'vxlan-tenants': StubScene,
  'dci': StubScene,
})
