'use client'
// Chapter 1.5 video scenes, file b: coax … connectors. Source of truth: docs/video-plans/network-plus-1-5.md (APPROVED v3).
// Cue keys come from ch-1-5-lesson.js. Shared drawings: np-1-5.js (Whiteboard, FiveQs, LinkPath, PairRun, Scope, CableEnd,
// FiberRun, Hallway, FiberArc, Plug, Optic, Dac, SwitchFace, AnnexMap, Section, CableRun, OrbitView, RowTable, Swatch),
// LabStrip (np-1-4.js), Glyph / Appl (np-1-2.js), KIT (LessonAnims.js). This file will hold:
// - `coax-line` (scene coax): coax: CableEnd coax, RG-6 vs RG-59, Plug ftype / bnc, the backup chain, LabStrip
// - `fiber-core` (scene fiber-light): light in glass: FiberRun, FiberArc, to-scale CableEnd fiber, the wavelength strip
// - `fiber-modes` (scene fiber-modes): single-mode vs multimode: two FiberRuns, Hallway, the comparison columns, Swatch
// - `annex-fiber` (scene annex): which fiber for the annex: AnnexMap, the comparison band, LabStrip
// - `fiber-plugs` (scene connectors): SC, LC, ST, MPO: Plug, polarity, the closet close-up (AnnexMap), polish Swatches
// title-icons, part-map and class-plan are teach.js.
import { registerAnims } from '@/components/guide/LessonAnims'

registerAnims({})
