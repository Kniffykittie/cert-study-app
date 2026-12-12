'use client'
// Chapter 1.5 video scenes, file c: optics … plenum. Source of truth: docs/video-plans/network-plus-1-5.md (APPROVED v3).
// Cue keys come from ch-1-5-lesson.js. Shared drawings: np-1-5.js (Whiteboard, FiveQs, LinkPath, PairRun, Scope, CableEnd,
// FiberRun, Hallway, FiberArc, Plug, Optic, Dac, SwitchFace, AnnexMap, Section, CableRun, OrbitView, RowTable, Swatch),
// LabStrip (np-1-4.js), Glyph / Appl (np-1-2.js), KIT (LessonAnims.js). This file will hold:
// - `optic-slots` (scene optics): transceivers: SwitchFace, Optic, RowTable family table, breakout, AnnexMap at 0.7, the order slip
// - `dac-rack` (scene dac): DAC and twinax: the rack, Dac / AOC, CableEnd twinax vs coax, the annex strip
// - `plenum-air` (scene plenum): plenum cable: Section, CableRun prints, the quote card, the ratings ladder
// title-icons, part-map and class-plan are teach.js.
import { registerAnims } from '@/components/guide/LessonAnims'

registerAnims({})
