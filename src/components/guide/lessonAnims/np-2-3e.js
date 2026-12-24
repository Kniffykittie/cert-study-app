'use client'
// Chapter 2.3 Part 2 scenes, file e: psk, roles, login, leaver, guest, portal (6).
// STUB (build step 1): each scene component draws a placeholder with the scene's title, so the lesson renders end to end.
// The scene builder replaces this file. Source of truth: docs/video-plans/network-plus-2-3b.md (APPROVED), the scenes' said → shown tables and Phone
// lines, plus Part 1's shared sections (Conventions, "Shared drawings — np-2-3.js", "Scenes → files"). Cue keys come from
// ch-2-3b-lesson.js. Shared drawings: np-2-3.js (ApCell, Client, ClinicAir, Spectrum, ScanTable, AirtimeLane).
// Scene components (registered at the bottom): psk-problems, dot1x-roles, dot1x-steps, dot1x-leaver, guest-layers, captive-portal.
// Drawings that will live here: HqAir + hqGeo (all six layouts, exported to np-2-3d and np-2-3f; build it first), RoleRow, Ladder3, CertCard, VsRows (exported to np-2-3f), PhoneScreen, the shared Rail (exported to np-2-3f).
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
  'psk-problems': stub('psk-problems'), // psk
  'dot1x-roles': stub('dot1x-roles'), // roles
  'dot1x-steps': stub('dot1x-steps'), // login
  'dot1x-leaver': stub('dot1x-leaver'), // leaver
  'guest-layers': stub('guest-layers'), // guest
  'captive-portal': stub('captive-portal'), // portal
})
