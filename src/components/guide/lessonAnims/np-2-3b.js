'use client'
// Chapter 2.3 Part 1 scenes, file b: width, regulatory, dfs, ssid, multi, scan (6).
// STUB (build step 1): each scene component draws a placeholder with the scene's title, so the lesson renders end to end.
// The scene builder replaces this file. Source of truth: docs/video-plans/network-plus-2-3.md (APPROVED v2.1), the scenes' said → shown tables and Phone
// lines, plus Part 1's shared sections (Conventions, "Shared drawings — np-2-3.js", "Scenes → files"). Cue keys come from
// ch-2-3-lesson.js. Shared drawings: np-2-3.js (ApCell, Client, ClinicAir, Spectrum, ScanTable, AirtimeLane).
// Scene components (registered at the bottom): chan-width, reg-domain, dfs-radar, ssid-names, multi-ssid, scan-read.
// Drawings that will live here: ChannelStrip5 (5 GHz numbers + DFS shading + one bonding tier at a time), the domain card, DfsSteps, PowerMeter (exported to np-2-3c for placements b5), BssidGrid.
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
  'chan-width': stub('chan-width'), // width
  'reg-domain': stub('reg-domain'), // regulatory
  'dfs-radar': stub('dfs-radar'), // dfs
  'ssid-names': stub('ssid-names'), // ssid
  'multi-ssid': stub('multi-ssid'), // multi
  'scan-read': stub('scan-read'), // scan
})
