'use client'
// Chapter 1.7 Part 1 scene file (STUB, step 1 of the build). Scenes (docs/video-plans/network-plus-1-7*.md, "Scenes → Files"):
// - open (ticket-open), octets (addr-bits), two-parts (two-parts), mask (mask-line; + the part-only PhoneCard), place (bit-place),
//   to-binary (to-binary), nine (mask-nine), prefix (prefix-mask)
// Each scene component is registered below with the shared StubScene placeholder (title + id) so the lesson renders end
// to end; the scene builder replaces each placeholder with the real component. Shared drawings: np-1-7.js (one spec each,
// see scratchpad l17/shared_report.md).
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'

registerAnims({
  'ticket-open': StubScene,
  'addr-bits': StubScene,
  'two-parts': StubScene,
  'mask-line': StubScene,
  'bit-place': StubScene,
  'to-binary': StubScene,
  'mask-nine': StubScene,
  'prefix-mask': StubScene,
})
