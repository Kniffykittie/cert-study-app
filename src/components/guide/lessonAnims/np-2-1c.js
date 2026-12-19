'use client'
// Chapter 2.1 Part 2 scenes, file c: open, contains, longest, ad, metric.
// Source of truth: docs/video-plans/network-plus-2-1b.md (APPROVED), the scenes' SHOW / Phone lines, + Part 1's shared sections
// (docs/video-plans/network-plus-2-1.md: Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files
// split). Cue keys come from ch-2-1b-lesson.js. Shared drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, RouteLine,
// AdLadder; read the scratchpad l21/shared_report.md for every prop as built), np-1-8.js, np-1-7.js, np-1-6.js, np-1-5.js,
// np-1-4.js, np-1-3.js (PktChip now takes `w`), np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: RulesRail, NestBars, RuleFunnel, WB_DECK_21B (WB_DECK_21B is EXPORTED to np-2-1e.js for final).
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `rs-open` (open)
// - `rs-contains` (contains)
// - `rs-longest` (longest)
// - `rs-ad` (ad)
// - `rs-metric` (metric)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-2-1'

registerAnims({
  'rs-open': StubScene,
  'rs-contains': StubScene,
  'rs-longest': StubScene,
  'rs-ad': StubScene,
  'rs-metric': StubScene,
})
