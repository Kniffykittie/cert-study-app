'use client'
// Chapter 1.7 Part 3 scene file (STUB, step 1 of the build). Scenes (docs/video-plans/network-plus-1-7*.md, "Scenes → Files"):
// - open (workout-open; + the part-only DeckStack), toolkit (workout-kit), and the workout-card stages for p1, p2, p3
//   (registerWorkoutStage(n, Stage) from np-1-7w.js; the shell draws the frame, twin reset and countdown)
// The workout-card stages (p1, p2, p3) register with registerWorkoutStage(n, Stage) from np-1-7w.js; until then the
// shell draws a placeholder in the work area. Each other scene component is registered below with the shared StubScene placeholder (title + id) so the lesson renders end
// to end; the scene builder replaces each placeholder with the real component. Shared drawings: np-1-7.js (one spec each,
// see scratchpad l17/shared_report.md).
import { registerAnims } from '@/components/guide/LessonAnims'
import { StubScene } from '@/components/guide/lessonAnims/np-1-7'
import '@/components/guide/lessonAnims/np-1-7w'
registerAnims({
  'workout-open': StubScene,
  'workout-kit': StubScene,
})
