'use client'
// Chapter 1.7 Part 1 scene file (STUB, step 1 of the build). Scenes (docs/video-plans/network-plus-1-7*.md, "Scenes → Files"):
// - hosts (host-count), and + and26 (and-ladder), reserved (reserved-ends), block (block-size), big-block (block-third),
//   tiny (tiny-blocks), solve (ticket-solve)
// Each scene component is registered below with the shared StubScene placeholder (title + id) so the lesson renders end
// to end; the scene builder replaces each placeholder with the real component. Shared drawings: np-1-7.js (one spec each,
// see scratchpad l17/shared_report.md).
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'

registerAnims({
  'host-count': StubScene,
  'and-ladder': StubScene,
  'reserved-ends': StubScene,
  'block-size': StubScene,
  'block-third': StubScene,
  'tiny-blocks': StubScene,
  'ticket-solve': StubScene,
})
