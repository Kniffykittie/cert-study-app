'use client'
// Chapter 1.7 Part 2 scene file (STUB, step 1 of the build). Scenes (docs/video-plans/network-plus-1-7*.md, "Scenes → Files"):
// - cidr (cidr-why), summarize (sum-four), not-clean (sum-messy), private (rfc1918), apipa (apipa), loopback (loopback),
//   scenarios (scenario-three), final (carve-final); part-only drawings LoopPC, TicketRows, RoomPlan
// Each scene component is registered below with the shared StubScene placeholder (title + id) so the lesson renders end
// to end; the scene builder replaces each placeholder with the real component. Shared drawings: np-1-7.js (one spec each,
// see scratchpad l17/shared_report.md).
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'

registerAnims({
  'cidr-why': StubScene,
  'sum-four': StubScene,
  'sum-messy': StubScene,
  'rfc1918': StubScene,
  'apipa': StubScene,
  'loopback': StubScene,
  'scenario-three': StubScene,
  'carve-final': StubScene,
})
