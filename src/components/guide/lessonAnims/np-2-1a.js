'use client'
// Chapter 2.1 Part 1 scenes, file a: open, table, sources, route-line, static, floating, dynamic, families, ospf.
// Source of truth: docs/video-plans/network-plus-2-1.md (APPROVED), the scenes' SHOW / Phone lines, + Part 1's shared sections
// (docs/video-plans/network-plus-2-1.md: Conventions, "Shared components (np-2-1.js) — reconciled", the Scenes → Files
// split). Cue keys come from ch-2-1-lesson.js. Shared drawings: np-2-1.js (routerGeo + ClinicRouters, RouteTable, RouteLine,
// AdLadder; read the scratchpad l21/shared_report.md for every prop as built), np-1-8.js, np-1-7.js, np-1-6.js, np-1-5.js,
// np-1-4.js, np-1-3.js (PktChip now takes `w`), np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: SortingOffice, SourceIcons, CmdCard (on np-1-4 LogLines), R1Edge, OrgHulls, DirectionsMap, LsaCard; CmdCard and R1Edge are EXPORTED to np-2-1b.js (build them first).
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `link-fails` (open)
// - `route-table-intro` (table)
// - `route-sources` (sources)
// - `route-line` (route-line)
// - `static-routes` (static)
// - `floating-static` (floating)
// - `dyn-steps` (dynamic)
// - `proto-families` (families)
// - `ospf-steps` (ospf)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-2-1'

registerAnims({
  'link-fails': StubScene,
  'route-table-intro': StubScene,
  'route-sources': StubScene,
  'route-line': StubScene,
  'static-routes': StubScene,
  'floating-static': StubScene,
  'dyn-steps': StubScene,
  'proto-families': StubScene,
  'ospf-steps': StubScene,
})
