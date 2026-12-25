'use client'
// Chapter 2.4 Part 1 scenes, file a: open, path, rooms, limit, idf, backbone, post (7).
// STUB (build step 1): each scene component draws a placeholder with the scene's title, so the lesson renders end to end.
// The scene builder replaces this file. Source of truth: docs/video-plans/network-plus-2-4.md, the scenes' said → shown
// tables and Phone lines, plus Part 1's shared sections (Conventions, "Shared drawings — np-2-4.js"). Cue keys come from
// ch-2-4-lesson.js. Shared drawings: np-2-4.js (Building, RackElevation, RackSide, AisleView, AirStream, Thermo, ShopGlyph,
// OrderSheet, OrderTracker, OnPill).
// Scene components (registered at the bottom): hq-open, desk-path, main-room, copper-limit, floor-closet, backbone-fiber, post-office.
// Drawings that will live here: MainRoom, PortZoom, DemarcStrip, FloorStack, CompareBars, TwoClosets, StrandPanel, PostTown, NetRow.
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
  'hq-open': stub('hq-open'), // open
  'desk-path': stub('desk-path'), // path
  'main-room': stub('main-room'), // rooms
  'copper-limit': stub('copper-limit'), // limit
  'floor-closet': stub('floor-closet'), // idf
  'backbone-fiber': stub('backbone-fiber'), // backbone
  'post-office': stub('post-office'), // post
})
