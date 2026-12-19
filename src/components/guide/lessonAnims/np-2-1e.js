'use client'
// Chapter 2.1 Part 2 scenes, file e: fhrp-why, vip, hsrp, fhrp-kinds, one-trip, final.
// Source of truth: docs/video-plans/network-plus-2-1b.md (APPROVED), the scenes' SHOW / Phone lines, + Part 1's shared sections
// (docs/video-plans/network-plus-2-1.md: Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files
// split). Cue keys come from ch-2-1b-lesson.js. Shared drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, RouteLine,
// AdLadder; read the scratchpad l21/shared_report.md for every prop as built), np-1-8.js, np-1-7.js, np-1-6.js, np-1-5.js,
// np-1-4.js, np-1-3.js (PktChip now takes `w`), np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: ConfigCard, ArpCard, MacRow, VipPill, HsrpTimeline, OnCall, OneTrip + StopCards (imports WB_DECK_21B from np-2-1c.js, TwoDoors, NatTable and BldgMap from np-2-1d.js).
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `fhrp-why` (fhrp-why)
// - `fhrp-vip` (vip)
// - `hsrp-time` (hsrp)
// - `fhrp-kinds` (fhrp-kinds)
// - `one-trip` (one-trip)
// - `rs-final` (final)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-2-1'

registerAnims({
  'fhrp-why': StubScene,
  'fhrp-vip': StubScene,
  'hsrp-time': StubScene,
  'fhrp-kinds': StubScene,
  'one-trip': StubScene,
  'rs-final': StubScene,
})
