'use client'
// Chapter 2.1 Part 2 scenes, file d: nat-why, nat-kinds, pat-table, nat-limits, stick-why, subifs, stick-walk.
// Source of truth: docs/video-plans/network-plus-2-1b.md (APPROVED), the scenes' SHOW / Phone lines, + Part 1's shared sections
// (docs/video-plans/network-plus-2-1.md: Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files
// split). Cue keys come from ch-2-1b-lesson.js. Shared drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, RouteLine,
// AdLadder; read the scratchpad l21/shared_report.md for every prop as built), np-1-8.js, np-1-7.js, np-1-6.js, np-1-5.js,
// np-1-4.js, np-1-3.js (PktChip now takes `w`), np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: TwoDoors, NatWords, NatKinds, NatTable, BldgMap, TagFrame, SubifTable (TwoDoors, NatTable and BldgMap are EXPORTED to np-2-1e.js; build BldgMap first).
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `nat-why` (nat-why)
// - `nat-kinds` (nat-kinds)
// - `pat-table` (pat-table)
// - `nat-limits` (nat-limits)
// - `stick-why` (stick-why)
// - `subifs` (subifs)
// - `stick-walk` (stick-walk)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-2-1'

registerAnims({
  'nat-why': StubScene,
  'nat-kinds': StubScene,
  'pat-table': StubScene,
  'nat-limits': StubScene,
  'stick-why': StubScene,
  'subifs': StubScene,
  'stick-walk': StubScene,
})
