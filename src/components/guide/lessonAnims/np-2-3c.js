'use client'
// Chapter 2.3 Part 1 scenes, file c: types, bridge, mesh, antennas, placements, final (6).
// STUB (build step 1): each scene component draws a placeholder with the scene's title, so the lesson renders end to end.
// The scene builder replaces this file. Source of truth: docs/video-plans/network-plus-2-3.md (APPROVED v2.1), the scenes' said → shown tables and Phone
// lines, plus Part 1's shared sections (Conventions, "Shared drawings — np-2-3.js", "Scenes → files"). Cue keys come from
// ch-2-3-lesson.js. Shared drawings: np-2-3.js (ApCell, Client, ClinicAir, Spectrum, ScanTable, AirtimeLane).
// Scene components (registered at the bottom): net-types, net-bridge, net-mesh, ant-shape, ant-place, air-final.
// Drawings that will live here: TypeView, BridgeView, KennelYard, Pattern (omni / patch / Yagi / dish, top view), Doughnut (side view), Placements, Polarity, PairCards.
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
  'net-types': stub('net-types'), // types
  'net-bridge': stub('net-bridge'), // bridge
  'net-mesh': stub('net-mesh'), // mesh
  'ant-shape': stub('ant-shape'), // antennas
  'ant-place': stub('ant-place'), // placements
  'air-final': stub('air-final'), // final
})
