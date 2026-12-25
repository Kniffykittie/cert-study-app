'use client'
// Chapter 2.4 Part 2 scenes, file d: open, rack, problems, types, size, runtime, blink, pdu (8).
// STUB (build step 1): each scene component draws a placeholder with the scene's title, so the lesson renders end to end.
// The scene builder replaces this file. Source of truth: docs/video-plans/network-plus-2-4b.md, the scenes' said → shown
// tables and Phone lines, plus Part 1's shared sections (Conventions, "Shared drawings — np-2-4.js"). Cue keys come from
// ch-2-4b-lesson.js. Shared drawings: np-2-4.js (Building, RackElevation, RackSide, AisleView, AirStream, Thermo, ShopGlyph,
// OrderSheet, OrderTracker, OnPill).
// Scene components (registered at the bottom): blink-open, mdf-rack, ups-problems, ups-types, ups-size, ups-runtime, blink-again, pdu-grades.
// Drawings that will live here: MdfMap, OutageBar, FacForm, UList, VoltTrace, AcDc, PowerPath, KindTabs, JobCard, TwinDials, CartHall
// (exported to e), RatingBar + the one bar core, SumList, RuntimeChart, BridgePic, PowerChain, PduCard.
import { KIT, registerAnims } from '@/components/guide/LessonAnims'

const { Txt } = KIT

function stub(name) {
  function Stub({ P, scene }) {
    const W = P ? 540 : 960, H = P ? 675 : 540
    return (
      <g data-stub={name}>
        <rect x={P ? 40 : 120} y={H / 2 - 70} width={W - (P ? 80 : 240)} height="140" rx="16" fill="var(--surface)" stroke="var(--text-secondary)" strokeWidth="2" strokeDasharray="8 6" />
        <Txt x={W / 2} y={H / 2 - 6} s={P ? 24 : 30} w={800}>{scene?.title || name}</Txt>
        <Txt x={W / 2} y={H / 2 + 32} s={19} w={600} fill="var(--text-secondary)">{`${name} · scene not built yet`}</Txt>
      </g>
    )
  }
  Stub.displayName = `Stub(${name})`
  return Stub
}

registerAnims({
  'blink-open': stub('blink-open'), // open
  'mdf-rack': stub('mdf-rack'), // rack
  'ups-problems': stub('ups-problems'), // problems
  'ups-types': stub('ups-types'), // types
  'ups-size': stub('ups-size'), // size
  'ups-runtime': stub('ups-runtime'), // runtime
  'blink-again': stub('blink-again'), // blink
  'pdu-grades': stub('pdu-grades'), // pdu
})
