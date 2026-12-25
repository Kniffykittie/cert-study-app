'use client'
// Chapter 2.4 Part 2 scenes, file f: temp, humidity, closet, detect, sprinklers, agents, lookalikes, final (8).
// STUB (build step 1): each scene component draws a placeholder with the scene's title, so the lesson renders end to end.
// The scene builder replaces this file. Source of truth: docs/video-plans/network-plus-2-4b.md, the scenes' said → shown
// tables and Phone lines, plus Part 1's shared sections (Conventions, "Shared drawings — np-2-4.js"). Cue keys come from
// ch-2-4b-lesson.js. Shared drawings: np-2-4.js (Building, RackElevation, RackSide, AisleView, AirStream, Thermo, ShopGlyph,
// OrderSheet, OrderTracker, OnPill).
// Scene components (registered at the bottom): temp-intake, humidity-range, summer-closet, fire-triangle, sprinkler-types, clean-agents, power-lookalikes, walk-room.
// Drawings that will live here: RangeBar, StaticPic, DewPic, ClosetView, FireTri, Room, PipeRig, PairPics, WalkTiles.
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
  'temp-intake': stub('temp-intake'), // temp
  'humidity-range': stub('humidity-range'), // humidity
  'summer-closet': stub('summer-closet'), // closet
  'fire-triangle': stub('fire-triangle'), // detect
  'sprinkler-types': stub('sprinkler-types'), // sprinklers
  'clean-agents': stub('clean-agents'), // agents
  'power-lookalikes': stub('power-lookalikes'), // lookalikes
  'walk-room': stub('walk-room'), // final
})
