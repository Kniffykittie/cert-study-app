'use client'
// Chapter 1.8 Part 1 scenes, file a: open, planes, city, apis, sdn, quarantine, sdn-nav, iac, playbook, drift, upgrades.
// Source of truth: docs/video-plans/network-plus-1-8.md (APPROVED v3)
// + Part 1's shared sections. Cue keys come from ch-1-8-lesson.js. Shared drawings: np-1-8.js (ClinicWan + clinicGeo, Laptop,
// FeatureTracker, WrapBar, HexTiles; read the scratchpad l18/shared_report.md for every prop as built), np-1-7.js, np-1-6.js,
// np-1-5.js, np-1-4.js, np-1-3.js, np-1-2.js, KIT (LessonAnims.js).
// Drawings that live here: HuntLog (on np-1-4 LogLines), CityGrid, NavApp, FileCard, YamlCard, ReportCard, Fleet; AlertCard,
// PlaneStack, CtrlMap, PolicyCard (EXPORTED to np-1-8b.js; specs in Part 1's "Shared components (np-1-8.js) — reconciled").
// STUB: each scene below is registered with the shared placeholder (its title + "to be built") so the lesson renders end
// to end; replace each entry with the real component as it lands.
// - `laptop-hunt` (open)
// - `plane-stack` (planes)
// - `plane-city` (city)
// - `api-call` (apis)
// - `sdn-layers` (sdn)
// - `sdn-quarantine` (quarantine)
// - `sdn-nav` (sdn-nav)
// - `iac-files` (iac)
// - `playbook-read` (playbook)
// - `drift-fleet` (drift)
// - `upgrade-steps` (upgrades)
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-1-8'

registerAnims({
  'laptop-hunt': StubScene,
  'plane-stack': StubScene,
  'plane-city': StubScene,
  'api-call': StubScene,
  'sdn-layers': StubScene,
  'sdn-quarantine': StubScene,
  'sdn-nav': StubScene,
  'iac-files': StubScene,
  'playbook-read': StubScene,
  'drift-fleet': StubScene,
  'upgrade-steps': StubScene,
})
