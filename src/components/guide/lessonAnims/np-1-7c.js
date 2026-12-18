'use client'
// Chapter 1.7 Part 2 scene file (STUB, step 1 of the build). Scenes (docs/video-plans/network-plus-1-7*.md, "Scenes → Files"):
// - open (carve-open), why-split (split-why), borrow (borrow-bits), two-questions (size-two), vlsm-why (vlsm-why),
//   vlsm-build (vlsm-build), boundaries (vlsm-bound), classes (class-bits); part-only drawings DotNet, ParkingLot and the
//   Whiteboard deck WB_DECK_17B (exported for np-1-7d's final)
// Each scene component is registered below with the shared StubScene placeholder (title + id) so the lesson renders end
// to end; the scene builder replaces each placeholder with the real component. Shared drawings: np-1-7.js (one spec each,
// see scratchpad l17/shared_report.md).
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'

registerAnims({
  'carve-open': StubScene,
  'split-why': StubScene,
  'borrow-bits': StubScene,
  'size-two': StubScene,
  'vlsm-why': StubScene,
  'vlsm-build': StubScene,
  'vlsm-bound': StubScene,
  'class-bits': StubScene,
})
