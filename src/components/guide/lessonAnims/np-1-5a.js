'use client'
// Chapter 1.5 video scenes, file a: open … budget. Source of truth: docs/video-plans/network-plus-1-5.md (APPROVED v3).
// Cue keys come from ch-1-5-lesson.js. Shared drawings: np-1-5.js (Whiteboard, FiveQs, LinkPath, PairRun, Scope, CableEnd,
// FiberRun, Hallway, FiberArc, Plug, Optic, Dac, SwitchFace, AnnexMap, Section, CableRun, OrbitView, RowTable, Swatch),
// LabStrip (np-1-4.js), Glyph / Appl (np-1-2.js), KIT (LessonAnims.js). This file will hold:
// - `media-open` (scene open): Exam room four: the slow X-ray, the CLI card, Whiteboard (four cards), FiveQs
// - `pair-twist` (scene twist): why the wires twist: PairRun + Scope, CableEnd utp / stp, the ground wire
// - `cat-ladder` (scene categories): Cat 5 … Cat 8: RowTable, then LinkPath and exam room 4's payoff
// - `rj-plugs` (scene plugs): RJ45 and RJ11: Plug rj45 / rj11 / jack, the help-desk TicketCard
// - `name-decode` (scene names): reading 802.3 names: the name plate, the reach ruler, the reading list, LabStrip
// - `link-budget` (scene budget): 100 m = 90 + 10 (LinkPath brackets, stretch), autonegotiation, the duplex mismatch, LabStrip
// title-icons, part-map and class-plan are teach.js.
import { registerAnims } from '@/components/guide/LessonAnims'

registerAnims({})
