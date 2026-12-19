'use client'
// Chapter 2.1 Part 1 scenes, file b: cost, heal, areas, eigrp, dual, bgp, bgp-bw, final.
// Source of truth: docs/video-plans/network-plus-2-1.md (APPROVED), the scenes' SHOW / Phone lines, + Part 1's shared sections
// (docs/video-plans/network-plus-2-1.md: Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files
// split). Cue keys come from ch-2-1-lesson.js. Shared drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, RouteLine,
// AdLadder; read the scratchpad l21/shared_report.md for every prop as built), np-1-8.js, np-1-7.js, np-1-6.js, np-1-5.js,
// np-1-4.js, np-1-3.js (PktChip now takes `w`), np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: CostCard, AreaMap, TopoTable, CheckCard, AsMap (imports CmdCard and R1Edge from np-2-1a.js).
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `ospf-cost` (cost)
// - `ospf-heal` (heal)
// - `ospf-areas` (areas)
// - `eigrp-basics` (eigrp)
// - `eigrp-dual` (dual)
// - `bgp-as` (bgp)
// - `bgp-brightwater` (bgp-bw)
// - `final-2-1` (final)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-2-1'

registerAnims({
  'ospf-cost': StubScene,
  'ospf-heal': StubScene,
  'ospf-areas': StubScene,
  'eigrp-basics': StubScene,
  'eigrp-dual': StubScene,
  'bgp-as': StubScene,
  'bgp-brightwater': StubScene,
  'final-2-1': StubScene,
})
