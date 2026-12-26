# Cert Study App — Build Notes

## Project Overview
A personal command center combining a study platform for CCNA, CompTIA Network+, and Security+ certifications with a life tracking hub for health, fitness, and wellness.

## Tech Stack
- **Frontend:** Next.js 16.2.7 (App Router, `src/` directory, Turbopack)
- **Backend:** Supabase (PostgreSQL + RLS)
- **AI:** Anthropic Claude API (`claude-sonnet-4-6`)
- **Hosting:** Vercel
- **Version Control:** GitHub
- **Styling:** Inline styles only — no Tailwind classes in JSX

## Architecture
- **Home Page** — morning brief snapshot, two-door navigation into Study Hub and Life Hub
- **Study Hub** — all cert studying features
- **Life Hub** — health, fitness, and nutrition tracking

## Color Theme — Villainous Dark
- Background: #0D0D0D
- Surface/Cards: #1A1A1A
- Border/Dividers: #2A2A2A
- Primary Accent: #0080FF — Electric Blue
- Secondary Accent: #7B2FBE — Dark Purple
- Text Primary: #E8E8E8
- Text Secondary: #888888
- Success: #2ECC71 — Green
- Error/Weak: #CC0000 — Crimson Red
- Warning/Average: #F1C40F — Gold

## Life Hub Section Colors
- Overview: #a78bfa (accent-purple)
- Goals: #06b6d4 (cyan/teal)
- Health: #22c55e (green)
- Nutrition: #f97316 (orange)
- Workouts: #3b82f6 (blue)

---

## Session Rules

### Code & Documentation Rules (Enforced by Pre-Push Hook)
- **Pre-push hook** at `.githooks/pre-push` blocks any push that changes code files without also updating `CLAUDE.md` and `build-notes.md` in the same commit. Run `npm run setup-hooks` once after cloning.
- **Update both `CLAUDE.md` and `build-notes.md`** in the same commit as any feature or fix — never at end-of-session only.
- **After every commit/push**, give the user the pull command in a copyable code block:
  ```
  git pull origin claude/adoring-shannon-sTxW8
  ```
- **After every change or fix**, provide a brief summary:
  1. What the problem was (or what was requested)
  2. What was changed (files/logic updated)
  3. What to test to confirm it works
- **Phase log format:** newest phase at the top, labeled `### Phase N - Complete`, bullet points only — no sub-headers inside a phase entry.
- **DB table created or column added** → update the Database Tables section in the same commit.
- **Security item built** → mark it ✅ in the Security Status table in the same commit.

### Feature Tracking Rules (Enforced Every Session)
- **Any feature discussed but not built in the same session must be added to Future Features before the conversation ends.** Even a one-liner placeholder is enough. No exceptions. This is what prevents things from falling through the cracks between sessions.
- **At the start of any planning session** ("what should we build?", "what's left?", "let's make a plan") — read the Future Features section before discussing new ideas. Do not re-spec things already captured.
- **Cross-check rule (enforced before finalizing any new feature spec):** Before fully speccing a new feature, scan all existing Future Features items and ask: Does this new idea correlate with, conflict with, duplicate, or depend on anything already specced? If it correlates → update the existing spec to note the connection. If it conflicts → resolve the conflict before writing new spec. If it depends on something → note the dependency explicitly in the spec. This prevents designing features in isolation that later fight each other or unknowingly duplicate work.
- **When a feature is built**, move its entry from Future Features to the Phase Log. Never leave it in both places.
- **QA items** are removed from the Untested section once the user confirms tested and passing.
- **Future Features status tags:** 💬 Discussed (idea floated, not fully specced) | 📋 Fully Specced (design complete, ready to build) | ⏳ Pending Build (specced and queued, not started)

---

## Active Branch
`claude/sleepy-keller-rqiv6h`

---

## Database Tables

### Study Hub
| Table | Purpose |
|-------|---------|
| `question_answers` | Every answered question — cert, topic, correct flag, timestamp, question_snapshot JSONB (wrong answers only), learned_at |
| `topic_performance` | Aggregated accuracy per cert+topic — drives spaced repetition and weak domain features |
| `test_sessions` | Completed test records — cert, mode, score_pct, correct, total_questions, duration_seconds, completed_at |
| `paused_tests` | In-progress tests saved as JSON with full state for resume |
| `question_templates` | Template library with variable_sets and is_retired flag; `source_ref` TEXT (Phase 198, partial unique index): where an imported row came from, e.g. `np-guide:1.7:<hash>` for a Network+ study-guide question; NULL for generated/hand-written templates |
| `bookmarked_questions` | Bookmarks with reason, notes, and full question snapshot |
| `flagged_questions` | User-reported question issues |
| `lab_progress` | Completed lab steps per user (user_id, lab_set_id, lab_id, step_id, completed_at) |
| `lab_notes` | Per-lab freeform notes per user (user_id, lab_set_id, lab_id, notes, updated_at) |
| `guide_progress` | Study Guide chapter progress — user_id, cert, chapter_id, completed_at (NULL = in progress; set when the chapter quiz is passed ≥80%), best_score SMALLINT 0–100, last_page SMALLINT (resume), updated_at; PK (user_id, cert, chapter_id); RLS `auth.uid() = user_id` + restrictive `require_aal2_if_enrolled`; cleared by Settings per-cert / all-study reset and by account delete (Phases 161, 163) |
| `guide_feedback` | Guide "Report a problem" messages — id, user_id, cert, chapter_id, page, page_title, message (1–2000 chars), created_at; RLS insert/select/delete own + `require_aal2_if_enrolled`; owner reads all through `/api/owner/guide-feedback` (admin client), shown on the Flagged page; cleared by resets + account delete (Phase 163) |
| `lab_timers` | Per-lab timer state — elapsed_seconds, is_running, last_started_at; unique per user+lab |
| `flashcards` | Generated flashcard decks — saved permanently per cert |
| `flashcard_progress` | Per-card mastery state: mastered flag, consecutive_correct count |

### User & Auth
| Table | Purpose |
|-------|---------|
| `profiles` | User display name, exam_dates JSONB, daily_goal INT, default_cert TEXT, is_disabled BOOLEAN, settings_pin_hash TEXT (bcrypt), authenticator_name TEXT, notification_preferences JSONB (10 boolean keys; briefs default true, nudges default false), notification_times JSONB (per-type "HH:MM" custom send-time overrides; unset = derived default), timezone TEXT (IANA tz for local-time notification firing), exam_versions JSONB NOT NULL DEFAULT '{}' (per-cert exam blueprint, e.g. {"ccna":"v2.0"}; unset = app default — Phase 143) |
| `invite_codes` | Single-use signup codes — code TEXT UNIQUE, created_by, used_by, used_at TIMESTAMPTZ; null = unused |
| `join_attempts` | IP brute force tracking for /join — ip TEXT, attempted_at, success BOOLEAN; `check_join_rate_limit(ip)` Postgres function |
| `recovery_codes` | 2FA recovery codes — user_id, code_hash TEXT (bcrypt), used_at TIMESTAMPTZ (null = unused); RLS user-scoped |
| `api_rate_limits` | Per-user per-route per-hour call counts; incremented atomically via `increment_rate_limit` Postgres function |
| `push_subscriptions` | Web Push subscriptions — user_id, endpoint, p256dh, auth_key, user_agent; UNIQUE on user_id+endpoint; RLS: user manages own |
| `push_notification_log` | Delivery dedup log — user_id, sent_date TEXT, `"window"` TEXT (morning/midday/evening), title, body, delivered BOOLEAN; UNIQUE on user_id+sent_date+window; RLS: user SELECT only |

### Health & Wearables
| Table | Purpose |
|-------|---------|
| `google_health_tokens` | OAuth tokens — access_token, refresh_token, expires_at, last_synced_at; one row per user |
| `health_steps_hourly` | Cached step counts — one row per user/date/hour (EST) |
| `health_heart_rate_daily` | Daily HR summary — avg_bpm, min_bpm, max_bpm, resting_bpm, hrv_rmssd per user/date |
| `health_heart_rate_intraday` | Per-hour HR — avg/min/max_bpm, sample_count; UNIQUE on user_id+date+hour; RLS enabled |
| `health_heart_rate_5min` | Per-5-minute HR — avg/min/max_bpm; minute_bucket 0–1435; UNIQUE on user_id+date+minute_bucket; RLS enabled |
| `health_sleep_sessions` | Sleep sessions — stages JSONB, timeline JSONB, is_nap; quality columns: onset_minutes, efficiency_pct, awake_count, longest_stretch_min, restlessness TEXT, sleep_score SMALLINT; keyed by Google session_id |
| `manual_steps_daily` | Manual step count per user per day — user_id, date, steps; fallback when Google Health not connected |
| `daily_checkins` | Energy (1–5), mood (1–5), sleep_hours NUMERIC, note per day; afternoon_energy, afternoon_mood, afternoon_note (Phase 76); UNIQUE on user_id+date; RLS enabled |
| `water_logs` | Plain water intake — user_id, date, amount_oz NUMERIC; one row per tap; RLS enabled |

### Goals & Body
| Table | Purpose |
|-------|---------|
| `goals_profiles` | Full health goals profile — goals TEXT[], height_inches, weight_lbs, age, sex, body_composition, job_activity, exercise_types, exercise_days_per_week, exercise_duration_min, exercise_consistency, activity_level, activity_level_note, daily_steps, target_weight_lbs, timeline, notes, ai_overview, biggest_obstacles TEXT[], primary_motivations TEXT[], why_goals, dietary_preferences TEXT[], sleep_hours, water_goal_oz, custom_tdee INT, weekly_schedule JSONB, wake_time TIME, bedtime TIME (Phase 76); UNIQUE on user_id |
| `body_measurements` | Dated measurements — weight_lbs, waist_in, hips_in, chest_in, left/right arm/thigh, neck_in; UNIQUE on user_id+date; RLS enabled |
| `progress_photos` | Progress photos — storage_path TEXT, taken_date DATE, note TEXT; private bucket `progress-photos`; signed URLs (1hr); magic byte validation on upload; RLS enabled |
| `tdee_suggestions` | TDEE calibration queue — suggested_tdee, current_tdee, implied_tdee, avg_calories_logged, weight_change_lbs, data_days, reason, status (pending/accepted/dismissed); RLS enabled |

### Nutrition
| Table | Purpose |
|-------|---------|
| `food_cache` | Shared OFFs results — barcode (unique), full macro + micro fields (39 total after Phase 60), servings_per_container, source; cached permanently (ODbL license); no RLS |
| `my_foods` | User food library — name, brand, serving_size_label, servings_per_container, all 39 nutrition fields, last_logged_at, log_count, is_pinned, is_drink; RLS user-scoped |
| `ai_food_intel_cache` | AI food intelligence — food_key (normalized name, unique), intel JSONB (GI, satiety, density, processing, timing, pairings, fun fact); shared across users; cached forever |
| `food_log_entries` | Food log — user/date/meal_slot, name, brand, servings, all nutrition fields (multiplied by servings), source, food_cache_id, my_food_id; RLS user-scoped |
| `meal_plans` | Weekly meal plan headers — week_start DATE (Monday); UNIQUE on user_id+week_start; RLS user-scoped |
| `meal_plan_entries` | Planned foods per day/slot — plan_id, day_of_week SMALLINT (0=Mon), meal_slot, name, servings, full nutrition fields; RLS user-scoped |
| `supplement_stack` | Active supplements — name, dose, timing, nutrients JSONB (nutrient→"amount unit"), is_active BOOLEAN; RLS user-scoped |
| `supplement_profiles` | Cached AI supplement info cards — supplement_name (unique normalized), ai_profile JSONB; shared across users |
| `supplement_logs` | Daily adherence log — user_id, supplement_id (FK), date, taken_at; UNIQUE on user_id+supplement_id+date; RLS user-scoped |
| `nutrient_profiles` | Cached AI nutrient encyclopedia entries — nutrient_key (unique slug), ai_profile JSONB; shared across users |

### Workouts
| Table | Purpose |
|-------|---------|
| `exercises` | Exercise library — name, body_part, equipment, target, secondary_muscles[], instructions[], gif_url (nullable) |
| `workout_profiles` | Fitness profile — experience, goals, days_per_week, fitness stats, equipment, limitations, available_weights |
| `workout_plans` | AI-generated weekly plans — plan JSONB (7 day objects), plan_notes, progression_notes, schedule JSONB, is_active |
| `workout_logs` | Completed sessions — plan_id, day_of_week, day_label, duration_seconds, hr_zones JSONB, is_partial, post_workout_difficulty/energy/note; RLS enabled |
| `workout_log_sets` | Sets per session — log_id, exercise_name, set_number, set_type (warmup/working/dropset), weight_lbs, reps, rep_range; RLS enabled |
| `stretch_logs` | Stretch session logs — user_id, date, stretch_ids TEXT[], session_type (pre_workout/post_workout/standalone), duration_seconds, logged_at; RLS user-scoped |
| `workout_session_overrides` | Today-only exercise swaps from check-in suggestions — user_id, date, original_exercise, override_exercise, reason, applied_at; RLS user-scoped |

### Reporting
| Table | Purpose |
|-------|---------|
| `daily_briefs` | Cached daily AI paragraph — brief_text, data_snapshot JSONB; UNIQUE on user_id+date; generated once per day; RLS user-scoped |
| `monthly_wraps` | Cached monthly AI wrap-up — month TEXT (YYYY-MM), report_data JSONB, ai_narrative TEXT; UNIQUE on user_id+month; cached forever; RLS user-scoped |
| `schedule_events` | Timed My Schedule blocks — title, category (work/social/appointment/travel/other), start_time/end_time TIME, notes; recurrence 'weekly' (day_of_week 0–6) or 'once' (event_date DATE); CHECK enforces anchor per recurrence; RLS user-scoped |
| `schedule_notes` | My Schedule planning notes — scope ('month'|'week'), period (YYYY-MM or Monday date), note TEXT; UNIQUE on user_id+scope+period; RLS user-scoped |

---

## Security Status
All items are ✅ built. This section is reference only — not a to-do list.

| # | Feature | Status | Notes |
|---|---------|--------|-------|
| 1 | Rate limiting on AI endpoints | ✅ Built | `api_rate_limits` table + `increment_rate_limit` Postgres function; all AI routes check before proceeding |
| 2 | RLS on every table | ✅ Enforced | Rule: every new table gets RLS in the same migration. Pattern: `user_id = auth.uid()` |
| 3 | Progress photos — private storage + signed URLs | ✅ Built | Magic byte validation (JPEG/PNG/WebP); private `progress-photos` bucket; 1hr signed URLs |
| 4 | `getUser()` on sensitive routes | ✅ Built | All AI routes and destructive routes use `getUser()` not `getSession()` |
| 5 | Prompt injection protection | ✅ Built | All user-supplied free text in AI prompts wrapped in `<user_input>` tags |
| 6 | Brute force on `/join` | ✅ Built | IP rate limit; `join_attempts` table; `check_join_rate_limit(ip)`; 5 fails/hr blocks IP for 60min |
| 7 | Account deletion | ✅ Built | `POST /api/delete-account` — full cascade delete + Supabase admin auth removal |
| 8 | `is_disabled` flag | ✅ Built | `profiles.is_disabled` checked at top of every AI route; owner flips via admin panel |
| 9 | Email verification | ✅ Dashboard | Enabled in Supabase Auth dashboard |
| 10 | Sign out everywhere | ✅ Built | `supabase.auth.signOut({ scope: 'global' })` in Settings |
| 11 | Email enumeration prevention | ✅ Dashboard | Enabled in Supabase Auth dashboard |
| 12 | Owner PIN for elevated actions | ✅ Built | `OWNER_PIN_HASH` env var; bcrypt compare; 3-attempt lockout 1hr; `POST /api/owner/verify-pin` |
| 13 | Privacy PIN (user-controlled) | ✅ Built | `profiles.settings_pin_hash` bcrypt; `settings-pin/set\|verify\|remove` routes |
| 14 | 2FA — TOTP via authenticator app | ✅ Built | Supabase MFA; QR enrollment; recovery codes in `recovery_codes`; TOTP login gate |
| 15 | Owner admin panel | ✅ Built | User list, disable/enable, force logout, send reset, reset 2FA, clear PIN — all in Settings |
| 16 | Invite-only signup | ✅ Built | `invite_codes` table; `/join` page; `validate` + `redeem` routes; IP brute force protection |
| 17 | OAuth CSRF protection | ✅ Built | State param stored in httpOnly cookie (10min); validated in `/api/health/callback` before code exchange |
| 18 | Barcode SSRF prevention | ✅ Built | `/^\d{8,14}$/` validation on barcode before use; `encodeURIComponent` in OFF URL; 400 on bad format |
| 19 | Chat history injection prevention | ✅ Built | Role whitelist `['user','assistant']`; last 20 messages only; 2000 char/msg limit |
| 20 | Invite code enumeration prevention | ✅ Built | `invite/redeem` rate-limited (10/hr); unified error "Invalid or already used code" |
| 21 | Recovery code brute force prevention | ✅ Built | `2fa/use-recovery` rate-limited (5/hr via `api_rate_limits`) |
| 22 | Rate limit fail-closed | ✅ Built | `checkRateLimit` returns `{ allowed: false }` on DB error — was fail-open |
| 23 | Owner PIN serverless lockout | ✅ Built | Lockout persisted in `api_rate_limits` DB — survives cold starts |
| 24 | Settings-PIN brute force prevention | ✅ Built | `settings-pin/verify` and `settings-pin/remove` rate-limited (10/hr) — Phase Audit |
| 25 | Weekly-wrap rate limiting | ✅ Built | `life-hub/weekly-wrap` POST limited to 3/hr — was unrated — Phase Audit |
| 26 | Daily-brief all windows rate-limited | ✅ Built | afternoon + evening windows now have entries in LIMITS map (2/hr each) — Phase Audit |
| 27 | Recovery code regeneration rate limit | ✅ Built | `2fa/generate-recovery` rate-limited (3/hr) — Phase Audit |
| 28 | Chat history injection — exercise-chat + checkin/chat | ✅ Built | Both now apply role whitelist + 20-msg slice + 2000-char cap matching chat/route.js — Phase Audit |
| 29 | Atomic rate limiting — TOCTOU fix | ✅ Built | `checkin/insight` + `coaching-response` converted to increment-first atomic pattern — Phase Audit |
| 30 | Prompt injection — exercises_completed | ✅ Built | `exercises_completed` in coaching-response wrapped in user_input tags with per-item cap — Phase Audit |
| 31 | Prompt injection — todays_exercises | ✅ Built | `todays_exercises` in checkin/insight + checkin/chat wrapped in user_input tags — Phase Audit |
| 32 | Lab input length caps | ✅ Built | `lab-doc-feedback` + `lab-summary`: stepTitle/stepContent/documentPrompts/labTitle/labDescription all capped — Phase Audit |
| 33 | generate-questions count cap | ✅ Built | `count` validated 1–150; prevented potential infinite loop — Phase Audit |
| 34 | workout_log_sets delete IDOR guard | ✅ Built | Added `.eq('user_id', user.id)` to sets delete in workouts/log — Phase Audit |
| 35 | owner/admin/clear-pin self-target guard | ✅ Built | Owner can no longer clear own PIN via admin endpoint — Phase Audit |
| 36 | Search query length cap | ✅ Built | Nutrition search `q` param capped at 200 chars — Phase Audit |
| 37 | Push endpoint URL validation | ✅ Built | Endpoint must be https:// URL ≤ 2048 chars — Phase Audit |
| 38 | generate-flashcards session.user.id crash fix | ✅ Built | Was `session.user.id` (undefined) — fixed to `user.id` — Phase Audit |
| 39 | Old 2FA recovery codes invalidated on re-enroll | ✅ Built | `2fa/generate-recovery` deletes prior codes with the service role (user-client delete was a silent no-op) — Phase 141 |
| 40 | Signed-out redirect | ✅ Built | `proxy.js` → `/login` when no `sb-*-auth-token` cookie (UX only; RLS/getUser remain the boundary) — Phase 141 |
| 41 | SECURITY DEFINER RPC ownership | ✅ Built | `assert_caller_is(uuid)` in upsert_topic_performance / increment_rate_limit / upsert_steps_hourly / bump_my_food_recency; anon EXECUTE revoked — Phase 142 |
| 42 | Invite-only signup enforced server-side | ✅ Built (needs dashboard toggle) | `POST /api/invite/signup` claims code → admin createUser; requires public signups OFF in Supabase Auth — Phase 142 |

---

## Untested — Needs QA
Remove items once tested and confirmed working.

### Phase 163 — Study Guide learning loop + labs
- Page 1: take the warm-up with a few wrong answers → summary says which pages teach them; "Skip, start reading" works
- Any page: Quick check → explanation shows; 🤔 Explain this differently → tutor chat opens and explains the page; ⚑ Report a problem → sends (Flagged page shows it to the owner; Dismiss removes it)
- Page 2 and 11 drills (matching) and page 12 stepper (Next layer down)
- Leave mid-chapter, come back → "Continue where you left off" on page 1, the guide landing, and the dashboard
- Last page: flashcards flip / Again / Got it; chapter quiz < 80% → "Review these pages" links; ≥ 80% → chapter shows ✓ Complete; the result appears on Results as "Guide Quiz"; missed questions show in Wrong Answer Review
- One-page summary → Print or save as PDF shows only the summary in dark-on-white
- Labs: open each of the 4 Brightwater labs, follow them in Packet Tracer 8.x, answer the checkpoints, and confirm every "you should see" matches
- Mixed mode test now saves (it was failing before)

### Phase 161/162 — Study Guide pilot
- Open 1.1 → page through with Next (and ←/→ on desktop) and the ☰ Contents list; tap several purple terms → card opens, closes with × / backdrop / Escape
- Read through on phone and desktop; on the last page take the 2-question check; tap Mark chapter complete → back on the landing page 1.1 shows ✓; undo clears it
- Settings → reset Network+ study data → 1.1 is no longer marked complete

### Phase 142 — Invite signup + RPC lockdown
- After turning off public signups: generate an invite in Settings → open `/join?code=…` in a private window → create an account → you land signed in; the code shows as used; reusing it says "Invalid or already used"
- Take a practice test and finish it → readiness/domain stats still update (RPC ownership check allows your own id)
- Practice: answer Q1–Q3, tap the Q1 dot, press Next → Q2 shows already revealed with your answer

### Phase 141 — Study-only mode, mobile layout, audit fixes
- Open the installed app → lands on Study Hub; typing `/life-hub` in the address bar bounces back to Study Hub; Settings shows no Workouts/Goals/Google Health rows
- Phone top bar is dark (not purple) — may take a day for Android to pick up the new manifest color; switching theme in Settings recolors it
- Labs page: "Cisco Packet Tracer…" now a full line under the stats, nothing cut off; hamburger no longer floats over text when scrolling
- CCNA/Net+/Sec+ pages: readiness, stats, predicted score stack cleanly; Study Hub cards show "~X% predicted" and "N/6 domains" once you have data
- Take a practice test with an exhibit/CLI-output question → output shows as a monospace panel, answers + Submit fully on screen; Real Exam shows a thin progress bar on phones
- Answer a multi/ordering/matching/CLI question, finish the test → it appears in Wrong Answer Review if missed (was silently not saved)
- Discard a test in Results → that cert's readiness/weak domains change accordingly
- Lab page: hard-refresh loads (was a server error); saving the last step's doc unlocks "Complete Lab" immediately
- Sign out → any study page redirects to /login

### Supplement Chip Picker Upgrade
- Open Supplements → "+ Add" → verify nutrient section shows "+ Add nutrients" dashed button instead of text input rows
- Click button → picker opens with Minerals (blue), Vitamins (purple), Other (green) chips
- Add a few nutrients → number inputs appear with correct unit labels; × removes them
- Save supplement → card shows "Magnesium: 400mg" style labels (not raw keys)
- Edit existing supplement → nutrients pre-populated from structured format; save → correct keys/values stored
- Encyclopedia page → supplement coverage aggregates correctly from new numeric format

### Phase 92 Bug Fixes — Timezone, Stretch Pre-filter, Notification UX
- **Bug (critical):** Nutrition page used `new Date().toISOString().split('T')[0]` for `today` — this is UTC date, causing food logged at 10PM EST to show as next day. Fixed all date vars in `nutrition/page.js` to use `toLocaleDateString('en-CA')`. Fixed `add-food/page.js` to always include a local date in the POST body. Fixed yesterday/dayBefore date arithmetic to use local `setDate()` not millisecond offsets.
- **DB correction:** Moved 5 misplaced food entries from `date='2026-07-10'` → `date='2026-07-09'` (their `created_at` confirmed they were logged July 9 local time but stored under the wrong date).
- **Bug:** Stretching page showed all 38 stretches after tapping "Start Stretches" from Day Hub — confusing. Day Hub now passes `ids=` URL param with the exact recommended stretch IDs. Stretching page reads `ids`, shows only those stretches in order, pre-checks all of them (uncheck to indicate skipped), and hides the type/muscle-group filters.
- **Bug:** Push notification failure showed in green (should be red). Fixed error message color to use `var(--error)` when message starts with "Failed". Improved error message to include the actual JS error for diagnosis. Added VAPID key guard so the failure reason is explicit.
- **Push notification bundling:** Collapsed per-window nudges into single bundled notifications. Morning = 1 notification (brief + supplements/weight/measurements nudges inline, only if those prefs enabled). Midday = 1 notification (check-in + hydration nudge inline if pref enabled). Evening = 1 notification (wrap + study streak/supplements inline if prefs enabled). Workout reminder and wrap_ready remain as separate notifications (fire at different times / infrequent).
- Files changed: `src/app/life-hub/nutrition/page.js`, `src/app/life-hub/nutrition/add-food/page.js`, `src/app/life-hub/workouts/day/[dayIndex]/page.js`, `src/app/life-hub/workouts/stretches/page.js`, `src/app/settings/page.js`, `supabase/functions/daily-push/index.ts`

### Phase 52 & 53 — Active Workout Logger + Trainer Chatbot + Rest Timer
- `?` button on exercise during workout → detail modal opens instantly
- Cycle set type to "Drop Set" → purple info box appears below that row
- "🏁 Finish Workout" → post-workout check-in modal (difficulty + energy + optional note) appears before saving
- Pause mid-workout → redirects to plan page, shows "▶ Resume Workout"; tap Resume → elapsed time + sets restored; finish → saves as one session
- Complete workout → same-day button shows "✓ Done Today" (not a link)
- Pause → wait until next day → "▶ Resume Workout" is gone; partial session still in history
- `?` on exercise → scroll to bottom → ask a question → trainer reply in a few seconds; follow-up confirms multi-turn works
- Complete a working set → 90s rest timer bar auto-appears; test 30s/60s/90s/2m buttons; test ✕ dismiss

### Phase 52b — Exercise Library Additions
- Open `/life-hub/workouts/exercises` → confirm all 18 new exercises appear (Incline Dumbbell Curl, Zottman Curl, Dumbbell Preacher Curl, Dumbbell Reverse Fly, Inverted Row, Crunch, Dumbbell Side Bend, Leg Raise, Mountain Climber, Dead Bug, Hollow Body Hold, Goblet Squat, Dumbbell Step Up, Dumbbell Sumo Squat, Hip Thrust, Single Leg Deadlift, Rear Delt Fly, Dumbbell Push Press)
- Click each → detail modal opens with instructions, muscle tags, 🏋️ placeholder

### Phase 35 — Supplement Stack
- Life Hub → Nutrition → Supplements → "+ Add" → name + dose + timing + nutrient row → "Add to Stack"
- Card appears with dose badge, timing badge, nutrient chip
- "🤖 Info" → loading → full AI card; close and re-open → loads instantly (cached)
- Edit → change dose → save → card updates; × → card disappears
- Settings → Supplement Stack Reset → confirm → all removed

### Phase 34 — Drinks & Hydration
- Quick-add (e.g. +16 oz) → ring fills, entry appears in log
- × on entry → ring decreases
- Custom entry with earlier time → appears sorted by time in log
- Edit goal → save → ring recalculates; refresh → goal persists
- 7-day chart: today = blue; goal met = green
- Settings → Water Log History Reset → confirm → entries deleted

---

## Master Build Plan

**The canonical build order for everything remaining. Read this before starting any session.**
**Status:** 📋 Fully Specced (ready to build) | 💬 Discussed (spec needed before building) | ✅ Built

---

### Build Order — Sequenced by Dependency

Each phase below is a discrete build session. Phases must be built in order when they have dependencies. Independent phases can be reordered but the sequence below is the recommended priority.

---

#### Phase A — Feature 13: Retroactive Log Editing ✅ Built (Phase 70)

**Why now:** Feature 12 (editing mode) is the foundation. Feature 14 depends on this. Build it while the editing mode code is fresh.

**What to build:**
- Date picker button in the nutrition page header (calendar emoji, shows current date). Tapping opens a `<input type="date">` or a simple 7-day back picker (not a full calendar — just "Today / Yesterday / [day] / [day]..." chips up to 7 days back).
- Selecting a past date: fetches that day's entries via `GET /api/nutrition/log?date=YYYY-MM-DD`, replaces `entries` state, auto-enters editing mode (`startEditing()` with the `viewingDate` set), shows "Editing: [Day, Date]" label in the bottom bar instead of "X items added".
- Add button navigates to `/life-hub/nutrition/add-food?slot=[slot]&date=[date]` — the add-food page already passes `date` to the API, this just wires the param in.
- Done / Cancel returns to today's date and reloads today's entries.
- Insight call for past-day edits: pass `is_retroactive: true` and `days_ago: N` to the meal-insight API. Haiku prompt must use past-tense framing ("with those additions, Saturday now shows...") not forward-looking tips.
- Stale brief warning: if `daily_briefs` has a row for that date, show a subtle `⚠️ Data updated after brief was generated — Refresh` note under the brief on the Life Hub overview page. Refresh button calls POST on the brief API for that date only. No auto-regeneration.

**State changes needed in nutrition/page.js:**
- Add `viewingDate` state (default: today's date string)
- `startEditing()` accepts an optional `date` param — if passed, sets `viewingDate`
- All API calls in the food log section use `viewingDate` not hardcoded `today`
- Bottom bar label: if `viewingDate !== today`, show "Editing: [formatted date]" instead of session count
- `handleFinishEditing()`: after Done, reset `viewingDate` to today and reload today's entries

**sessionStorage change:** `nutrition_editing_since` key also stores `{ since: ISO, date: YYYY-MM-DD }` as JSON instead of a bare timestamp — so remount knows both when editing started AND which date was being viewed.

**Watch out for:**
1. The `today` and `yesterday` consts are defined at component top — don't use them inside the editing flow for past dates. Always use `viewingDate`.
2. The "Copy from yesterday" button must be hidden when `viewingDate !== today` — copying-to-yesterday makes no sense for past-day editing.
3. The add-food page's back navigation (`window.location.href = '/life-hub/nutrition'`) will reload the page and restore editing state from sessionStorage — this will correctly restore `viewingDate` if it's stored in the sessionStorage JSON.
4. The meal-insight API doesn't query the DB for the past date — it just uses what the client sends. No change needed on the API side other than respecting the `is_retroactive` flag in the prompt.
5. TDEE calibration card and TDEE suggestion should be hidden when viewing a past date — they're today-only features.

---

#### Phase B — Feature 14: Morning Log Review Pop-Up ✅ Built (Phase 71)

**Why now:** Depends on Feature 13 being built (the "Let me fix something" flow navigates to retroactive editing for yesterday). Build immediately after Phase A.

**What to build:**
- New component `DailyLogReview.js` in `src/components/nutrition/`. Mounts in `LifeHubLayout` (`src/app/life-hub/layout.js`) — same pattern as the check-in widget.
- Fires once per day in the morning window (after 5am, before noon). Check `localStorage` key `log_review_YYYY-MM-DD` — if already set, skip entirely.
- Fetches yesterday's summary: `GET /api/nutrition/log?date=yesterday` + workout_logs for yesterday + supplement_logs for yesterday + water_logs for yesterday. Bundle as a lightweight fetch from the component.
- Three states based on yesterday's data:
  - **Normal** (≥3 food entries and ≥1000 cal logged): show full summary card. Buttons: "✓ Looks good" (sets localStorage flag, dismisses) + "✏️ Let me fix something" (navigates to `/life-hub/nutrition?editDate=yesterday`).
  - **Sparse** (entries exist but < 1000 cal OR < 3 entries): show "Yesterday looked light" state. Buttons: "🍽️ I forgot — let me add it" / "🚫 I was fasting" / "💤 Rest day, that's accurate" / "Skip". First button navigates to retroactive editing; others set localStorage flag.
  - **Empty** (0 entries): show "You didn't log anything yesterday" state. Buttons: "🍽️ Let me backfill" / "👍 Intentional" / "Skip". First button navigates to retroactive editing; others dismiss.
- The component renders as a bottom-sheet (slide up from bottom, semi-transparent overlay, ~40% screen height).
- Dismissing by tapping the overlay or hitting Skip sets the localStorage flag.

**Watch out for:**
1. Mount it in `life-hub/layout.js`, not in individual pages — it should fire on any Life Hub page visit in the morning window.
2. The "Let me fix something" navigation must pass `?editDate=yesterday` as a URL param, and `nutrition/page.js` must read this param on mount to auto-trigger editing mode for that date. Use `useSearchParams()` for this — wrap in Suspense per the project's pattern.
3. Don't fetch yesterday's data on every Life Hub page mount — check the localStorage flag FIRST, and only fetch if the flag isn't set. This avoids unnecessary API calls.
4. The morning window check (`after 5am, before noon`) should use the user's local time, not UTC — use `new Date().getHours()` (already local time in the browser).
5. localStorage key format: `log_review_YYYY-MM-DD` where the date is YESTERDAY's date — the review is about yesterday, keyed to yesterday's date, not today's.

---

#### Phase C — Item 19: Work/Life Schedule Context ✅ Built (Phase 72)

**Why now:** This is the highest ROI unbuilt feature with the shortest build time. One UI addition + one JSONB column + injection into existing AI prompts. Build this before the intelligence layer (Items 17/18) because it makes every existing AI feature smarter immediately.

**Spec (completing from discussed state):**

**DB:** `alter table goals_profiles add column weekly_schedule jsonb;`
Format: `{ "mon": "active_work", "tue": "active_work", "wed": "active_work", "thu": "active_work", "fri": "active_work", "sat": "day_off", "sun": "day_off" }`
Four valid values per day: `active_work` | `desk_work` | `day_off` | `travel`

**UI:** Add to the Goals Setup "Your Context" step (Step 3 of 5 — the biggest_obstacles/motivations step). Below the existing inputs, add a new section: "**My Weekly Schedule**" with a 7-column grid (Mon–Sun). Each day shows a label and a small dropdown/pill picker with the 4 options. Defaults to `desk_work` for Mon–Fri, `day_off` for Sat–Sun. The picker is compact — 4 short pills per day, selected pill fills with orange (#f97316 — nutrition section color since this affects nutrition/health context).

Also add an edit widget on the Goals Overview page (under the lifestyle card) so the user can update it without going through full setup again.

**AI prompt injection — touch all these in the same commit:**
1. `daily-brief/route.js` — add schedule reading + inject into personalContext: "User's work schedule: Mon-Fri active_work (on feet all day), Sat-Sun day_off. Today is [day] — [label]. Factor this when interpreting step counts and HR."
2. `monthly-wrap/route.js` — inject schedule summary: "User has [N] active_work days and [M] day_off days per week."
3. `workouts/generate-plan/route.js` — already uses goals_profiles; inject schedule so the AI knows which days have high baseline activity.
4. `life-hub/daily-brief/route.js` step count commentary — if today is `active_work`, prefix step count context with "occupational steps" note.

**Watch out for:**
1. `weekly_schedule` can be null (existing users who haven't set it yet). All AI prompts must handle null gracefully — skip the schedule block entirely if null, don't inject "User's schedule: null".
2. The Goals Setup step already saves to `goals_profiles` — add `weekly_schedule` to the upsert payload. Don't create a separate save.
3. Days of week: store as `mon/tue/wed/thu/fri/sat/sun` (lowercase 3-letter keys) — consistent with JavaScript's `getDay()` mapping after adjustment.
4. The standalone Goals Overview edit widget should PATCH only the `weekly_schedule` column — don't re-save the full goals_profiles row (risk of overwriting other fields with stale values from state).

---

#### Phase D — Feature 16: AI Post-Workout Coaching Response ✅ Built (Phase 73)

**Why now:** Independent of the intelligence layer — no dependencies on Items 17/18. High value, contained build. The post-workout note is the most underused piece of data in the app right now.

**What to build:**
- New API route: `POST /api/workouts/coaching-response` — Haiku, rate-limited 1/workout via `api_rate_limits` (key: `coaching-response-YYYY-MM-DD`), `getUser()` + `is_disabled` check.
- Payload (all client-sent, assembled on the workout log page after check-in form submit):
  - `user_note` (free text from post-workout check-in)
  - `difficulty` (1–5), `energy_after` (1–5)
  - `duration_seconds`, `exercises_completed[]`, `sets_completed`, `sets_skipped`
  - `hr_zones` (fat_burn_min, cardio_min, hard_min, peak_min, avg_bpm) — already computed
  - `pre_workout_calories` (today's food log total at workout start time)
  - `pre_workout_carbs_g`, `pre_workout_caffeine_mg`
  - `water_oz_today`
  - `sleep_score_last_night` (from health_sleep_sessions)
  - `morning_energy_rating` (from daily_checkins)
  - `back_to_back_days` (boolean — was yesterday also a workout day?)
  - `workouts_this_week` (count)
  - `resting_hr_today`, `resting_hr_baseline` (7-day avg)
  - `data_completeness_pct` (calories_logged / calorie_target × 100, capped at 100)
- Haiku system prompt key rule: if `data_completeness_pct < 60`, preface any nutrition-based hypothesis with "based on what you logged" — never state nutrition causes as fact when data is sparse.
- Response: `{ coaching: "2–4 sentence response" }` — conversational, specific, cites actual numbers from the payload.

**UI change in `/life-hub/workouts/log/page.js`:**
- After the post-workout check-in form submits, instead of immediately showing the completion screen, fire the coaching API call.
- Show a brief loading state ("🤖 Analyzing your workout...") where the coaching response will appear.
- Coaching response appears as the first card on the completion screen — above the stats summary. Style: dark card with left orange border, 🤖 icon, text body.
- Stats summary (sets, duration, etc.) appears below the coaching card as usual.
- If API call fails or times out (3 seconds), skip silently — show the stats-only completion screen with no coaching card.

**Data assembly on the client:**
- The log page already has `entries` state (today's food log) from a previous fetch. Compute `pre_workout_calories` by summing entries where `created_at` is before `workoutStartTime`.
- `sleep_score_last_night`: the log page doesn't currently fetch this. Add a lightweight `GET /api/health/sync` cache read for yesterday's sleep score — or just skip it and mark the field as optional. Better to build without it first and add later.
- `back_to_back_days`: query `workout_logs` for yesterday's date — if a row exists, `true`.

**Watch out for:**
1. The completion screen already exists in `log/page.js` — don't rebuild it, just prepend the coaching card.
2. `data_completeness_pct` at workout time is likely to be very low for morning workout users (they haven't logged much yet). The "based on what you logged" caveat is essential — without it, Haiku will confidently diagnose under-eating when the user just hasn't logged yet.
3. Rate limit key must be date-based (`coaching-response-YYYY-MM-DD`) not call-count-based — one response per workout per day, not one per hour.
4. The free text `note` from the check-in form is user-supplied — wrap it in `<user_input>` tags in the AI prompt per the prompt injection protection rule.
5. Don't block the UI waiting for this response indefinitely. Set a 3-second timeout client-side; if exceeded, resolve with no coaching card.

---

#### Phase E — Feature 15: Workout Logger UX Improvements ✅ Built (Phase 74)

**Why now:** Independent. Two focused UX fixes, no AI, no new tables. Build together in one session.

**Fix 1 — Auto-scroll after set completion:**
In `log/page.js`, when the user taps ✓ on a set, after updating state, find the next incomplete set for that exercise. If none, find the first incomplete set of the next exercise. `scrollIntoView({ behavior: 'smooth', block: 'center' })` on that element. Use a `ref` map keyed by `${exerciseId}-${setIndex}` to track DOM nodes for each set row.

**Fix 2 — Add exercise mid-workout FAB:**
A floating action button (purple circle, `+` icon) fixed at bottom-right of the workout page, above the rest timer bar (z-index between rest bar and any modals). Tapping opens the existing exercise picker modal (already exists on the workout plan page — import/share the component, don't rewrite it). Selected exercise is added to the current session's exercise list with an "Added mid-workout" chip/badge. Sets added to this exercise are logged normally.

**Watch out for:**
1. The FAB must not appear when the rest timer overlay is visible — either hide it during rest timer display or stack z-indices correctly so it's not accidentally behind the timer.
2. Auto-scroll should not fire on the initial render — only after a user tap. Guard with a `userInteracted` ref initialized to `false` and set to `true` on first set-complete.
3. The mid-workout added exercise should be distinguishable in the session (for the overload suggestion on the completion screen) — add an `added_mid_workout: true` flag to the exercise object in state.

---

#### Phase F — Item 17: Persistent Coach Memory ✅ Built (Phase 75)

**Why now:** This is the foundation of the intelligence layer. Items 18 and Feature B both inject coach_memory. Must be built before them.

**Spec (completing from discussed state):**

**DB migration:**
```sql
create table coach_memory (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  category text not null check (category in ('nutrition', 'sleep', 'workout', 'physical', 'lifestyle', 'goal_progress')),
  observation text not null,
  confidence smallint default 3 check (confidence between 1 and 5),
  data_points int default 1,
  first_seen_at timestamptz default now(),
  last_confirmed_at timestamptz default now(),
  is_active boolean default true
);
alter table coach_memory enable row level security;
create policy "user reads own memory" on coach_memory for select using (user_id = auth.uid());
-- Insert/update only by service role (Edge Function) — no user-facing write policy
```

**Supabase Edge Function: `supabase/functions/generate-coach-memory/index.ts`**
Scheduled via pg_cron: Sunday night at bedtime - 1hr (falls back to 9pm EST).
Logic per user:
1. Fetch 90 days of data: food_log_entries (avg macros, protein hit rate, weekend vs weekday patterns), daily_checkins (energy/mood trends, note keywords), workout_logs (frequency, difficulty, energy_after, back-to-back patterns), health_sleep_sessions (sleep score, correlations), body_measurements (weight trend, progress rate), supplement_stack (what they take), stretch_logs (frequency), water_logs (hydration patterns), goals_profiles (targets).
2. One Haiku call with a structured 90-day data dump. Return format: `[{ category, observation, confidence, data_points }]` — 5–10 observations.
3. **The generation prompt MUST include this instruction explicitly:** "For every gap or negative pattern you find, also identify at least one POSITIVE pattern — something the user does that reliably produces a good outcome. State it as a reproducible formula: 'When [condition A] + [condition B], [outcome C] consistently follows.' Without this, only deficits are noticed. The most useful coaching observations are positive formulas the user can intentionally recreate."
4. Upsert logic: for each returned observation, check if a similar observation exists (same category + similar semantic content — use pg_trgm similarity or just match on category + first 50 chars). If match: bump `confidence` + update `last_confirmed_at` + increment `data_points`. If new: insert. Mark as `is_active = false` any observation last confirmed > 60 days ago.

**Injection helper (shared across all AI routes):**
Create `src/lib/coachMemory.js`:
```js
export async function getCoachMemoryContext(supabase, userId) {
  const { data } = await supabase
    .from('coach_memory')
    .select('category, observation, confidence')
    .eq('user_id', userId)
    .eq('is_active', true)
    .order('confidence', { ascending: false })
    .limit(8)
  if (!data?.length) return ''
  return `WHAT I KNOW ABOUT THIS USER (treat as established facts, not assumptions):\n${data.map(m => `- [${m.category}] ${m.observation}`).join('\n')}`
}
```

**Inject into these routes in the same commit:**
1. `daily-brief/route.js` — prepend to personalContext block
2. `workouts/coaching-response/route.js` (Phase D) — prepend to system prompt
3. `checkin/insight/route.js` (Phase G) — prepend to system prompt
4. `workouts/exercise-chat/route.js` — prepend to system prompt
5. `nutrition/meal-insight/route.js` — prepend to system prompt

**Watch out for:**
1. The Edge Function runs as service role — it can read all user data. Be careful the query only fetches data for ONE user at a time when iterating. Don't accidentally cross-contaminate.
2. The Edge Function is NOT a Next.js route — it runs TypeScript in Deno. The Supabase client initialization is different from the app's `createClient()`. Use `createClient(Deno.env.get('SUPABASE_URL'), Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'))`.
3. coach_memory observations are user-generated in the sense that they're about the user — but they're AI-written. They must NOT be wrapped in `<user_input>` tags. They ARE AI-generated, curated facts, not untrusted external input.
4. The injection helper `getCoachMemoryContext()` adds a DB query to every AI route. If coach_memory is empty (new user), it returns an empty string — the AI prompt stays unchanged. Zero overhead for new users.
5. Don't add coach_memory injection to owner-only routes (`generate-templates`, `generate-flashcards`) — those aren't personal coaching routes.

---

#### Phase G — Item 18 + Feature B: Real-Time Check-In Intelligence ✅ Built (Phase 76)

**Why now:** Depends on Phase F (coach_memory). Build together — Feature B (the check-in UI) and Item 18 (what the check-in response does with today's plan) are the same feature from two angles.

**Spec (completing from discussed state):**

**DB migration:**
```sql
alter table daily_checkins add column afternoon_energy smallint check (afternoon_energy between 1 and 5);
alter table daily_checkins add column afternoon_mood smallint check (afternoon_mood between 1 and 5);
alter table daily_checkins add column afternoon_note text;
alter table goals_profiles add column wake_time time;
alter table goals_profiles add column bedtime time;
```
`wake_time` and `bedtime` collected during Goals Setup Step 2 (body metrics step — add two time inputs). Default wake_time to 07:00, bedtime to 22:30 if not set. Also used by the push notification system and Weekly Wrap generation.

**New API route: `POST /api/checkin/insight`**
- Haiku, rate-limited 2/day (one per window), `getUser()` + `is_disabled` check
- Receives: `{ window: 'morning'|'afternoon', energy_rating, mood_rating, note, sore_spots[], todays_exercises[], sleep_score, deep_sleep_min, rem_sleep_min, yesterday_workout, today_calories_so_far, today_caffeine_mg, today_steps, rolling_7day_morning_avg, rolling_7day_afternoon_avg, coach_memory_context }`
- Response: `{ insight: "2 sentence string", proposed_actions: [] }`
- `proposed_actions` format: `[{ type: 'swap_exercise', from_exercise, to_exercise, reason }, { type: 'flag_stretch', stretch_id, session_type }]`
- The Haiku prompt must read today's exercises and check which ones conflict with mentioned sore spots. Standard conflict mappings to include in the system prompt: shoulder sore → avoid Overhead Press, Lateral Raise, Arnold Press; hip sore → avoid Lunges, Bulgarian Split Squats, Deep Squats; knee sore → avoid step-ups, leg press at deep angles; lower back sore → avoid deadlifts at max weight, bent-over rows (modify, don't skip).
- The `note` field is user-supplied — wrap in `<user_input>` tags.
- `coach_memory_context` comes from the client (already fetched or passed from layout) — do NOT re-fetch from DB in this route (respecting the context snapshot pattern).

**Check-in UI: two bottom-sheet pop-ups per day**
Location: `src/app/life-hub/layout.js` — two `useEffect`s.
- Morning window: fires within 60 min of `wake_time` (from goals_profiles). If `wake_time` null, fire at 7am.
- Afternoon window: fires at `wake_time + 7 hours`.
- localStorage keys: `checkin_morning_YYYY-MM-DD` and `checkin_afternoon_YYYY-MM-DD` (today's date).
- The layout loads `goals_profiles.wake_time` and `goals_profiles.bedtime` on mount (already has a Supabase client from existing layout code).
- Check-in sheet state: `sheetVisible` ('none' | 'morning' | 'afternoon'), 30-second delay after page load before showing.

**After save flow (key — this is where Item 18 happens):**
1. User submits morning check-in ratings + note
2. Client assembles the payload (energy, mood, note, sore_spots, today's exercises from workout plan, coach_memory from layout state, sleep data from last health sync)
3. POST to `/api/checkin/insight`
4. Response arrives: show `insight` text in the bottom sheet for 4 seconds, then close
5. Store `proposed_actions` in layout state as `pendingWorkoutSuggestions`
6. Navigate back to current page — `pendingWorkoutSuggestions` is now available in layout context

**Sore spot auto-population (stretching page integration):**
Parse the morning check-in note client-side with a simple keyword map:
```js
const SORE_SPOT_KEYWORDS = {
  shoulder: ['shoulder', 'shoulders', 'rotator'],
  hip: ['hip', 'hips', 'hip flexor'],
  knee: ['knee', 'knees'],
  lower_back: ['back', 'lower back', 'lumbar'],
  hamstring: ['hamstring', 'hamstrings'],
  calf: ['calf', 'calves', 'shin'],
}
```
Store extracted sore spots in layout state. Stretching page reads them from context and pre-checks those chips on mount.

**Watch out for:**
1. The 30-second delay before showing the check-in sheet must use `setTimeout` in a `useEffect` cleanup — clear the timeout in the cleanup function to prevent showing on unmount.
2. The layout fires the 30-second timer on EVERY page navigation within Life Hub (each page mount resets). Use a `hasShownToday` ref in the layout (not state — state resets on navigation, ref persists) to prevent showing more than once per session.
3. The context snapshot pattern: on morning check-in submit, the client fetches coach_memory once (from a lightweight endpoint or from an already-fetched layout state value) and includes it in the payload. Subsequent "Keep Talking" turns (Phase H) re-send the SAME coach_memory snapshot — no new DB queries.
4. `todays_exercises` comes from workout plan state — the layout doesn't have this. Either (a) the layout fetches today's plan on mount alongside other data, or (b) the check-in sheet receives it as a prop from wherever the workout plan is already loaded. Option (a) is simpler.
5. The `proposed_actions` from the insight response need to be available on the Workout Plan page. Store them in layout state (Context API or a simple prop-drill via `layoutData`). The Workout Plan page reads `pendingWorkoutSuggestions` from this state.

---

#### Phase H — Feature D + Feature E: Workout Suggestions + Keep Talking ✅ Built (Phase 77)

**Why now:** Feature D requires `proposed_actions` from Phase G (the check-in insight). Feature E (Keep Talking) uses the context snapshot pattern from Phase G. Build together.

**Spec (completing from discussed state):**

**Feature D — Workout Suggestions Button:**

DB migration:
```sql
create table workout_session_overrides (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  date date not null,
  original_exercise text not null,
  override_exercise text not null,
  reason text,
  applied_at timestamptz default now()
);
alter table workout_session_overrides enable row level security;
create policy "user manages own overrides" on workout_session_overrides for all using (user_id = auth.uid());
```

On the Workout Plan page, today's day card gets a small "Suggestions" button (top-right, subtle grey). If `pendingWorkoutSuggestions` has items relevant to today's exercises, show an orange dot on the button.

Tapping → bottom sheet with individual suggestion cards. Each card:
- Exercise being swapped (original → replacement)
- One sentence reason citing the user's actual check-in words
- "✓ Apply" button → writes to `workout_session_overrides` table, updates plan display for today only (original exercise greyed out, replacement shown with a "Modified today" chip)
- "Skip" → dismisses that suggestion, leaves plan unchanged

The workout log page reads `workout_session_overrides` for today on mount and applies them to the exercise list before displaying. The saved `workout_plans` record is NEVER modified.

**Feature E — "Keep Talking":**

After the check-in insight response is shown in the bottom sheet, add a small "💬 Keep Talking" link at the bottom.

Tapping opens a minimal chat interface (bottom-sheet expands to 70% screen height, or navigates to a dedicated `/life-hub/chat` page).

State: `messages[]`, `contextSnapshot` (the exact payload sent on turn 1 — frozen, never re-fetched), `turnCount` (starts at 1 since the initial insight was turn 1).

API route: `POST /api/checkin/chat` — Haiku, separate rate limit (8 turns/session, 3 sessions/day). Receives: `{ messages[], contextSnapshot, turn_count }`. Response: `{ message, proposed_actions[] }`.

The contextSnapshot is the SAME object sent on the initial insight call — the client just includes it on every follow-up call. The API does NOT re-fetch DB data. The snapshot becomes the AI's knowledge base for the conversation.

Rate limit enforcement: `turn_count >= 8` → replace "Keep Talking" input with "Max conversation length reached. Start a new conversation." Client enforces this client-side first (no API call on turn 9+), API also checks via rate limiter.

Proposed actions from any turn in the conversation are rendered as inline apply-cards below each AI message (see Feature E spec above).

**Watch out for:**
1. The `contextSnapshot` is assembled on the CLIENT from already-loaded state, not fetched from the DB at conversation time. If the user's data changes during the conversation (they log food, complete a workout), the snapshot is stale — this is intentional and acceptable. The conversation is anchored to the moment it started.
2. Never log the `contextSnapshot` to the console in production — it contains health data.
3. The `proposed_actions` from conversation turns (not just the initial insight) also go into `pendingWorkoutSuggestions` — append, don't replace. User might accept suggestions across multiple turns.
4. "Keep Talking" rate limit (3 sessions/day) is separate from the initial check-in insight rate limit (2/day) — use different `p_route` keys in `increment_rate_limit`.
5. If the user applies a stretch via `type: 'add_stretch'`, it should write to `stretch_logs` with today's date and `session_type: 'pre_workout'` (or whatever was suggested). The stretch shows up in Stretching page history. Don't just show it as a recommendation chip — log it for real.

---

#### Phase I — Item 20: Stretch System Overhaul ✅ Built (Phase 78)

**Why now:** Depends on Phase G (sore spot auto-population from check-in is already built). Independent of Items 21/22.

**Spec (completing from discussed state):**

**A. Proactive "Today's Stretches" card on Workout Plan page:**
- Below today's exercise list, add a "🧘 Stretches for Today" card.
- Calls `getRecommendedStretches(bodyParts, soreSpots)` from `stretches.js` — already exists.
- Shows 3–5 stretch names with timing labels (see B below). Tap to expand inline. "Open Stretching Page" link at bottom.
- If sore spots exist (from Phase G check-in parsing), top 2 recommended stretches are flagged with "⚠️ Sore area — modified approach" and include the injury-aware copy (see C below).

**B. Timing guidance — add to `stretches.js` data:**
Each stretch already has `stretch_type: 'dynamic'|'static'|'both'`. Add `ideal_timing` field per stretch:
- Dynamic → `'pre_workout'` — display: "Do this 10–15 min BEFORE your workout. Needs blood moving first."
- Static → `'post_workout_or_bed'` — display: "Do this AFTER your workout when muscles are warm, or 10 min before sleep."
- Both → `'anytime'`

Add `timing_note` to the recommendation cards on the Stretching page (it's shown in context, not just in the library). The stretching page currently shows just the stretch name and how-to — add the timing line below the name.

**C. Injury-aware modification language:**
On the Stretching page, when a sore spot is active for a body part that this stretch targets, replace the standard instructions with a modified version. This doesn't require new stretch data — it's a rendering decision. If `soreSpots.includes(stretch.muscle_group_key)`, show this block above the normal instructions:
> "Your [body part] is sore — still do this stretch, but don't push past a 4/10 sensation. When injured, the goal is blood flow and gentle range of motion, not depth. Pushing into pain triggers the stretch reflex (muscle contracts to protect itself), making the problem worse. Ease in slowly and hold without bouncing."
This is static copy — not AI-generated. Same text every time, parameterized only by the body part name.

**D. Stretch-sleep correlation (coach_memory integration):**
The weekly coach_memory Edge Function (Phase F) already queries `stretch_logs`. Add this check to the generation prompt: "Check if nights where the user logged any stretch session correlate with higher sleep scores vs nights without. If the correlation is notable (≥5 point avg difference on ≥5 data points each), write it as a `sleep` category observation: 'User's sleep score averages X on nights with pre-sleep stretching vs Y without.'"
No new code outside the Edge Function prompt — it uses existing data.

**E. "Why this stretch" inline education:**
On the Stretching page recommendation cards (not the library — the library already has this), add a small "Why?" toggle below each stretch card. Tapping reveals 3 sentences from the stretch's existing `how_to` or a new `why` field added to `stretches.js`. The field is: what muscle/tissue, why it gets tight, what happens if it stays tight.
Add `why` field to all 38 stretches in `stretches.js` in the same commit.

**Watch out for:**
1. Adding `ideal_timing` and `why` to all 38 stretches in `stretches.js` is a large data edit — use batch Edit calls, not one per stretch.
2. The Stretching page currently fetches sore spots from `daily_checkins`. After Phase G, sore spots also come from check-in note parsing (layout state). The page should use BOTH sources: DB-saved sore spots + layout-state parsed sore spots, merged. If the same body part appears in both, de-duplicate.
3. The "Today's Stretches" card on the Workout Plan page needs `bodyParts` from today's plan (already available on that page) — pass to `getRecommendedStretches()` directly.

---

#### Phase J — Item 21: Micronutrient Daily Awareness ✅ Built (Phase 79)

**Why now:** Independent — no dependency on the intelligence layer. Can be built alongside Phase I.

**Spec (completing from discussed state):**

**Where it renders:** New card on the Nutrition page, between the macro ring section and the Food Log section (above the tab bar). Only shown when `activeTab === 'log'` and there are logged entries for today.

**Three callout types (evaluated in priority order — show the highest-priority 2–3):**
1. **Over 150% DV:** `sodium_mg > 3450` (150% of 2300mg DV) → "Sodium is [X]% of your daily target today — drink an extra glass of water, sodium draws water from cells."
2. **Under 20% DV by time of day:** If current hour ≥ 15 (3pm) and a tracked micro is < 20% of its DV → "[Nutrient] is at [X]% by 3pm — hard to catch up before the end of the day. [Food source suggestion]."
3. **Absent 3+ consecutive days:** Check last 3 days' `food_log_entries`. If a micro is 0 in all 3 → "[Nutrient] hasn't appeared in your log in 3+ days. [One-line context about why it matters]."

**Static callout copy per nutrient (write once, hardcoded in the component):**
```js
const MICRO_CALLOUT_COPY = {
  vitamin_d_mcg: {
    absent: "Vitamin D hasn't appeared in 3+ days — few foods contain it naturally; sunlight or a supplement is usually the only reliable source.",
    low: "Vitamin D is at {pct}% by {time} — it's fat-soluble, so having it with a meal that has fat helps absorption.",
  },
  iron_mg: {
    low: "Iron is at {pct}% by {time} — pair it with something acidic (lemon, tomato, vitamin C) to roughly double absorption. Avoid coffee or tea within 30 min of iron-rich foods.",
    over: "Iron is at {pct}% today — high doses on an empty stomach cause GI discomfort; space out sources if you're supplementing.",
  },
  omega3_g: {
    absent: "Omega-3 hasn't appeared in 3+ days — without fatty fish or supplementation, inflammatory responses slow recovery.",
  },
  magnesium_mg: {
    low: "Magnesium is at {pct}% by {time} — it's involved in muscle relaxation and sleep quality; low magnesium often shows as night cramps or restless sleep.",
  },
  sodium_mg: {
    over: "Sodium is at {pct}% of your daily target — your water target has adjusted upward to compensate.",
  },
  calcium_mg: {
    low: "Calcium is at {pct}% by {time} — pair dairy or fortified foods with vitamin D for better absorption.",
  },
  // ... extend for all 15 tracked micros
}
```

**Sodium → water goal integration (the existing "wow" moment):**
This already exists conceptually. The callout should be consistent with whatever water goal adjustment logic already exists. If the sodium callout updates water goal, the callout text should say "your water target has adjusted" only if the adjustment actually happens — don't promise it if the code doesn't do it.

**The 3-day absence check:**
On page load, fetch yesterday and day-before-yesterday's entries (2 extra API calls) OR extend the existing load to pass `days: 3` to the log API and have it return the last 3 days. Comparing this against today's entries gives the 3-day picture. This is a lightweight query — no new AI call.

**Watch out for:**
1. The DVs used for callout thresholds must come from `src/data/nutrients.js` (already has `rdv` per nutrient) and `calcMicroTargets(age, sex)` from `src/lib/tdee.js` — not hardcoded magic numbers. Always use the personalized DV.
2. The card should appear only if there's something actually worth surfacing. If all micros are in the normal range and none are absent, don't show the card at all. No "everything looks good" filler.
3. The sodium callout is the gold standard — it's specific, reactive, and says what it means. Every callout must meet this bar: what the data shows + what it means for the user in one sentence. No generic "this nutrient is important."
4. The 3-day absence check runs on page load — cache it in state, don't recompute on every render.

---

#### Phase K — Item 22: Teaching Philosophy / ℹ️ Touchpoints ✅ Built (Phase 80)

**Why now:** This is additive — it adds ℹ️ chips to existing data displays across multiple pages. Build last in the intelligence sequence because it requires all the underlying features to be stable first.

**Spec (completing from discussed state):**

**Pattern:** A small `ℹ` chip next to any data point that requires domain knowledge. Tapping shows a 150-word inline card that slides open below the chip (no modal — inline expansion, same pattern as the existing sleep education cards on the Sleep Tracker page). The card is static copy — no AI, no DB query.

**First 6 touchpoints to build (prioritized by "user will see this and not know what it means"):**

1. **Sleep score number** (Sleep Tracker page) — already has education cards for stages; add ℹ to the score number itself.
   > "Your sleep score is a composite of four things: total duration (did you get enough?), deep sleep % (did your body repair?), REM % (did your brain process?), and efficiency (time in bed vs time asleep). A score in the 50s usually means you got the duration but not the quality — you can be in bed 8 hours and get a 52 if most of it was light sleep."

2. **Recovery Score number** (Life Hub overview) — the 5-component composite.
   > "Recovery Score is a 0–100 composite of: sleep quality (0–30 pts), protein intake vs target (0–20 pts), hydration (0–20 pts), yesterday's energy check-in (0–15 pts), workout load balance (0–10 pts), and recent stretching (0–5 pts). A 100 doesn't mean you're perfect — it means all the inputs the app can measure are in good ranges."

3. **Body recomposition state** (Measurements page — when measurements go up while weight goes down)
   > "This is body recomposition — your fat-free mass (muscle, bone, glycogen, stored water) is increasing while fat is decreasing. The scale treats both the same weight. Arms and chest growing while your waist stays flat or shrinks is one of the most positive signals the data can show — it means the program is working even when the scale doesn't move."

4. **HRV number** (Heart Rate page)
   > "HRV (Heart Rate Variability) measures the variation in time between heartbeats. Higher variability = your nervous system is relaxed and adaptive. Lower variability = your body is under stress, recovering from illness, or in early overtraining. Unlike resting HR (which takes weeks to move), HRV responds within 24–48 hours — it's one of the fastest signals your body gives you."

5. **Resting HR number** (Heart Rate page)
   > "Resting Heart Rate is how many times your heart beats per minute when completely at rest. Lower is generally better — your heart is pumping more blood per beat, so it doesn't have to work as hard. RHR typically drops 5–15 bpm over months of consistent cardio. It rises temporarily with illness, alcohol, poor sleep, or overtraining — so spikes are often more informative than the baseline."

6. **Static stretching before bed recommendation** (Stretching page, when `session_type === 'standalone'` at night)
   > "Static stretching 10–15 minutes before sleep activates your parasympathetic nervous system — the 'rest and digest' mode. Slow, held stretches lower cortisol and heart rate. The breathing pattern (slow exhales during holds) directly signals your nervous system to downshift. People who stretch before sleep typically fall asleep faster and spend more time in deep sleep."

**Implementation:**
- Create `src/components/InfoChip.js` — a reusable component. Props: `text` (the education copy), `label` (optional — defaults to "ℹ"). Renders as a small chip. On tap, toggles an inline expansion div below it with the education text. No props for color/style variants — all instances are the same style (grey chip, orange on active).
- Add the chip to each of the 6 locations above in the same commit.
- No DB interaction, no AI call. Purely static, purely additive.

**Watch out for:**
1. The InfoChip must work in both light and dark theme (the app uses CSS variables for colors). Test in both.
2. Don't add ℹ chips to things that are self-explanatory (calories, protein grams, step count). Only add them where domain knowledge is required to interpret the number.
3. Keep the education copy under 150 words per chip. Longer defeats the purpose — if you need more, it means the data point needs its own dedicated page (like the Nutrient Encyclopedia).
4. The sleep education cards already on the Sleep Tracker page are the right pattern — review those before implementing to match the visual style exactly.

---

#### Phase L — Weekly Wrap Page 📋

**Why now:** Fully specced, independent of the intelligence layer. Can be built in any order relative to Phases F–K, but build after Phase D (post-workout coaching) since the Weekly Wrap benefits from that data being populated.

**What to build:**
1. DB migration: create `weekly_wraps` table with RLS (see schema in spec above).
2. API routes:
   - `GET /api/life-hub/weekly-wrap` — returns all past `week_start` dates (for history sidebar). No param → list. `?week=YYYY-MM-DD` → returns single wrap or 404.
   - `POST /api/life-hub/weekly-wrap` — generates wrap for a completed past week. Same structure as monthly-wrap generation: gather data from 8+ tables for the week, call Sonnet, cache result, never regenerate. Uses `getUser()` + `is_disabled` check. The Claude prompt must include the "Next Week Setup" section as a **required output** (see spec above — one actionable observation pointing forward based on this week's patterns).
3. Page: `/life-hub/weekly-wrap/page.js` — week picker (← → chips showing "Week of Jul 7"), stat cards, AI narrative, history sidebar. "Week in progress" placeholder for current week.
4. Sidebar: add "Weekly Wrap" under Overview group (alongside "Monthly Wrap" and "Daily Brief"), in `LifeHubSidebar.js`.
5. Monthly Wrap upgrade: once weekly_wraps table has data, update `monthly-wrap/route.js` POST handler to query weekly_wraps for the month's weeks first, use their `report_data` as the primary data source instead of raw table queries.

**Watch out for:**
1. "Week start" is always Monday. Use `getMonday(date)` helper: `const d = new Date(date); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().split('T')[0]`.
2. Current week (today's week) must show "Week in progress" — don't let users generate a wrap mid-week. Block at both the API level (return 400 if `week_start` is the current week) and UI level (hide Generate button).
3. The "Next Week Setup" section is required in every wrap narrative. Add it to the Claude system prompt as: "Your response MUST end with a section titled 'Next Week' containing exactly one actionable observation. Format: 'The one thing most likely to improve next week based on this week's patterns: [specific action tied to observed data].' This section is required — do not omit it."
4. pg_cron for automatic Sunday generation is part of Phase M (push notifications infrastructure). For now, the Generate button is manual — user triggers it for past completed weeks.
5. The CLAUDE.md directory structure and Database Tables sections must be updated in the same commit.

---

---

#### Phase O — Evening Brief + daily_briefs Migration 📋

**Why before Phase M:** Phase M-B wires push sends into brief generators. Evening brief must exist first. The `daily_briefs` table migration must happen before anything reads the `window` column.

**DB migration (breaking — do carefully):**
```sql
-- Step 1: add column with default (safe — no constraint yet)
ALTER TABLE daily_briefs ADD COLUMN window TEXT DEFAULT 'morning';
-- Step 2: backfill all existing rows
UPDATE daily_briefs SET window = 'morning';
-- Step 3: drop old unique constraint
ALTER TABLE daily_briefs DROP CONSTRAINT daily_briefs_user_id_date_key;
-- Step 4: add new unique constraint
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_user_id_date_window_key UNIQUE (user_id, date, window);
-- Step 5: add check constraint
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_window_check CHECK (window IN ('morning', 'afternoon', 'evening'));
```
Do all 5 steps in one migration — if you split them, step 4 could fail if step 2 didn't run.

**What to build:**
1. **`daily-brief/route.js` changes:**
   - GET: add `?window=` param (default `'morning'`), include it in the `.eq('window', window)` query
   - POST: accept `window` in request body (default `'morning'`), include in upsert with new `onConflict: 'user_id,date,window'`
   - All existing morning logic stays identical — just add the `window` field throughout
2. **Evening brief content** (new POST with `window: 'evening'`):
   - Queries: today's full food log totals, today's workout (if done), today's steps + water, today's check-in mood/energy, today's stretch log, today's sleep context if available
   - Tone: retrospective — "here's how today actually went, one thing for tomorrow"
   - System prompt differs from morning: past-tense framing, forward-looking close ("tomorrow, focus on X")
   - Max tokens: 200 (slightly shorter than morning — bedtime, keep it concise)
3. **Afternoon brief:** don't rebuild — the existing `checkin/insight/route.js` already generates a 2-sentence insight on check-in. Just add a step to upsert that text into `daily_briefs` with `window: 'afternoon'` after generating. No new AI call.
4. **`life-hub/page.js`** — Morning brief fetch adds `?window=morning` param
5. **Life Hub page: Evening brief display** — add a second brief card below the morning one for evening window. Only shows after ~6pm (client-side time check). If no evening brief yet, show "Evening summary generates at 9pm" placeholder.

**Watch out for:**
1. **Constraint name matters** — the old constraint `daily_briefs_user_id_date_key` must match exactly. If it was named differently at table creation, the DROP will fail. Check `\d daily_briefs` first or use `IF EXISTS`.
2. **GET route must default to morning** — all existing callers pass no window param. They must keep getting the morning brief without changes.
3. **Rate limiting** — evening brief is a new AI call. Add it to the rate limit key: `'life-hub/daily-brief-evening'`, cap at 1/day.
4. **Evening brief data is today not yesterday** — morning brief looks at yesterday's food/workout. Evening brief looks at TODAY's data. Query `date = today` not `date = yesterday`.
5. **`is_disabled` check** — same pattern as morning brief, must be present.

---

#### Phase L — Weekly Wrap Page 📋

**Why now:** Fully specced, independent. Build before Phase M so M-B can wire the push send into it.

**What to build:**
1. DB: `weekly_wraps` table — `user_id`, `week_start DATE` (always Monday), `report_data JSONB`, `ai_narrative TEXT`, `created_at`; UNIQUE on `(user_id, week_start)`; RLS user-scoped.
2. `GET /api/life-hub/weekly-wrap` — no param → returns list of all `week_start` dates for sidebar. `?week=YYYY-MM-DD` → returns single wrap.
3. `POST /api/life-hub/weekly-wrap` — body: `{ week: 'YYYY-MM-DD' }`. Validates week is a Monday and is in the past (not current week — 400 if so). Gathers 7 days of data from 8 tables. Calls Sonnet. Caches forever (never regenerates same week). Claude prompt **must** include "Next Week" section as final required paragraph.
4. `/life-hub/weekly-wrap/page.js` — week picker (← → chips), stat grid (workouts/avg energy/avg mood/avg calories/avg water/weight delta), AI narrative card with "Next Week" section highlighted, history sidebar of past weeks.
5. `LifeHubSidebar.js` — add "Weekly Wrap" under Overview group alongside "Monthly Wrap".

**Watch out for:**
1. **Week start = Monday always.** Helper: `const d = new Date(date); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d.toISOString().split('T')[0]`
2. **Block current week** — API returns 400, UI hides Generate button, shows "Week in progress — check back [next Monday's date]".
3. **"Next Week" section is required** — add to system prompt: "Your response MUST end with a paragraph starting with 'Next week:' containing exactly one actionable observation tied to this week's data patterns."
4. **pg_cron auto-generation (Sunday night)** — that's Phase M's job. For now, manual Generate button only.

---

#### Phase M — Push Notifications + Three-Brief System 📋

**Build order within M: M-A → M-B → M-C**

##### M-A: Infrastructure

1. **VAPID keys** — generate ONCE locally: `npx web-push generate-vapid-keys`. Store both in password manager. Add `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY` to Vercel env vars AND Supabase Edge Function secrets. Never regenerate — changing keys invalidates all subscriptions.

2. **DB migrations:**
```sql
-- push_subscriptions
CREATE TABLE push_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  endpoint TEXT NOT NULL,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, endpoint)
);
ALTER TABLE push_subscriptions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_own" ON push_subscriptions USING (user_id = auth.uid());

-- push_notification_log
CREATE TABLE push_notification_log (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  type TEXT NOT NULL,
  sent_at TIMESTAMPTZ DEFAULT now(),
  delivered BOOLEAN DEFAULT true
);
ALTER TABLE push_notification_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_own" ON push_notification_log USING (user_id = auth.uid());
```

3. **`public/sw.js`** — check if file exists. If it does, APPEND push handlers (don't replace). If not, create. Add:
```js
self.addEventListener('push', event => {
  const data = event.data?.json() ?? {}
  event.waitUntil(self.registration.showNotification(data.title ?? 'Life Hub', {
    body: data.body ?? '', icon: '/icon-192.png',
    data: { url: data.url ?? '/life-hub' },
  }))
})
self.addEventListener('notificationclick', event => {
  event.notification.close()
  event.waitUntil(clients.openWindow(event.notification.data.url))
})
```

4. **API routes:**
   - `POST /api/push/subscribe` — saves PushSubscription to `push_subscriptions`; upsert on `(user_id, endpoint)`
   - `DELETE /api/push/subscribe` — removes by endpoint

5. **Settings UI** — "🔔 Notifications" section with toggle. On enable: `Notification.requestPermission()` → on 'granted': `registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(NEXT_PUBLIC_VAPID_PUBLIC_KEY) })` → POST to `/api/push/subscribe`. On disable: DELETE. Show current permission state.

6. **`src/lib/webPush.js`** — shared sender utility for Next.js routes:
```js
import webpush from 'web-push'
webpush.setVapidDetails('mailto:...', VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY)
export async function sendPush(subscription, payload) { ... }
```
For Edge Functions (Deno), use `https://esm.sh/web-push`.

**Watch out for M-A:**
- `applicationServerKey` must be `Uint8Array` (base64url decoded) not a plain string. Client needs `urlBase64ToUint8Array()` helper.
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` is the ONLY key that goes in `NEXT_PUBLIC_` env — the private key must NEVER be public.
- Handle `410 Gone` from push service — subscription expired, delete the row.
- iOS Safari: only works if installed as PWA (Add to Home Screen). Regular Safari visits can't receive push. Document this clearly in the Settings UI.
- Multiple devices: one user → multiple subscription rows (one per browser/device). Loop all when sending.

##### M-B: Wire Push into Brief/Wrap Generators

After each generator caches its result, add a push send step:
- Morning brief pg_cron Edge Function → "☀️ Your morning brief is ready"
- Evening brief pg_cron Edge Function → "🌙 Your evening summary is ready"
- Afternoon check-in insight route → "🌤️ Your afternoon insight is ready" (only send if user is NOT currently in the app — check `last_seen_at` or skip entirely since they triggered it themselves)
- Weekly Wrap pg_cron → "📊 Your weekly wrap is ready"
- Monthly Wrap pg_cron → "📅 Your monthly wrap is ready"

For the morning/evening Edge Functions: query `push_subscriptions` for the user, send via web-push, log to `push_notification_log`.

##### M-C: Nudge Edge Function

New Edge Function: `background-nudge-check/index.ts`

Three pg_cron entries (UTC times for EST targets):
- `0 19 * * *` (2pm EST) — food nudge: if `food_log_entries` count for today = 0, send "🍽️ Haven't logged food yet today"
- `0 1 * * *` (8pm EST) — check-in nudge: if no `daily_checkins` row for today, send "How's your energy today? Tap to check in"
- `0 2 * * *` (9pm EST) — water nudge: if today's water_logs sum < 50% of `water_goal_oz`, send "💧 You're at X oz — try to hit your goal before bed"

Before each send: query `push_notification_log WHERE user_id = X AND type LIKE 'nudge_%' AND sent_at > today midnight` — if count >= 2, skip. Max 2 nudges/day.

**Watch out for M-C:**
- pg_cron runs UTC — be precise with cron expressions. EST = UTC-5 (winter) or UTC-4 (summer/DST). Using fixed UTC times means nudges shift by 1 hour during DST transitions. Acceptable for now.
- The 2/day cap means water nudge (last to run) gets suppressed if food + check-in both fired. That's correct behavior.
- Query `water_goal_oz` from `goals_profiles` — if null, default to 64 oz.

---

### Dependency Map (quick reference)

```
Phase A (Feature 13 — retroactive editing)
  └── Phase B (Feature 14 — morning review popup)

Phase C (Item 19 — work/life schedule)  ← independent, build early

Phase D (Feature 16 — post-workout coaching)  ← independent

Phase E (Feature 15 — workout logger UX)  ← independent

Phase F (Item 17 — coach_memory table + Edge Function)
  └── Phase G (Item 18 + Feature B — real-time check-in intelligence)
        └── Phase H (Feature D + E — suggestions + keep talking)
              └── Phase I (Item 20 — stretch system overhaul)

Phase J (Item 21 — micro daily awareness)  ← independent (can run parallel to F-I)
Phase K (Item 22 — ℹ️ touchpoints)  ← independent (build last, needs stable features)
Phase L (Weekly Wrap)  ← mostly independent, pg_cron part waits for Phase M
Phase M (Push Notifications + Three-Brief System)  ← build last
```

**Recommended session order:**
1. Phase A → B (nutrition editing chain — context is warm)
2. Phase C (work/life schedule — quick win, high AI value)
3. Phase D (post-workout coaching — independent, high value)
4. Phase E (workout logger UX — quick polish)
5. Phase F (coach_memory — foundation of intelligence layer)
6. Phase G (check-in intelligence — requires F)
7. Phase H (suggestions + keep talking — requires G)
8. Phase J + K (micro awareness + info chips — can parallelize)
9. Phase I (stretch overhaul — requires G for sore spots)
10. Phase L (Weekly Wrap)
11. Phase M (push notifications — last, most complex)

---

## Future Features — Planned Design

**Status tags:** 💬 Discussed | 📋 Fully Specced | ⏳ Pending Build

Build order is listed within each section. The overall priority is: Goals Setup expansion → Nutrition intelligence → Stretching & Mobility → remaining Workout improvements.

---

### ⚠️ Partial — Study Guides (Network+ chapters 1.1–5.5 built: all five domains, every chapter; 1.1 user-approved 2026-12-03; Phases 161–196)
- Goal: a user can study straight from the site instead of buying a book — guide chapters with quizzes and story-based Packet Tracer labs tied to each chapter.
- **Copyright constraint (decided):** content is ORIGINAL, organized by the public official exam objectives. Never copy or closely paraphrase the user's books (Odom/Lammle/Meyers/Messer etc.) — no text, chapter structure, figures, or practice questions from them.
- **Built:** paged reader + resume, tap-to-define glossary, worked examples/analogies/drills/stepper, pre-test, page checks, 20-question chapter quiz with recorded results and earned completion, coverage map, cheat sheet + printable summary, key-term flashcards, Explain-differently, Report-a-problem (+ owner view), 4 story labs for 1.1. Chapter 1.1 is the template for every chapter (see the chapter checklist in CLAUDE.md).
- **Still missing:**
  - Network+: every chapter is written (all five domains in `src/data/guides/network-plus/index.js`, Phase 196). Each domain key is the examVersions domain name, because the chapter quiz saves topic_performance under it. Each chapter comes with practice + 3–4 story labs. Each chapter's `objectives` map must cover every top-level bullet of its official objective in `src/data/guides/network-plus/objectives.js` (Phase 166).
  - **Real Packet Tracer run-through of the guide labs** (1.1–5.5) by the user. Chapter 5.5 items most likely to differ in PT: whether PC-PT accepts `nslookup name server`, `ipconfig /flushdns`, and `netstat` (and what netstat lists), the wording of a failed ping by name and an nslookup timeout, `show ip arp <address>` and `show mac address-table address|interface` on the 3560/2960, whether the 3560 shows the APs, WLC, and phone in `show cdp neighbors`, `lldp run` / `show lldp neighbors` support, `show ip route <address>` and `show startup-config | include`, `show interfaces status err-disabled`, monitor session to a Sniffer on a port that was shut (Lab 76 brings it up first), and whether ECMP tracert always picks the same edge router. Chapter 5.4 items most likely to differ in PT: tracert hops with ECMP (both edge routers on one line), the BW line on a 2911 port that negotiated 100 Mbps, `load-interval 30` on a 3560 routed port, the Physical workspace in PT 8 (moving APs and the laptop, coverage circles, AP range of 100 m or more, whether the laptop roams on its own or only when LAP1 loses power), PC Wireless Connect showing TrainAP's PSK security next to an 802.1X profile, `show mls qos` / `mls qos map cos-dscp` / `mls qos trust` / `priority-queue out` and the comma form of `interface range` on the 3560, and `class-map` / `match dscp ef` / `priority percent` / `fair-queue` / `service-policy output` on the 2911 (the lab keeps refused lines in the change plan). Chapter 5.3 items most likely to differ in PT: which of CoreSW and IDF2SW is root by default (MAC order), `spanning-tree guard root` on a port-channel and the ROOTGUARD message, a Hub-PT loop on two ports of one switch (Back vs Altn, which port BPDU guard err-disables), whether `switchport access vlan 30` auto-creates the VLAN and `no vlan 30` shows "(Inactive)", whether PT models proxy ARP (and `no ip proxy-arp`), whether a duplicate IP shows two ARP replies in Simulation, whether Server-PT DHCP honours a lowered Maximum Number of Users for existing leases, whether CoreSW shows L routes, the tracert hop addresses in the /25 loop, and whether an inbound ACL on an SVI filters replies addressed to the switch itself. Chapter 5.2 items most likely to differ in PT: whether a straight-through cable between two 2960s stays down (auto-MDIX emulation), whether `spanning-tree bpduguard disable` is accepted on IDF2SW Fa0/23–24 (`no spanning-tree bpduguard enable` fallback), the a-half / full display and %CDP-4-DUPLEX_MISMATCH, whether error counters ever move in PT, `show interfaces status err-disabled`, LACP with trunk members and how PT shows a speed-mismatched member ((s), (D), or (I)), `clear counters <interface>`, and `show power inline` / `power inline never` on the 3560-24PS and its effect on a 3702i LAP. Chapter 5.1 items most likely to differ in PT: whether changing Fa0/10's access VLAN on a sticky port-security port keeps the port up (and which VLAN the MAC table shows), whether Printer-PT shows 169.254.x.x or 0.0.0.0 with no DHCP answer, whether the printer gets the same 10.61.70.x address back, whether %SYS-5-CONFIG_I reaches MonitorServer's syslog from IDF2SW and EdgeR, `no permit …` / `10 permit …` in a named ACL, how PT's browser shows a dropped HTTPS connection, whether `show crypto isakmp sa` keeps QM_IDLE after the peer's line dies and whether the tunnel recovers without `clear crypto sa`, the "(disabled)" wording in show interfaces for a dead link, and `ip sla 2` / `show ip sla statistics 2` on the 2911. Chapter 4.3 items most likely to differ in PT: whether the 2960 image accepts or rejects `no ip http server`, whether `maximum 1` is refused on a port that still has a voice VLAN, whether `show interfaces status` prints err-disabled or down for a port-security shutdown, whether a PC-PT's MAC can be edited (Lab 59's copied-MAC step), the comma form of `interface range`, when a printer's sticky MAC is learned, `established` and named `show access-lists` on the 2911, whether denied pings time out or return Destination host unreachable, how AuthServer edits an existing AAA client's secret and whether a repeated `radius-server host` line replaces the key, the replace-keys prompt for `crypto key generate rsa general-keys modulus 2048` on the 3560, and Server-PT DNS answering for c2.malware.example. Chapter 4.2 items most likely to differ in PT: the 3560's default port mode (dynamic auto) and the trunk's Encapsulation/allowed-VLAN wording, `show mac address-table count` and `show mac address-table interface` support, whether the WRT300N LAN port needs a crossover to the 2960 and whether its offer reliably wins the DHCP race, DHCP snooping commands and the binding table on the 2960, and whether AccessPoint-PT's bridged clients appear as two MACs on Fa0/13. Chapter 4.1 items most likely to differ in PT: whether the 3560 accepts `aaa new-model` / `radius-server host` (Lab 53 offers EdgeR2 as the fallback), the RADIUS port shown in Simulation (IOS/PT default 1645 vs 1812) and whether AuthServer's Radius port must match, whether PT tries the local account after a RADIUS/TACACS+ reject (real IOS doesn't), the console username prompt after aaa new-model, what PDU details show for HTTP vs HTTPS, `show running-config | include key`, `established` and `ip access-group … out` on a 3560 SVI, and ACL match counters on the 3560. Chapter 3.5 items most likely to differ in PT: the securityk9 licence + reload on the 2911s and whether HSRP fails back cleanly afterwards, `crypto isakmp`/`crypto map` acceptance and `show crypto isakmp sa` output when the crypto map shares G0/1 with HSRP, whether the tunnel recovers after `no shutdown` without `clear crypto sa`, the IPSec Simulation filter name, `crypto key generate rsa` prompting for the modulus on the 3560, `ssh -l` from the PC Command Prompt, whether a frozen SSH session returns after the SVI is shut, `no ip http server` on the 3560 image, the Laptop-PT Terminal defaults and which mode the console opens in, and `reload in` support (Lab 52 keeps it on paper). Chapter 3.4 items most likely to differ in PT: whether a Server-PT picks the PRINTERS pool for a relayed request (giaddr vs pool gateway), what Printer-PT shows when DHCP fails, `lease` under ip dhcp pool (probably rejected), the WLC staff interface DHCP server field, the DNS record types offered (A and CNAME are used), `ip host`/`show hosts` on the 2960, NTP commands on the 3560/2960, whether NTP authentication with a wrong key really unsynchronises an already-synced device, and the time-zone offset in show clock. Chapter 3.3 items most likely to differ in PT: whether a new 2960 shows the setup dialog, whether restored `switchport access vlan 70` / `voice vlan 50` lines auto-create VLAN0070 / VLAN0050 during `copy tftp: running-config`, whether restored console/enable passwords work afterwards, `show running-config interface` support, `copy flash:vlan.dat tftp:` support, HSRP state change when the active router shuts its own interfaces (resign vs hold-time wait) and how many pings are lost, whether CloudApp keeps an old ARP entry for 198.51.100.1 after EdgeR is readdressed, and the TFTP file list (names only). Chapter 3.2 items most likely to differ in PT: whether `snmp-server community … RO 10` accepts the ACL number, the MIB Browser tree (router_std_MIBs top node, whether the interfaces/ifTable group exists), whether `snmp-server host`/`enable traps` and SNMPv3 commands are accepted (Lab 41 treats them as a plan), `ip flow ingress` / `ip flow-export` / `show ip cache flow` on the 2911 and the NETFLOW collector's listening port, `monitor session` on the 3560 and the Sniffer device, IP SLA icmp-echo + `show ip sla statistics` field names, `show mac address-table interface` on the 2960, and whether %SYS-5-CONFIG_I reaches the syslog server. Chapter 3.1 items most likely to differ in PT: which CDP neighbors a 3560 shows (the lightweight APs and WLC may not appear), whether `show inventory` works, the exact `show version` model strings, `copy running-config tftp:` prompts, whether the 2960 shows the initial configuration dialog after `write erase` + reload, and how `show running-config | include` prints the logging line. Chapter 2.4 items most likely to differ in PT: whether the Physical workspace lets you add a closet and move a device (Display Name fallback in the lab) and whether moving IDF2SW makes PT treat the copper backbone as too long, `show power inline` output (typical figures given as a fallback), whether PoE devices go dark during a CoreSW reload (they won't if they have power adapters), and whether the 2960's syslog messages reach the server. Chapter 2.3 items most likely to differ in PT: whether the AccessPoint-PT hover pop-up lists the radio's MAC (a PC Wireless Site Information fallback is in the hints), whether VetLaptop roams on its own once WaitingAP exists, the WLC-2504's first-login flow (https vs http, admin-account page, possible setup wizard), whether the 3702i APs take PoE from the 3560-24PS, which source address the WLC uses for RADIUS (a second AAA client for 10.61.10.2 is the fallback), CAPWAP filter names and port numbers in Simulation PDU details, whether Smartphone-PT has a Command Prompt, and whether a laptop re-authenticates after its RADIUS user is removed. Chapter 2.2 items most likely to differ in PT: whether `show system mtu` is accepted on the 3560, the 7960 phone's PoE power-up and DHCP address without a call manager, the LACP flags in `show etherchannel summary`, whether the CDP native-mismatch log names the member ports or Po1, how fast rapid-pvst fails over, and the BPDU guard err-disable message and `show interfaces status` wording. Chapter 2.1 items most likely to differ in PT: the OSPF neighbor display (FULL/DR vs FULL/BDR) and log wording, `show ip ospf interface brief`, how quickly routes update after a shutdown, ICMP entries in `show ip nat translations`, HSRP on subinterfaces and `show standby brief` columns, and failover time. Chapter 1.8 items most likely to differ in PT: whether `tunnel mode ipv6ip` is accepted and whether a GRE tunnel carries IPv6 (Lab 24 has a read-through fallback), the PC-PT IPv6 Automatic fields (EUI-64 interface ID, link-local gateway), the Simulation filter name for NDP, the tunnel MTU lines, and the `copy tftp running-config` prompts. Chapter 1.7 items most likely to differ in PT: the PC-PT DHCP-failure message and whether it answers ping 127.0.0.1, Server-PT DHCP pool Save behaviour, whether `no ip proxy-arp` is accepted (and makes the wrong-mask fault visible) on the 2911, and the exact "is variably subnetted" heading text. Chapter 1.6 items most likely to differ in PT: CDP passing through Cable-Modem-PT/Cloud-PT, traceroute's last hop (interface vs loopback address), whether ECMP alternates visibly, and Server-PT `ping -t`. Chapter 1.5 items most likely to differ in PT: the Switch-PT empty-slot layout and fiber module name, the Cloud-PT cable mapping page, AccessPoint-PT's radio standard, and the 2911's speed line in `show interfaces`. Chapter 1.4 items most likely to differ in PT: the MIB Browser tree path and version setting, `show ntp status/associations` output, `logging` vs `logging host`, whether console log lines carry timestamps, and Simulation filter names (HTTPS, SSH, Syslog). Highest-risk items: Lab 10's IPsec (securityk9 licence + reload, `crypto isakmp` / `crypto map` output on PT 8.x) and its named NAT ACL exemption (a numbered-101 fallback is in the hints). Every lab has been reviewed blind, but none has been executed in PT. Report any screen that doesn't match its "you should see" text (open items are listed at the end of Phase 168).
  - CCNA v2.0 and Security+ SY0-801 guides (tabs show "soon").
  - **Exam-readiness plan (discussed 2026-12-06; user agreed to plan these after the book is finished).** Context: the user asked how confident we are that a user who studies only with us would pass. Answer: not yet. The written Network+ chapters covered about 66% of the N10-009 weighting at the time (domain 5.0 troubleshooting, 24%, wasn't written; all five domains are written as of Phase 196), nobody has sat the exam after studying here, every review is AI-only, and the labs have never run in Packet Tracer. Planned, in order:
    - **Simulation drills (user said yes):** exam-style performance-based practice, e.g. troubleshooting scenarios (symptom → tool → fix), drag-and-drop config matching, cabling/port/connector placement, subnetting and port-number drills, "spot the misconfiguration" from an exhibit. Likely new question types or an interactive drill page; spec before building.
    - Grow the Network+ question pool from ~164 templates to roughly 600–1,000 exam-style items across every objective (more scenario and exhibit questions), so full 90-question timed mocks can repeat without memorisation.
    - An "exam ready" gate: e.g. ≥85% on two unseen full-length mock exams plus every chapter quiz passed, instead of relying on the Predicted Score alone.
    - Validation: the Packet Tracer run-through of every lab (see the item above; option: the user installs PT on their own computer and Claude drives it through computer use, since a headless cloud container can't easily run PT or its Cisco account login), one human expert read-through if possible, and opt-in reporting of real exam results to calibrate the Predicted Score.
    - **Agreed order (user, 2026-12-06):** (1) finish every Network+ chapter (done, Phase 196), (2) make the chapter video lessons, (3) then Claude runs every lab in Packet Tracer on the user's computer (computer use) to test and fix them, (4) then build Packet Tracer lab walkthrough videos from the screenshots of that verified run. Don't start the PT run-through or lab videos before the chapters and chapter videos are done.
  - **Narrated video lessons: ⚠️ pilot built and approved (Phases 183–186, chapter 2.2 only). The user's decision (Phase 187): "its looking good, lets finish our book, then we can concern ourselves with the rest of the videos" — no new lessons until every Network+ chapter is written.** Still missing:
    - **Video lesson spec agreed with the user (2026-12-07), before building 1.1:**
      - **One longer video per chapter.** Don't split into parts, even for 1.1 (16 pages, about 25 min).
      - **Seekable like YouTube:** one timeline across the whole lesson (all beats laid end to end), click or drag anywhere to jump, ±10 s buttons, ←/→ keys, chapter markers on the bar for each scene, and the time shown as elapsed / total.
      - **Tone:** detailed and genuinely interesting for a 30–40-year-old, not corporate training. Documentary/podcast-explainer voice: real stories and history (why the thing exists, what broke), concrete numbers, "here's what actually happens on the wire", curiosity hooks before answers. Light humour only. Never "In this module you will learn…".
      - **Every lesson follows the same structure:**
        - cold open (a Brightwater moment);
        - roadmap card listing the topics with the chapter pages they match;
        - scenes that carry a 📖 page badge you can tap;
        - pointers to the chapter's interactive diagrams;
        - 🧪 lab cards naming and linking the Packet Tracer lab that practises the idea;
        - "On the exam" trap cards;
        - 3–4 pause questions written new for the video;
        - a recap;
        - an outro: next steps (quiz, labs, next chapter).
      - **One visual vocabulary everywhere:** new router / server / cloud / AP / firewall icons (each device type always looks the same), fixed envelope styles for frame / packet / segment, theme-safe colours. New visual kinds: an OSI stack with header wrap/unwrap, a terminal that types commands and output, a split-screen compare, and a chapter-page preview card.
      - **Sound effects:** subtle packet "whoosh" and error buzz, with a mute toggle that is remembered. No background music.
      - **2.2 pilot:** retrofit it to the new template after the player upgrade.
      - **Build order:** (1) player upgrade, (2) 1.1 for user approval, (3) the rest in chapter order.
      - **Still open after round 6 (do while writing the full 1.1 video):** auto-frame per beat (camera fitted to the content so long videos don't show empty bottoms: X-ray b1–b3, hop b0); desktop wrap labels next to their chips (learner); match cut xray → hop; light sweeps / soft shadows on hero objects.
      - **Direction change (user, 2026-12-08) — applies to every video from here:**
        - Keep the narrator's speed (~170 wpm). The problem is the TEACHING moving too fast: one pass and one example per idea, then on to the next.
        - Go deeper: say what is actually inside things (e.g. what each header holds, field by field), give SEVERAL examples of the same idea and explain it more than one way, the way the CCNA books do. Several videos per chapter is fine.
        - Fewer pause tasks: don't stop the video every minute to ask a question.
        - More entertaining, more varied animation (not new colours or designs): today most scenes are the same motion — a chip sliding along a line between icons.
        - Next for 1.1 (Phase 212): re-run the blind comprehension test on the two new parts; fix the older layout flags the lint still reports (phone: the switch scene's To/From chips cover "PC A"; layer 3's destination chip covers the Switch label; the ticket card's two text lines sit close).
        - Chapter plan (Phase 211): docs/network-plus-video-plan.md has a per-chapter table (words, ideas, minutes, one or two videos) and, for every two-part chapter, the split point, both parts' scene lists with a Brightwater example + a second angle per idea, the slow walkthroughs, one predict per ~5 min, and a cold open + payoff per part. DECIDED (user, 2026-12-08): FULL DEPTH EVERYWHERE. Every idea gets the five-step pattern; chapters split into as many parts as that needs ("even if we had to make 150 videos that's okay"). The videos must teach on their own (video + Packet Tracer alone should be enough) while pairing with the reading. Pace it out so learners have time to practise and absorb. That means 1.2 also gets re-split into two parts at full depth. The user also asked how to keep a learner from feeling lost when a chapter jumps from a small topic to a big one: recommendations given in chat 2026-12-08 (chapter map at the start of each series, a learning path per chapter interleaving video parts, pages, checks and labs, end-of-part self-checks instead of mid-video pauses, naming hard parts out loud, warm-up bridges between chapters, worked-example videos for math, per-part progress). The user approved them (2026-12-08: "We can do that, and let's make it feel like an actual teacher"); Phase 213 piloted them on 1.1 Part 1. NEXT: the user watches Part 1 and judges the teacher feel; once approved, convert 1.1 Part 2's narration to the teacher voice (its map + ready check are already in), add marks to more beats, rebuild 1.2 as two full-depth parts with a learning path, then 1.3 onward per docs/network-plus-video-plan.md, plus warm-up bridges between chapters and a worked-example video for 1.7.
        - User feedback on the Phase 213 pilot (2026-12-08): likes how the videos look; wants FEWER interactive questions and asked how to keep future videos this good with more animation and detail. Picked (2026-12-08): pauses off by default + the stillness check first (Phase 214); the flagged still stretches were fixed in Phase 215 (items 1 and 3 below are done). Still proposed: (1) cut in-video pauses to 0–1 per part, or make them an off-by-default setting, and keep the end-of-part check optional; (2) a written video standard + measurable targets taken from 1.1 Part 1 (today: ~16 cues per minute in 1.1, ~19 in 1.2; no beat over ~10 s without a visual change; teacher marks on every key term); (3) a "stillness scan" lint next to blankscan that flags any stretch of ~6 s or more with nothing moving, plus a per-video stats report (cues/min, marks, longest still stretch, pauses); (4) a per-beat storyboard reviewed before any animation code; (5) more reusable teaching moves in teach.js (side-by-side compare, zoom into a device, count/tally, timeline, before/after) so every chapter gets richer animation; (6) a motion-designer review of the storyboard and a final pass on the finished video. Quiet beats were fixed in Phase 215; 4 stretches of 6.1–6.6 s remain (1.1 map, arp; 1.1b title2; 1.2 ids-ips), within tolerance.
        - First step DONE (Phase 210): blind comprehension test of 1.1 and 1.2. Quiz scores looked high (18–21 of 21) but 3–7 answers per tester came from guessing or outside knowledge. What the testers lacked:
          - Never taught but needed (1.1): collision vs broadcast domains, multicast MACs, sockets, ICMP (ping) and that ping can be blocked, CRC, MAC aging, cable distance/EMI, what a byte is, "PDU", segment vs datagram. (1.2): layer 3 switch, false positive/negative, DSCP EF, fail open/closed, SQL injection by name, VPN types (IPsec vs SSL/TLS, split vs full tunnel, clientless), lightweight APs, shaping vs policing.
          - Said once with no worked example: what is INSIDE each header (help-desk tester: "I couldn't tell you anything else that's in those headers"), the routing table lookup, temporary ports (two browser tabs), SYN/SYN-ACK/ACK meanings, layers 5 and 6, stateful vs stateless (a reply dropped by a stateless filter), NGFW/WAF/host-based in one sentence, file vs block level (who uses a SAN), port mirroring vs taps.
          - Missing links: the router's own MAC becomes the new SOURCE at each hop; a PC ARPs for its gateway when the server is remote; "port" means a switch socket AND a layer 4 number; the load balancer IS the reverse proxy; the opening letter/box/crate/container analogy is never mapped back; CDN TTL used before TTL is explained; rule-table decisions only visible on screen, never read aloud.
          - Pause tasks that worked = predicting an outcome (switch flood-then-learn, TTL 64 → 61, TTL 118 → hops, IP works but name fails, which VPN for a second clinic). Interruptions = tasks before the idea is taught (copper pause, ordering after hearing the names once, X-ray byte tap), tasks the previous line just answered, a practice question right after an exam card that gave the answer, and a recall match straight after a dense passage.
      - **Full 25–30 min 1.1 video plan (from round 6):** keep the Ticket 1042 story coming back; a "Your turn" try-it or a pause question every 4–5 minutes; a mini-recap after each section; 2–3 "pause and answer" questions before the final recap; new settings/tickets so the stack-and-chips look doesn't get samey.
      - **Template v2 (Phase 201, after the user's "too much pops up at once" feedback and two reviewer passes):** every scene gets one purpose-built animation in LessonAnims.js (not notes or cards); at most one main thing moving at a time; nothing appears before it's spoken (word cues); one-phrase subtitles; exam/page/lab cards only as silent end-of-scene pins; Dana's questions as a speech bubble set up by the narrator; sound effects only for physical events; the same motion vocabulary in every chapter (header slides in from the left and clicks on, trailer from the right, failure = red + shake + buzz). **Keep running the reviewer pair (motion designer + first-time 30s/40s learner) on frame captures after every round of changes (user, 2026-12-07); ask the user before adding more reviewers.**
    - **Review panel rounds 1–2:** built in Phases 218–221 (Phase 221 did every "said but not shown" core-concept picture and the lab hand-off items). **POLISH BACKLOG, ⏳ timing to be decided by the user** (user, 2026-12-10: small things a learner would notice aren't worthless; decide up front whether to fix them now or after everything else is built). None are wrong facts. Estimated cost: about one session for the "noticeable" list, recordings not needed (no narration changes).
      - **Noticeable (recommended whenever we do polish):**
        - 1.1 Part 1: eth-fields b0 should open OUT OF layer 2's frame bar (To / From / Data / Check splitting into the table rows) instead of empty slots; open b2 "That picture is all I want you to hold on to" plays over the stopwatch (bring the nested container back); arp b1 tint the shared prefix on "same"; history b0 is near-empty for ~7 s; phone domains b4 card could shrink so the count gets more of the frame.
        - 1.1 Part 2: ip-fields b3 "was 64" under the changed TTL cell on phone (tcp-fields has it); decap b3's ACK chip is faint and parked away from Transport, and the decap ✓ trail is low-contrast on phone; phone "Device" → "Device: house"; xray values land a little behind their words; hop b2 could label "MAC from: Router"; a stray small square in wrap b5 (phone); the final b2 mini stack is small on phone; homework2's lower half is empty.
        - 1.2: nothing marks "false negative" in ids-ips b5; a voice packet shows before "voice" in QoS; TTL b2 hop pills could show router addresses; open b3 and roadmap b1 sit nearly still for ~10 s (below the 6 s scan threshold only because of small motion); the homework reading sub-line is truncated; the plan scene is top-heavy (empty lower half).
        - All three: a few phone labels are a faint grey (raise to full text colour).
        - All videos (found in 2.1 round 2): class-plan "done" rows draw at 55% opacity and phone reviewers find them hard to read. teach.js now has an opt-in `doneO` (2.1 uses 0.8); consider making 0.8 the default after a frame check of the shipped plan scenes.
        - All videos (2.1 round 2): homework mode leaves the desktop's lower half empty while the lab panel waits for its cue (2.1 Part 1 ≈ 41 s). Proposed teach.js option: `centerUntil: '<cue>'` centres the rows until the panel appears, then slides them up.
        - 1.8 Part 2 prefixes-3: the one phone subtitle phrase still over two lines ("sixty-five thousand, five hundred thirty-six slash sixty-fours, for one clinic."); only a number split or a narration change fixes it.
        - Labels cut off at a beat's end, found by scripts/lesson-build/cuts.mjs (Phase 231; quick fixes, no recording): 1.1 Part 1 homework b2 (file note), 1.1 Part 2 plan2 b2 (two phone lab lines), 1.5 wifi-std b5 (desktop "54 Mbps max"), 1.7 Part 1 big-block b0 (phone), 1.7 Part 2 why-split b1 and b2 (phone) and boundaries b5 (desktop), 1.8 Part 1 final b4. run.sh fails for those chapters until they are fixed.
      - **Low value (recommend skipping):** layer2 b2 zoom into one byte; a 6 + 6 + 2 = 14 bracket in eth-fields; case b2 flashback to the opening "?" guesses; seven b4's Wi-Fi panel appears a second before "Wi-Fi"; VPN tunnel ends drawn as different device shapes; storage b0 invoice hand-over.
      - **For new videos (1.3 onward):** build in from the start what the backlog keeps finding: no empty half-screens on plan/homework, full-contrast labels on phone, nothing visual before its spoken word, every "said" thing drawn.
      - **All videos:** marks are now capped at 3 per beat and audited, but every new lesson must run `harness/markaudit.js` before review (see CLAUDE.md).
    - Lessons for the other 22 chapters (1.1 and 1.2 are built, Phases 203–207; still to do: 1.3–2.1 and 2.3–5.5, plus retrofitting the 2.2 pilot), each an original listening script + animation data + SME and beginner-listener review (about 2 hours per chapter).
    - Recorded narration (Phase 185) for every new lesson: run scripts/lesson-audio/generate.py with `heart` only (Michael dropped 2026-12-07) into a scratchpad folder, then scripts/lesson-audio/upload.py (open the gated 10-minute upload window with one insert via the Supabase MCP first, see its docstring; never a temporary policy again), and register the audio module in lessons.js. Audio never goes in public/.
    - Optional MP4 export of a lesson (same script + rendered frames + the Kokoro audio we already record, stitched with ffmpeg): no paid voice needed any more; still needs a hosting decision (Supabase Storage or unlisted YouTube).
    - Optional: reuse the chapters' interactive diagrams (e.g. `stp-election`) inside lesson scenes; lab "watch me do it" walkthrough lessons.
    - Real-device check of the recorded voices (headless tests confirm playback, timing and controls, but nobody has listened on a phone yet), especially iPhone Safari: first Play unlocks audio, playback continues from beat to beat, and the screen-locked/background behaviour.
  - Optional lab idea from the Phase 171 review: a short Simulation step that captures the IPsec handshake (UDP 500) and ESP packets from the Lab 10 tunnel, to reinforce chapter 1.4's tunnels page.
  - **A11y gap found in Phase 170:** `AnswerArea` options are clickable `<div>`s without `role="button"` / `tabIndex` / keyboard handlers — apply the S14 a11y pattern (affects tests, study mode, guide practice).
  - **Exam-readiness follow-ups from the Phase 197 audit. User decision (2026-12-07): do the hard questions and the trainers AFTER the video lessons.**
    - ✅ Guide questions in Take a Test — built Phase 198 (owner "Sync study-guide questions" button on the Templates page; see the Phase Log).
    - **Phase C trainers:** a random-problem subnetting trainer (network/broadcast/first/last/hosts, any octet, VLSM fit, summarization; answers checked with the same logic as `subnetInfo`), then port-number, OSI-layer, and acronym drills with spaced repetition across days. Chapter flashcards are still in-session only.
    - Full-length mock exams: **already exist as Take a Test → Real Exam mode** (checked 2026-12-07). Network+ is 90 questions in 90 minutes, all domains at the official weights, medium + hard only, no going back, pass line 80% (= 720/900). Since Phase 198 it draws from the guide's medium/hard questions too. Optional extra still unbuilt: an "exam ready" check (e.g. ≥85% on two Real Exams plus every chapter quiz passed).
    - **More hard Network+ questions (found Phase 199):** after the guide import, hard is the thin tier: 1.0 has 11, 2.0 has 9, 3.0 has 11, 4.0 has 11, 5.0 has 21. Real Exam mode draws medium + hard, so aim for about 25 hard per domain. Use the Templates generator (hard), or write them in a session and grade them with the bank rubric.
    - **App-wide contrast:** the rest of the app (test page, dashboard, settings) still uses white text on accent buttons; switch it to `var(--on-accent)` like the guide (Phase 197).
    - Remaining Phase 197 review nits: in 1.1, define host/subnet/next hop/Ethernet before first use and add "where it breaks" to four analogies; APU (official acronym list) is only on the acronym page.
- **Related audit (found while writing the 1.1 labs):** the older `network-plus-fundamentals.js` Lab 1 tells learners to use a 2911 router on `Fa0/0` — a 2911 has `GigabitEthernet0/0`. Older lab sets should get the same Packet Tracer accuracy review the guide labs got.

---

### 💬 Google Play Store release (private, internal testing) — Discussed 2026-12-02
- Goal: install from the real Play Store for owner + ~3 friends; stay private (Play Console **Internal testing** track, no production release) for years.
- Approach: Trusted Web Activity wrapper (PWABuilder or Bubblewrap) around the live Vercel site; requires `/.well-known/assetlinks.json` with the signing SHA-256 or Android shows a URL bar. `/.well-known/` already public in `proxy.js` (Phase 140).
- Study-only mode is built as a GLOBAL flag (Phase 141, `LIFE_HUB_ENABLED`) — the per-user `life_hub_enabled` idea is superseded unless the user later wants fitness on for themselves only.
- Unbuilt sub-items:
  - Manifest rename (store-safe name, not leading with CCNA/CompTIA trademarks) — start_url already `/study-hub` (Phase 141).
  - `/privacy` page (Play Console asks even for internal testing); Data safety form answers.
  - `assetlinks.json` once the package name + signing fingerprint exist.
- No LLC needed; $25 personal dev account + ID verification. 12-testers/14-days rule only applies to a public production release.
- **2026-12-02: Chrome-installed PWA confirmed working full-screen on Android (Phase 140)** — Play Store wrapper now optional; revisit only if user still wants a store listing.

---

### ⚠️ Exam blueprint versions — version system BUILT (Phase 143); remaining items:
- Replace `provisional` sub-objectives in `examObjectives.js` with official wording once the Cisco CCNA v2.0 topics PDF and CompTIA SY0-801 objectives PDF are available (user can upload them, or allow learningcontent.cisco.com / partners.comptia.org in the environment from a computer).
- Add Network+ N10-010 to `examVersions.js` when CompTIA publishes official objectives/weights.
- Home `/` page CERT_CONFIG still v1.1 (unreachable while Life Hub is parked) — switch to examVersions when Life Hub returns.
- Background (kept for reference):
- **CCNA 200-301 v2.0** — official (Cisco v2.0 exam topics PDF): v1.1 last day 2027-02-02, v2.0 from 2027-02-03. 5 domains: 1.0 Network Infrastructure and Connectivity 25%, 2.0 Switching and Network Access 25%, 3.0 IP Routing 20%, 4.0 Network Services and Security 20%, 5.0 AI, and Network Operations and Management 10%. More troubleshoot-style objectives. App currently models v1.1 (6 domains).
- **Security+ SY0-801 (V8)** — launched 2026-11-17 (comptia.org V8 page). General Security Concepts 16%, Threats, Vulnerabilities, and Attacks 24%, Security Architecture 19%, Security Operations 27%, Security Program Management and Oversight 14%; new AI-risk objective. V7 (SY0-701) retirement reported as 2027-06-11 (third-party, unverified). App currently models V7.
- **Network+ N10-010** — draft only, no official date/weights; keep N10-009 until CompTIA publishes.
- Design chosen + built in Phase 143 (per-cert versions with old→new mapping; user picked CCNA v2.0 as target).
- Official objective PDFs could not be fetched (session network blocks cisco.com/comptia.org; user declined a new environment) — user may upload the PDFs.
- Related: user wants more live CLI (type-the-commands) questions — the `cli` question type + `iosCliEngine` already exist (Phase log), only 1 CLI template is live. CLI engine is Cisco IOS only; Windows/Linux command PBQs for Net+/Sec+ would be a new feature.
- Template generation via Claude Code session (not the app button) approved: go straight live, triple-checked (independent answer-key review + duplicate check), tag `sub_objective`, fill easy/medium gaps (pool is ~97% hard as of 2026-12-02).

---

### ⚠️ Open findings from the Phase 141/142 audits — not fixed yet
- (Signup bypass, SECURITY DEFINER RPC checks, practice jump-back, flashcard reads → fixed in Phase 142.)
- **USER ACTION:** turn OFF "Allow new users to sign up" in Supabase Auth — the server-side invite route (Phase 142) only closes the hole once public signup is disabled.
- **Settings → Disable 2FA** still deletes `recovery_codes` with the user client (no-op). Harmless (re-enroll wipes old codes via service role; codes do nothing without factors) but leaves stale rows.
- Push notifications for Life Hub types (morning brief, hydration, etc.) still fire from the `daily-push` Edge Function if their preference is on — UI hides them in study-only mode but stored prefs are untouched.
- Life Hub (parked): `api/nutrition/meal-insight` calls `increment_rate_limit` with an extra `p_hour…` argument that matches no function signature — the RPC errors. Fix when Life Hub is re-enabled.

---

### ✅ CONFIRMED BUILT — Do Not Rebuild These (Verified 2026-07-10)

This table is the authoritative "already done" list. Before starting any feature, check here first. If it is on this list, the code exists in the repo — verified by reading the actual files, not just the notes.

| Feature | Verified In | Notes |
|---------|------------|-------|
| Food Log Editing Mode + Session-Scoped Meal Insight | `src/app/life-hub/nutrition/page.js` (isEditing, sessionEntries, insightToast states); `src/app/api/nutrition/meal-insight/route.js` | Fixed bottom bar, Finish Editing, toast all confirmed |
| Retroactive Log Editing (any past day) | `src/app/life-hub/nutrition/page.js` (viewingDate state, editDateParam, editDate passed to log calls) | Date picker navigates to past date, editing mode carries the date |
| Morning Log Review Pop-Up | `src/components/nutrition/DailyLogReview.js` (three states: normal/sparse/empty); imported in `LifeHubClientShell.js` | Fires 5am–noon, once/day via localStorage gate |
| Food Water Content in Hydration Tab | `src/app/life-hub/health/water/page.js` (three-segment ring: water/beverages/food water; food entries queried for water_g) | Third ring segment, food water oz computed and displayed |
| Real-Time State Adjustment / Check-in → Workout Swaps | `src/components/CheckInSheet.js` (keepTalking state, contextSnapshotRef, proposed_actions handling) | Swap suggestions and apply flow confirmed |
| Conversational AI Keep Talking | `src/components/CheckInSheet.js` (contextSnapshotRef.current, multi-turn messages, proposed_actions with inline apply-cards) | Context snapshot pattern; no re-fetch on subsequent turns |
| Sleep Debt Tracking | `src/app/life-hub/health/sleep/page.js` (sleepDebt + sleepDebtSource state; color-coded display at line 367) | Health and checkin fallback sources; InfoChip explanation |
| Food Logging Streak | `src/app/life-hub/nutrition/page.js` (logStreak state; streak computed from food_log_entries over 60 days) | Consecutive day count, displayed on nutrition page |
| gain_weight Goal Option | `src/app/life-hub/goals/setup/page.js` | Surplus math, gain-framing timeline, scale expectations |
| Dietary Preferences Wired Downstream | `src/lib/nutritionUtils.js` (getDietaryWarnings); AddFoodModal, SearchModal, meal-plan | Warning chips on food search, favorites, meal plan |
| Orphaned Inputs Wired Up | Daily Brief route, coaching-response route, checkin/insight route | biggest_obstacles, motivations, why_goals, dietary_preferences all injected |
| Supplement Adherence Tracking | `src/app/life-hub/goals/supplements/page.js`; `supplement_logs` table | Mark Taken toggle, Mark All, 30-day tracking |
| Pre/Post Workout Meal Advisor | `src/app/life-hub/nutrition/page.js` (dismissible banners) | Post-workout within 2hrs, pre-workout planned label |
| Photo-Based Food Logging | `src/app/api/nutrition/ai-photo-log/route.js`; Photo tab in AddFoodModal | Vision API, confidence chips, 10/hr rate limit |
| Full Stretching & Mobility Section | `src/data/stretches.js`; `/life-hub/workouts/stretches/page.js`; `stretch_logs` table | 38 stretches, 10 muscle groups, sore spot chips |
| Micro Awareness Card + Age-Adjusted Targets | `src/app/life-hub/nutrition/page.js` (was disabled, now active); age-adjusted note in card header | Re-enabled Phase 79 card; "Targets adjusted for your age & sex" label when goals profile has age+sex |
| Meal Insight Nutrient Pairing Rules | `src/app/api/nutrition/meal-insight/route.js` | 5 pairing rules in Haiku system prompt: iron+coffee, vitamin C+iron, sodium+water, calcium+D, zinc+fiber |
| Daily Brief Micro Gap Detection | `src/app/api/life-hub/daily-brief/route.js` | 15th parallel query; absent-3-days nutrients injected as MICRO GAPS line into Claude context |

**Rule: When a feature in the sections below is built and verified in code, move its entry to this table AND to the Phase Log in the same commit. Remove it from Future Features entirely. A feature must never exist in more than one place.**

---

---

### 🎯 Goals & Body Setup

**17. Persistent Coach Memory (`coach_memory` table)** — 💬 Discussed

The "brand new coach each day" problem: every AI brief, workout response, and meal insight currently runs from a fresh context window — it sees today's data and maybe 7–30 days of aggregated stats, but it has no learned knowledge about this specific user's patterns, tendencies, or exceptions. The result feels like a smart coach who's seeing your file for the first time every morning.

**Two distinct layers of memory:**

*Layer 1 — Persistent context (long-term facts):* Things that don't change day to day. Hip discomfort, recurring shoulder tightness, a bad knee. Behavioral patterns: always under-logs on weekends, actual TDEE is lower than formula, protein target is rarely hit. These live in `coach_memory` indefinitely and get injected into every AI prompt.

*Layer 2 — Real-time state (today's status):* The check-in note "tired, right shoulder sore, maybe slept poorly" is not a long-term fact — it's today's physical/mental state. This needs to change what happens TODAY: which exercises are flagged, which stretches are surfaced, what the check-in micro-response recommends. This is a separate, immediate action — not a stored observation.

**Layer 1 — coach_memory table:**
```sql
CREATE TABLE coach_memory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users NOT NULL,
  category TEXT NOT NULL, -- 'nutrition', 'sleep', 'workout', 'physical', 'lifestyle', 'goal_progress'
  observation TEXT NOT NULL, -- one plain-English sentence
  confidence SMALLINT DEFAULT 3, -- 1-5, increases with more supporting data
  data_points INT DEFAULT 1, -- how many data points support this observation
  first_seen_at TIMESTAMPTZ DEFAULT NOW(),
  last_confirmed_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN DEFAULT TRUE
);
```

Examples of what gets written to coach_memory:
- "User reports ongoing hip discomfort — flag deep hip flexion exercises (lunges, deep squats, Bulgarian split squats) and always suggest a modification or substitute."
- "User's actual TDEE from 60 days of weight + food data is ~2,350 cal — formula said 2,720. All calorie commentary should use the empirical number."
- "User consistently logs energy ≤ 2 the day after back-to-back training days — this appears to be a genuine recovery pattern, not a sleep issue."
- "User rarely logs dinner on weekends — weekend calorie totals should be treated as likely incomplete."
- "Protein target of 160g is hit less than 20% of logged days — average actual is 98g. Acknowledge the gap without being repetitive."
- "User's best-rated workouts always follow 7.5+ hours of sleep. Sleep score below 60 correlates with difficulty ≥4 even on light days."

**Generation:** Weekly Supabase Edge Function (pg_cron, Sunday night) — one Haiku call per user with a structured 90-day data dump. Haiku returns 5–10 observations as `{ category, observation, confidence, data_points }` JSON. Edge Function upserts: new observations added, existing ones refreshed (confidence bumped), stale/broken patterns marked `is_active=false`.

**Injection:** Every route with a `personalContext` block gets a `WHAT I KNOW ABOUT THIS USER (treat as established facts)` section prepended — top 5–8 active observations, sorted by confidence desc.

The note field is the key input for physical context. Goals setup and check-in note should use placeholder text like "e.g. right hip tight, still sore from legs yesterday, low energy" to encourage specific, useful entries rather than vague diary-style notes.

**Conversation signal seeding:** When any conversational session ends (user closes, hits turn limit, navigates away), a lightweight POST to `/api/coach-memory/from-conversation` records structured signals — did the user apply swap suggestions, did they push back, what body parts were mentioned, any temporal patterns stated ("I always feel this way on Mondays"). These signals feed the weekly Edge Function alongside raw log data, so conversations actively train the coach over time.

**Positive pattern detection (must be explicitly in the generation prompt):** The weekly Edge Function must be instructed to look for WHAT'S WORKING, not just gaps. The most motivating coaching observations are positive reproducible patterns — "on days your sleep score is above 75 AND you eat breakfast before 9am AND hit 6k steps, your afternoon energy check-in is consistently 4–5. That combination is reproducible." The Haiku generation prompt must include an explicit instruction: "For every gap or negative pattern you find, also look for at least one positive pattern — something the user does that reliably produces a good outcome. State it as a reproducible formula the user can intentionally recreate." Without this instruction, Haiku will naturally skew toward identifying deficits because that's what optimization problems look like. Positive patterns require explicit prompting.

---

**18. Real-Time State Adjustment (Today's Physical/Mental Status)** — 💬 Discussed

Distinct from coach_memory. This is the check-in note "tired, right shoulder sore" changing what happens TODAY — not stored as a long-term pattern, but acted on immediately.

**How it works:** The morning check-in Haiku micro-response (already specced) gets upgraded. Instead of just acknowledging the check-in, it receives today's workout plan and acts as a real-time triage:

1. User writes: *"feeling pretty tired, right shoulder kinda sore, maybe slept poorly"*
2. Haiku receives: check-in text + energy/mood rating + **today's scheduled exercises** + sore spot chips + coach_memory (persistent issues like the hip)
3. Haiku response is specific: *"Today has Overhead Press and Lateral Raises — both will load that shoulder. I'd swap those for Chest Press and Bicep Curls. I'm also flagging 3 shoulder/upper-back stretches for you."*

**What Haiku receives for the check-in micro-response:**
```json
{
  "energy": 2,
  "mood": 3,
  "note": "tired, right shoulder kinda sore, maybe slept poorly",
  "sore_spots": ["right_shoulder"],
  "todays_exercises": ["Overhead Press", "Lateral Raises", "Tricep Dips", "Chest Fly"],
  "coach_memory": ["User reports ongoing hip discomfort — flag deep hip flexion exercises"],
  "rest_days_recent": 0,
  "workouts_last_7_days": 5,
  "sleep_score_last_night": 48
}
```

**Workout adjustment — Option A (recommend, don't auto-change):** Workout plan page shows a subtle banner *"3 suggestions based on your check-in"* → expand to see each swap recommendation → one-tap "Apply" per suggestion. The base plan is never touched automatically — user approves each change. This respects that the user knows their body and might dismiss the recommendation.

**Stretching page auto-population:** Sore spot chips should auto-populate from check-in note parsing (basic keyword match: "shoulder" → right_shoulder chip pre-checked, "hip" → hip chip pre-checked) so the user doesn't have to re-enter what they just told the check-in.

**The full real-time loop:**
1. Morning check-in note → Haiku reads it + today's plan → specific swap recommendations + stretch flags
2. Workout plan page → banner shows suggestions → user applies or dismisses
3. Stretching page → sore spots pre-populated from check-in → recommendations already loaded
4. If the same soreness appears 3+ times in check-in notes → coach_memory Edge Function writes it as a persistent observation (bridges real-time and long-term)

**Why the note field framing matters:** A "2" energy rating tells Claude you're tired. But *"tired, right shoulder sore, maybe slept poorly"* tells Claude which body part is compromised, which exercises to substitute, and whether this is a one-day thing or a pattern. The check-in UI should use a placeholder like *"How are you feeling physically and mentally? e.g. right hip tight, sore from legs yesterday, low energy"* to prime specific, actionable entries.

---

### 🍎 Nutrition


**Decision: Feature A (post-meal slot insight) is retired.** Replaced fully by Feature 12 (Food Log Editing Mode). Feature C (catch-up detection) is incorporated into Feature 12's session metadata — also retired.

---

### Feature 12 — Comprehensive Build Spec (Reference Only — ✅ Built Phase 69)

#### The Problem Being Solved
The current nutrition page has add/delete buttons always visible. This causes three problems:
1. The app never knows when you're "done" logging — insight can't fire at the right time
2. Delete buttons are always live — accidental deletions happen
3. The page feels cluttered as a dashboard — too much action UI when you just want to check your totals

#### The Two-State Design

**Read-only state (default):**
- Each meal slot shows entries as a clean, tap-to-view summary
- Entry rows: `[food name] · [cal]kcal [protein]g pro` — clean, no action buttons
- No ✕ delete buttons visible anywhere in the food log section
- No "Add [slot]" buttons visible
- One "✏️ Edit Log" button in the Food Log section header (right side, subtle — secondary style)
- IMPORTANT: The calorie ring, macro summary, TDEE card, and micronutrient section are always visible regardless of state — these are read-only data displays and never had editing buttons

**Editing state:**
- A fixed bottom bar slides up from the bottom of the viewport (CSS `position: fixed; bottom: 0; left: 0; right: 0`)
- Bottom bar content: `[ 📝 Session: 3 added · 1,240 cal · 89g pro ]  [ ✓ Finish Editing ]`
- "✏️ Edit Log" button changes to "← Back to summary" (or just changes styling to indicate active state)
- ✕ delete buttons appear on each entry row
- "Add [Breakfast]" / "Add [Lunch]" etc. buttons appear per slot (same as current behavior)
- Page body gets `padding-bottom: 80px` to prevent content hiding behind fixed bar

**The bottom bar stacks correctly on mobile:** The existing `viewEntry` modal (tap-to-view entry details) uses `position: fixed` with `zIndex: 1200`. The bottom bar should use `zIndex: 100` so modals (AddFoodModal, viewEntry) always render above it. The insight toast (see below) uses `zIndex: 101` so it renders above the bar but below modals.

#### State Shape in `nutrition/page.js`

```js
// New state — add alongside existing useState calls
const [isEditing, setIsEditing] = useState(false)
const [sessionEntries, setSessionEntries] = useState([])
// { meal_slot, food_name, calories, protein_g, logged_time, date }
// Populated on every successful handleAddEntry() call during editing

const [insightToast, setInsightToast] = useState(null)
// null | { text: string, timer: ReturnType<setTimeout> }
// Shows the 2-sentence AI response above the bottom bar
```

**Editing state must survive navigation to add-food page and back.** The `isEditing` and `sessionEntries` are in-memory React state — they reset on page unmount. The add-food page at `/life-hub/nutrition/add-food` uses Next.js navigation which unmounts this page. To survive the round trip, use `sessionStorage`:

```js
// On entering editing mode:
sessionStorage.setItem('nutrition_editing', 'true')
sessionStorage.setItem('nutrition_session_entries', JSON.stringify([]))

// On page mount (in useEffect, after load):
const wasEditing = sessionStorage.getItem('nutrition_editing') === 'true'
const savedEntries = JSON.parse(sessionStorage.getItem('nutrition_session_entries') || '[]')
if (wasEditing) {
  setIsEditing(true)
  setSessionEntries(savedEntries)
}

// On each successful food log (during editing):
const updatedSession = [...sessionEntries, newEntry]
setSessionEntries(updatedSession)
sessionStorage.setItem('nutrition_session_entries', JSON.stringify(updatedSession))

// On Finish Editing (after insight fires or user exits):
sessionStorage.removeItem('nutrition_editing')
sessionStorage.removeItem('nutrition_session_entries')
```

**DO NOT use localStorage here** — this is session-scoped. A new page load the next day should not re-enter editing mode. `sessionStorage` clears when the browser tab is closed.

#### The handleAddEntry Upgrade

Current `handleAddEntry(entry)` just posts to the API and updates `entries` state. When `isEditing === true`, also push to session:

```js
async function handleAddEntry(entry) {
  const res = await fetch('/api/nutrition/log', { ... })
  const data = await res.json()
  if (data.entry) {
    setEntries(prev => [...prev, data.entry])
    if (isEditing) {
      const sessionEntry = {
        meal_slot: entry.meal_slot,
        food_name: entry.name,
        calories: data.entry.calories || 0,
        protein_g: data.entry.protein_g || 0,
        logged_time: entry.logged_time || new Date().toTimeString().slice(0,5),
        date: entry.date || today,
      }
      const updated = [...sessionEntries, sessionEntry]
      setSessionEntries(updated)
      sessionStorage.setItem('nutrition_session_entries', JSON.stringify(updated))
    }
  }
  // ... rest of function unchanged
}
```

#### Backfill + Catch-Up Detection

Computed at Finish Editing time, not tracked continuously:

```js
function computeSessionMeta(entries) {
  const backfillMinutesMax = entries.reduce((max, e) => {
    const loggedAt = new Date(`${e.date}T${e.logged_time}:00`)
    const diffMin = (Date.now() - loggedAt) / 60000
    return Math.max(max, diffMin)
  }, 0)
  const isCatchup = new Set(entries.map(e => e.meal_slot)).size >= 2
  return { backfillMinutesMax: Math.round(backfillMinutesMax), isCatchup }
}
```

#### The Finish Editing Flow

```js
async function handleFinishEditing() {
  setIsEditing(false)
  sessionStorage.removeItem('nutrition_editing')
  sessionStorage.removeItem('nutrition_session_entries')

  if (sessionEntries.length === 0) return  // nothing was added, no insight needed

  const { backfillMinutesMax, isCatchup } = computeSessionMeta(sessionEntries)

  // Fire insight in the background — don't await
  fetchInsight({
    session_foods: sessionEntries.map(e => `${e.food_name} (${Math.round(e.calories)} cal)`),
    slots_touched: [...new Set(sessionEntries.map(e => e.meal_slot))],
    backfill_minutes_max: backfillMinutesMax,
    is_catchup: isCatchup,
    day_totals: {
      calories: Math.round(totals.calories || 0),
      protein: Math.round(totals.protein_g || 0),
      carbs: Math.round(totals.carbs_g || 0),
      fat: Math.round(totals.fat_g || 0),
    },
    calorie_target: effectiveTarget,
    protein_target: macros.protein,
    current_time: new Date().toTimeString().slice(0, 5),
  })

  setSessionEntries([])
}

async function fetchInsight(payload) {
  try {
    const res = await fetch('/api/nutrition/meal-insight', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await res.json()
    if (data.insight) {
      const timer = setTimeout(() => setInsightToast(null), 5000)
      setInsightToast({ text: data.insight, timer })
    }
  } catch (e) {
    // Fail silently — insight is a bonus, not core functionality
  }
}
```

**Auto-exit on navigation:** The "Let me fix something" path from Feature 14 (morning review pop-up) navigates to the nutrition page in editing mode for yesterday. This is a separate concern from the auto-exit. Auto-exit (firing insight silently when user leaves the page) should use the `beforeunload` event or a `useEffect` cleanup — but be careful: `fetch` in a `beforeunload` handler may not complete. Use `navigator.sendBeacon()` for the fire-and-forget insight call on page unload if this is desired. **For first build, skip auto-exit on navigation — only Finish Editing button triggers insight. Add auto-exit in a follow-up once the basic flow is working.**

#### The Insight Toast

Appears above the fixed bottom bar, slides up when `insightToast !== null`:

```jsx
{insightToast && (
  <div style={{
    position: 'fixed',
    bottom: 70,  // sits above the 60px bottom bar
    left: 0, right: 0,
    zIndex: 101,
    padding: '0 16px',
    animation: 'slideUp 0.3s ease-out',
  }}>
    <div style={{
      background: 'var(--surface)',
      border: '1px solid #f9731644',
      borderLeft: '3px solid #f97316',
      borderRadius: '10px',
      padding: '12px 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '10px',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.3)',
    }}>
      <div style={{ fontSize: '13px', color: 'var(--text-primary)', lineHeight: '1.5', flex: 1 }}>
        🤖 {insightToast.text}
      </div>
      <button
        onClick={() => { clearTimeout(insightToast.timer); setInsightToast(null) }}
        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '16px', flexShrink: 0, padding: '0 2px' }}>
        ×
      </button>
    </div>
  </div>
)}
```

Add the `slideUp` keyframe to the page's inline style block or use a `<style>` tag at the component root.

#### The Fixed Bottom Bar

```jsx
{isEditing && (
  <div style={{
    position: 'fixed',
    bottom: 0, left: 0, right: 0,
    zIndex: 100,
    background: 'var(--surface)',
    borderTop: '1px solid var(--border)',
    padding: '12px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
  }}>
    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
      📝 <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{sessionEntries.length} added</span>
      {sessionEntries.length > 0 && (
        <span> · {Math.round(sessionEntries.reduce((s, e) => s + e.calories, 0))} cal · {Math.round(sessionEntries.reduce((s, e) => s + e.protein_g, 0))}g pro</span>
      )}
    </div>
    <button
      onClick={handleFinishEditing}
      style={{ backgroundColor: '#f97316', color: '#fff', border: 'none', borderRadius: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', whiteSpace: 'nowrap' }}>
      ✓ Finish Editing
    </button>
  </div>
)}
```

Also add `paddingBottom: isEditing ? '80px' : '0'` to the outermost `<div>` of the page return so content doesn't hide behind the bar.

#### The `/api/nutrition/meal-insight` Route

New file: `src/app/api/nutrition/meal-insight/route.js`

```js
// POST — Haiku, rate-limited 6/day, getUser() + is_disabled check
// Request body: { session_foods, slots_touched, backfill_minutes_max, is_catchup,
//                 day_totals: { calories, protein, carbs, fat },
//                 calorie_target, protein_target, current_time }
// Response: { insight: "2-sentence string" } | { error }
```

**System prompt key rules:**
- Max 2 sentences. Be specific — name actual foods from `session_foods`. No generic wellness advice.
- If `backfill_minutes_max > 120`: past tense, reflective framing. NEVER say "great start to your morning" at 3pm.
- If `is_catchup === true`: acknowledge "looks like you're logging retroactively" in the framing.
- If `backfill_minutes_max < 30`: present/forward-looking framing — what's coming next, what still needs logging.
- Reference what the day totals look like vs the targets. Be specific about the gap or the achievement.
- Rate limit: check `api_rate_limits` for `meal_insight` route, max 6/day. Return `{ error: 'rate_limited' }` — client handles silently (no toast shown).

**All user_input safety:** `session_foods` items come from DB-stored food names, not free-text user input, so no `<user_input>` wrapping needed. They're already sanitized through the food log flow.

#### What to Watch For During Build

1. **SessionStorage key collision:** If user opens nutrition page in two tabs, both write to the same `nutrition_editing` key. This is acceptable edge case behavior — second tab's session will overwrite first. Not worth complex locking for a personal app.

2. **The `entries` state includes both old entries AND new ones added during the session.** When computing the bottom bar's "X added" count, use `sessionEntries.length` (session-only) — NOT `entries.length` (all entries today). These are different state variables for different purposes.

3. **handleRemoveEntry during editing:** Delete is allowed during editing (that's the point). But removing an entry that was added THIS session should also remove it from `sessionEntries`. Best approach: track the entry's ID when adding to sessionEntries, then on delete, filter both `entries` AND `sessionEntries` by ID.

4. **The "Edit Log" button placement:** It goes in the Food Log section header (the `activeTab === 'log'` section), not in the overall page header. The calorie ring / macro summary card is always visible — only the food log section itself has the edit-mode concept. Don't accidentally hide the macro summary.

5. **Supplements tab, My Favorites tab, and Weekly Meal Plan tab:** These are untouched by editing mode. `isEditing` only affects the `activeTab === 'log'` view. If user switches tabs while editing, the bottom bar stays visible. This is correct behavior — they can switch tabs and come back without losing their session.

6. **Rate limit handling:** If the insight API returns a rate limit error, fail silently — no toast, no error message. The rate limit is a protection mechanism, not a user-facing feature. The user doesn't need to know about it.

7. **Insight fires even if 0 calories added:** Guard in `handleFinishEditing` with `if (sessionEntries.length === 0) return` — no reason to call Haiku if nothing was logged this session.

8. **The `today` variable:** Already defined in the page as `new Date().toISOString().split('T')[0]`. Use it consistently — don't recompute `new Date()` in multiple places or you'll get timezone-related bugs near midnight.

9. **Mobile: fixed bottom bar + keyboard:** On mobile, when the user taps the time input in AddFoodModal (which is a modal above the page), the virtual keyboard may push the viewport up and interact weirdly with the fixed bottom bar. The bottom bar is only visible when `isEditing === true` and AddFoodModal is a separate overlay — test this interaction specifically on mobile.

10. **Feature 13 dependency:** Retroactive editing (Feature 13) reuses this same editing mode but for a past date. When Feature 13 is built, it will set `isEditing = true` with a `viewingDate` state set to the past date. The `handleAddEntry` call will pass `date: viewingDate` instead of `today`. The session entries array needs to know which date they're for. When building Feature 12, keep `viewingDate` in mind — don't hardcode `today` into the session entry object; always use whatever date is being viewed.

#### Files to Create/Modify

| File | Change |
|------|--------|
| `src/app/life-hub/nutrition/page.js` | Add `isEditing`, `sessionEntries`, `insightToast` state; upgrade `handleAddEntry`; add fixed bottom bar + toast JSX; `sessionStorage` sync; `paddingBottom` on root div |
| `src/app/api/nutrition/meal-insight/route.js` | **New file** — Haiku route, rate-limited 6/day |
| `CLAUDE.md` | Add `meal-insight/route.js` to directory structure under `api/nutrition/` |
| `build-notes.md` | Move Feature 12 from Future Features to Phase Log when built |

#### Feature A Disposition

Feature A (slot-based insight after closing modal) is fully replaced by Feature 12. Remove Feature A from Future Features when Feature 12 is built. Feature C (catch-up session detection) is incorporated into Feature 12's `computeSessionMeta()` — also remove Feature C when Feature 12 ships.

---

**13. Retroactive Log Editing (Any Past Day)** — 📋 Fully Specced

Backend already supports it — all log API routes accept a `date` param. Only the UI is missing.

**The design:** Date picker (calendar icon) in the nutrition page header next to "Today's Log." Selecting a past date loads that day's entries and enters editing mode automatically. Same editing mode spec as Feature 12 — fixed bottom bar, add/delete buttons, Finish Editing trigger. When done, returns to today.

**AI insight for past-day edits:** Meal-insight call gets `is_retroactive: true` and `days_ago` count. Haiku uses past tense, reflective framing only — no forward-looking tips. Example: "With those additions Saturday now shows 142g protein — that lines up with your PR on squats two days later."

**Stale brief handling:** If a Daily Brief or Weekly Wrap was already generated for the edited date, add a subtle `⚠️ Data updated after brief was generated` note under it with a manual Refresh button. User decides if the change warrants regenerating. No auto-regeneration (expensive, and the old brief reflects how the day actually felt at the time).

**Applies to all log types:** food_log_entries (nutrition), water_logs (hydration), supplement_logs (supplements). Each navigable from their respective pages with the same date picker pattern.

---

**14. "Does This Look Right?" Morning Log Review Pop-Up** — 📋 Fully Specced

Separate from the energy check-in. Fires once per day during the morning window, shows yesterday's summary and asks the user to validate it. The AI doesn't assume you did everything right OR that you missed something — it just shows you what it has and asks.

**Three states:**

*Normal (yesterday had data):*
```
Yesterday — Saturday, July 5
  Calories: 1,840 / 2,400   Protein: 92g / 160g
  Water: 48oz / 80oz        Workout: ✓ Upper body (52 min)
  Supplements: 3/4 taken

Does this look right?
[ ✓ Looks good ]  [ ✏️ Let me fix something ]
```

*Sparse (some data, clearly incomplete):*
```
Yesterday looked light:
  Calories logged: 420     Water: none logged
  No workout logged
  
Missing a bunch, or intentional?
[ 🍽️ I forgot — let me add it ]  [ 🚫 I was fasting ]
[ 💤 Rest day, that's accurate ]  [ Skip ]
```

*Empty (nothing logged):*
```
You didn't log anything yesterday.
Intentional? Sometimes we all need a day off from tracking.
[ 🍽️ Let me backfill ]  [ 👍 Intentional ]  [ Skip ]
```

"Let me fix something" and "Let me backfill" → navigate to nutrition page in editing mode for yesterday. "Looks good" / "Intentional" → store flag in localStorage `log_review_YYYY-MM-DD` so it never resurfaces for that date. Skip → same localStorage flag.

**Why this matters:** All AI briefs, weekly wraps, and trend analyses are only as accurate as what's logged. This is the lightweight daily guardrail that catches multi-day gaps before they corrupt weeks of trend data.

---

### 🧘 Stretching & Mobility

---

### ❤️ Health & Recovery

*(Soreness tracking and chronic pain follow-up are covered under Stretching & Mobility above. No additional items currently.)*

---

### 🏋️ Workouts

**15. Workout Logger UX Improvements** — 📋 Fully Specced

*Problem 1 — Set logging friction:* After completing a physical set, user has to scroll to find and log it. Fix: when a set is completed (✓ tapped), the page auto-scrolls to the next incomplete set for that exercise. When the last set of an exercise is completed, auto-scroll to the first incomplete set of the next exercise. Always looking at what's next.

*Problem 2 — Adding exercise mid-workout:* Currently requires exiting the workout. Fix: a floating `+` FAB button (bottom-right, purple, above the rest timer bar) opens the exercise picker modal without leaving the workout page. Selected exercise added immediately to the current session with an "Added during workout" badge. Same grouped-by-muscle-group picker as the plan page, with the `?` detail popup.

**16. AI Post-Workout Coaching Response** — 📋 Fully Specced

**Current state of post-workout data:** The app collects `difficulty` (1–5), `energy` (1–5), and a free-text `note` after every workout. HR zone breakdown (fat burn / cardio / hard / peak minutes) computed from intraday HR on finish. All stored in `workout_logs`. The post-workout note is currently saved to the DB and never read again by anything — this is the biggest waste.

**New behavior:** After the post-workout check-in form is submitted, instead of immediately showing the completion screen, fire a Haiku call and show the coaching response as the primary content of the completion screen, above the stats summary.

**API route:** `POST /api/workouts/coaching-response` — Haiku, rate-limited (1/workout via `api_rate_limits`). Uses `getUser()` + `is_disabled` check.

**What Haiku receives:**
```json
{
  "user_note": "ran out of gas halfway through, couldn't finish last two sets",
  "difficulty": 4,
  "energy_after": 2,
  "duration_seconds": 3120,
  "exercises_completed": ["Squat", "Romanian Deadlift", "Leg Press"],
  "sets_completed": 14,
  "sets_skipped": 4,
  "hr_zones": { "fat_burn_min": 12, "cardio_min": 24, "hard_min": 8, "peak_min": 2, "avg_bpm": 142 },
  "pre_workout_calories": 420,
  "pre_workout_carbs_g": 38,
  "pre_workout_caffeine_mg": 0,
  "water_oz_today": 24,
  "sleep_score_last_night": 52,
  "morning_energy_rating": 2,
  "back_to_back_days": true,
  "workouts_this_week": 4,
  "resting_hr_today": 72,
  "resting_hr_baseline": 58,
  "data_completeness_pct": 35
}
```

**`data_completeness_pct`:** Rough estimate of how complete today's food log is, relative to the user's calorie target. If 35% logged and workout was at 6pm, the food picture is sparse and nutrition-based hypotheses need qualifying.

**Haiku system prompt key rule — "if your data is correct" framing:**
If `data_completeness_pct < 60`, explicitly caveat nutrition-based hypotheses: say "based on what you logged" or "if that's everything you ate before the workout" rather than stating causes as fact. Acknowledge the data may be incomplete without making the user feel accused of lying.

**Example coaching responses:**

*"Ran out of gas halfway through" — sparse food log, poor sleep, back-to-back day:*
> "Running out of gas midway through makes a lot of sense given what's here — you'd only logged 420 calories by workout time and last night's sleep score was 52. Both hit hard in the second half when glycogen and recovery reserves run low. One caveat: if you ate more than what you logged, the nutrition piece might be smaller than it looks. The most consistent factor across everything here is going back-to-back without enough fuel coming in."

*"Felt amazing, crushed it" — solid sleep, rest day yesterday, good food:*
> "That tracks completely — you came in with a full rest day, 79 sleep score, and solid fuel. Days like this are worth noting because that combination (rest + sleep + carbs ahead of time) is reproducible. This is what your body looks like when all the variables line up."

*"HR seemed really high" — elevated resting HR, low water:*
> "The elevated HR is worth paying attention to — your resting HR today was 72 against your usual 58, which often signals the body is carrying stress before you even start. That combined with only 24oz of water logged can push working HR up 10–15bpm. If your hydration data is complete, getting ahead of it tomorrow morning should normalize things."

**Workout data usage summary (what's collected vs what needs to be used):**
| Data | Collected | Currently Used | Should Use |
|------|-----------|---------------|-----------|
| Duration | ✅ | Recovery Score | Weekly Wrap trend, coaching response |
| HR zones | ✅ | Monthly Wrap mention | Coaching response, Daily Brief |
| Post-workout difficulty | ✅ | Nowhere meaningful | Coaching response, Weekly Wrap |
| Post-workout energy | ✅ | Nowhere meaningful | Coaching response, Weekly Wrap |
| Post-workout note | ✅ | **Nowhere at all** | Coaching response — this is the biggest gap |
| Sets/weights/reps | ✅ | PR tracking | Coaching response (sets skipped = ran out of gas) |
| Live HR during workout | ✅ | Zone computation | Already wired |

---

### 📊 Cross-Cutting Intelligence

**19. Work / Life Schedule Context** — 💬 Discussed

The "great walk before the heat" problem: fitness apps misinterpret occupational activity as intentional exercise and make embarrassing, wrong assumptions because they have no concept of the user's daily life structure.

**The input:** Weekly schedule, one label per day of week:
- `active_work` — on your feet all day (warehouse, construction, hospital floor, manual labor)
- `desk_work` — sitting most of the day (office, remote)
- `day_off` — no work obligations
- `travel` — different activity pattern than usual

Stored in `goals_profiles` as a `weekly_schedule` JSONB column: `{ "mon": "active_work", "tue": "active_work", ... "sat": "day_off", "sun": "day_off" }`. Collected during goals setup (new step or existing "Your Context" step).

**What recontextualizes with this data:**
- **Step count interpretation:** 14k steps on a work day = occupational activity, not exercise. Coach memory: *"User averages 12–15k steps on active_work days from job activity — count only workout logs or steps on day_off as intentional exercise effort."* Daily brief stops praising work-steps as fitness wins.
- **Heart rate:** Elevated HR on active_work days is physical labor, not stress or cardiac concern. Brief and heart rate page contextualize accordingly.
- **Meal timing:** *"You're usually done with work by 2:30pm on work days — that's a good window for your larger meal before evening digestion slowdown."*
- **Weekend logging gaps:** *"Low calorie log on Sunday — day off, user is less likely to log (established pattern), not necessarily a low-intake day."*
- **HR baseline split:** Brief can say *"your resting HR on days off averages 58 vs 67 on active_work days — that gap is your body's response to sustained physical output at work, not a health concern."*
- **Coach memory generation:** Weekly Edge Function checks `life_schedule` when computing all patterns — separates occupational vs intentional activity for every metric.

**UI placement:** A simple weekly schedule grid in the Goals Setup "Your Context" step (or a standalone "My Schedule" card on the Goals page). 7 day chips, each with a dropdown of 4 options. Takes 30 seconds to fill out, massively improves AI interpretation accuracy.

---

**20. Stretch System Overhaul — From Passive Library to Proactive Daily Guidance** — 💬 Discussed

**Current problem:** The stretching system has good infrastructure (38 stretches, session types, stretch_logs table) but is entirely passive — you have to navigate to the Stretching tab to see anything. Nobody proactively visits a stretch tab before knowing what they need. The AI has no way to surface stretch recommendations unless you're already on that page.

**What needs to change:**

*A. Proactive "Today's Stretches" card on the Workout Plan page:*
Surfaced alongside today's exercises — not buried in a separate tab. Shows 3–5 recommended stretches with timing context. User can tap any stretch to expand it inline, or tap "Open Stretching" to go to the full page. This is the hook that gets people to actually stretch.

*B. Specific timing guidance (currently completely missing):*
- **Dynamic stretches:** 10–15 min BEFORE workout (not 2 min before — you need blood moving first). The card should say "Start these 15 minutes before you begin lifting" not just "Pre-Workout."
- **Static stretches:** 10+ min AFTER workout when muscles are warm and pliable, OR before bed.
- **Before-bed framing is an untapped angle:** Static stretching 10–15 min before sleep activates the parasympathetic nervous system, lowers cortisol and HR, and correlates with deeper sleep. The app should recommend this explicitly, not just list "post-workout" as an option.
- Timing guidance stored as `timing_note` per stretch recommendation (computed by the stretch recommendation engine based on session type and time of day).

*C. Injury-aware modification language:*
When a stretch is recommended for a body part the user has flagged as sore (via check-in note or coach_memory), the recommendation card must include modification guidance rather than just showing the standard instructions:
> *"Your hip is sore — still do this stretch, but don't push past a 4/10 sensation. When injured, the goal is blood flow and gentle range of motion, not depth. Pushing into pain triggers the muscle's stretch reflex (it contracts to protect itself), making the problem worse. Ease in slowly and hold without bouncing."*
This education is critical because the average user thinks "if it doesn't burn it's not working" — which is actively counterproductive for injured tissue. The app should say this clearly, in the moment, not buried in a library article.

*D. Stretch-sleep correlation tracking:*
`stretch_logs` already has timestamps. `health_sleep_sessions` has sleep scores. The weekly coach_memory Edge Function should check: do nights where the user logged stretches before bed correlate with better sleep scores? If the correlation is meaningful, it becomes an observation: *"User's sleep score averages 72 on nights with any pre-sleep stretching vs 58 without."* The daily brief can then surface this directly.

*E. "Why this stretch" education layer in recommendation cards (not just in the library):*
Every stretch recommendation card should have a one-tap "Why?" that expands a 3-sentence explanation inline:
- What muscle/tissue is being stretched
- What that muscle does in daily life (why it gets tight)
- What happens if it stays chronically tight
This exists in the stretch library but never surfaces in recommendation context. The recommendation card is where the user actually sees the stretch — that's where education should live.

---

**22. Workout Day Hub — Full Architecture** — ✅ Built (Phase R) — [Reference spec below]

**The architectural shift:** The Day Hub collapses four current pages (plan day expand, standalone stretching page, workout logger entry, coaching completion screen) into one coherent owner for the full training day. It is the single entry point for starting any workout or stretch session. The standalone Stretching & Mobility page (`/life-hub/workouts/stretching`) is retired — that flow lives exclusively inside the Day Hub. The Stretch Library stays but becomes reference documentation under the Workouts section, not a flow destination.

---

**Part A — Dates on the Workout Plan Page (prerequisite, quick win):**

Each day card on `/life-hub/workouts` shows the actual calendar date next to the day name. Compute the Monday of the current week (same `getMonday()` logic already in weekly-wrap route), then offset by day index (0–6).
- Display as subtitle under day name: `Monday · Jul 7` or `Wednesday · Jul 9`
- Rest days and active days both get dates
- Tapping any day card (including rest days) navigates to the Day Hub for that day — inline expand removed entirely

---

**Part B — Day Hub Page (`/life-hub/workouts/day/[dayOfWeek]`):**

The Day Hub is the same page in two modes: **active** (current week) and **read-only** (past weeks/days). URL param is day of week (0=Mon…6=Sun); the page derives the actual date from that + the current week's Monday. For historical access, add optional `?date=YYYY-MM-DD` param so history can link directly to any past Day Hub.

**Header:**
- Day name + actual date (e.g. "Wednesday · July 9")
- Muscle group / day label (e.g. "Pull Day" or "Rest Day")
- Phase progress dots: four small circles color-coded by completion status — visible at a glance without scrolling

**Phase 1 — Pre-Workout Stretches (dynamic stretches):**
- 3–5 dynamic stretches auto-selected by `getRecommendedStretches()` for today's muscle group
- Each card: stretch name, duration, and a *one-sentence context note* explaining why it matters for today's specific muscle group (e.g. "Your lats are trained today — opening the thoracic spine now improves overhead pull range and reduces impingement risk")
- Tap card to expand: full instructions + "Why?" text (same content as stretch library)
- "Start Pre-Workout Stretches →" button: navigates to stretching page with `session_type=pre_workout` and today's muscle group pre-selected — no configuration needed on that page
- Phase status: ✅ Done when a `stretch_logs` entry with `session_type='pre_workout'` exists for today

**Phase 2 — Today's Workout:**
- Exercise list matching today's plan (same data as current expanded day view — exercise name, sets × reps, rep range)
- Each exercise has a collapsible "Why this today?" section: 2 sentences — what the exercise trains + why it belongs in this week's split (e.g. "Barbell rows hit mid-back thickness. On pull days these are your primary horizontal pull — they build the strength base your curls and pulldowns sit on top of.")
- Previous session hints shown inline per exercise ("Last time: 3 × 185lbs") — currently only shown in the workout logger, surfacing them here helps you plan load before you start
- "Start Workout →" button: navigates to `/life-hub/workouts/log` with today's day pre-selected — logger skips the day-selection step
- Phase status: ✅ Done when a `workout_logs` entry exists for today
- When done: small excerpt of AI coaching response shown with "Read full feedback ↓" chevron

**Phase 3 — Post-Workout Stretches (static stretches):**
- 3–5 static stretches for today's trained muscle group
- Subtitle: "Best done within 30 minutes of finishing — muscles are warm and pliable"
- Same card format as Phase 1 with context notes (e.g. "Lat stretch — holds this muscle at its longest to prevent the chronic shortening that limits your range on next pull day")
- "Start Post-Workout Stretches →" button: same flow, `session_type=post_workout`
- Phase status: ✅ Done when a `stretch_logs` entry with `session_type='post_workout'` exists for today

**Phase 4 — Bedtime Stretches:**
- 4–5 full-body static stretches focused on parasympathetic activation (not muscle-group-specific — always the same regardless of training day)
- Subtitle: "10–15 minutes before sleep — activates your rest-and-digest system, lowers cortisol and resting HR"
- If user has sleep data: show their avg sleep score on nights with vs without bedtime stretching if coach_memory has tracked this correlation
- "Start Bedtime Stretches →" button: `session_type=standalone` with bedtime-appropriate stretch set pre-selected
- Phase status: ✅ Done when a `stretch_logs` entry with `session_type='standalone'` and `logged_at` after 8pm exists for today (rough heuristic)

**AI Coaching Review (collapsible panel, shown after workout phase complete):**
- Triggered by: `workout_logs` entry exists for today AND `ai_coaching_response` is populated
- Header: workout stats row (duration, sets completed, HR zones if available)
- Body: full `ai_coaching_response` text
- If response not yet generated (still async): show "Coaching feedback generating..." spinner — poll once per 3 seconds for up to 15 seconds, then show "Check back in a few minutes" if still pending
- User can collapse this panel; it re-opens on next visit if they haven't read it
- `coaching_feedback_read_at` timestamp in `workout_logs` — set when user opens the panel in expanded state (useful for future notification logic)

**Rest Day Hub:**
Rest days get a Day Hub too, just with different content:
- Recovery note based on recent training load (e.g. "You trained 3 days in a row — today's rest is structural, not optional")
- Light movement recommendation: a short walk, foam rolling note, or mobility suggestion based on body parts trained yesterday
- Bedtime stretches section (same Phase 4 as active days)
- No workout phase, no pre/post stretches

---

**Phase completion tracking:**
- Status computed at page load from existing DB data — no new tables needed
- `stretch_logs`: `session_type` + `date` + `logged_at` (for bedtime heuristic)
- `workout_logs`: `created_at` matching today
- Each phase shows: ⬜ Not started · 🔄 Started (stretch log for session exists but may be incomplete) · ✅ Done
- Phases are completely independent — user can do pre-workout at 6am, leave, do workout at 7pm, come back at 10pm for bedtime stretches. State persists between visits because it's all in the DB.

**Phase progress dots on plan page:**
Small colored indicator dots under each day's title on the plan page — visible without opening the Day Hub:
- 🟣 Pre-stretch done
- 🔵 Workout done
- 🟢 Post-stretch done
- ⚪ Bedtime stretches done
These give a glanceable completion picture across the whole week without navigating into each day.

---

**Part C — Sidebar Restructure:**

Current Workouts dropdown (5 items): My Plan · Workout History · Exercise Library · Stretching & Mobility · Stretch Library

Proposed (4 items):
- **My Plan** — week view, day cards tap to Day Hub
- **History** — unified week-grouped history (see Part D)
- **Exercise Library** — reference, unchanged
- **Stretch Reference** — the current Stretch Library renamed and reframed as documentation (the "Stretching & Mobility" active page is retired)

The standalone `/life-hub/workouts/stretching` page is retired. All stretch session initiation flows through Day Hub phase buttons. The Stretch Library at `/life-hub/workouts/stretching/library` becomes "Stretch Reference" at a cleaner URL like `/life-hub/workouts/stretches`.

---

**Part D — Unified History (Workout + Stretch merged):**

Current history page: flat list of `workout_logs` ordered by date.

Proposed: week-grouped view where workouts and stretch sessions appear together under the week they happened, all accessible via the read-only Day Hub.

*Week group header:*
"Week of Jul 7 — 3 workouts · 8 stretch sessions · 4h 40m total"
→ Tap to expand/collapse

*Within each week group — Day cards instead of session cards:*
Each day that had any activity (workout OR stretch session) shows as a compact card:
- Day + date (e.g. "Wednesday · Jul 9")
- Day label (Pull Day / Rest Day)
- Phase completion dots (same 4-dot indicator from plan page)
- If workout: duration + HR zone summary chip
- 1-line excerpt of AI coaching response (80 chars, truncated)
- "📊 View Weekly Wrap →" link shown at week group level if a wrap exists for that week

Tapping a day card opens the **read-only Day Hub** for that date — the exact same page component in read-only mode:
- Shows what was planned vs what was actually completed
- All stretch sessions shown with timestamps
- Full AI coaching response
- Previous session data for each exercise (same data as "prev session hints" in the logger)

This means there is only ONE page design for viewing a day's training — the Day Hub — whether you're looking at today, yesterday, or a session from 6 weeks ago. No separate "history detail" page to build or maintain.

---

**Part E — Weekly Completion Tracking:**

No streak for workouts currently. Add a weekly completion picture visible on both the plan page (top of page, current week) and the history page (per week group):

`Phases completed this week: 7 / 16` — broken down as:
- Pre-workout: 2/4 planned workout days
- Workouts: 3/4 planned workout days
- Post-workout: 1/4 planned workout days
- Bedtime: 3/7 nights

This data feeds coach_memory (Edge Function can see phase completion patterns over time) and the Daily Brief (can note "you've completed 3 of 4 planned workouts but only 1 post-workout stretch session — post-stretch is where today's plan has the biggest gap").

---

**Part F — Coaching Feedback Notification:**

Current problem: AI coaching response is generated async (up to 8s) after workout finish. User typically leaves the completion screen before it's ready and never reads it.

Fix: when the user opens the Day Hub for a day that has a `workout_logs` entry but `coaching_feedback_read_at` is null, show a badge on the AI Coaching Review panel header: "💬 New feedback". The panel auto-expands on first visit if unread. This naturally pulls the user back to read it without requiring push notifications for this specific case.

---

**"Why this today?" generation strategy — decided:**
Generate at workout plan creation time, not on-demand. When `generate-plan/route.js` calls Claude, the prompt asks for context notes per exercise alongside the sets/reps, stored in the plan JSONB as `context_note` on each exercise object. This is free (same generation call), instantly available in the Day Hub with no extra API call, and can reference the specific split structure ("Romanian deadlifts are on pull day because they share the same hip-hinge motor pattern as your rows — training them together builds that posterior chain as a unit"). Older plans without `context_note` fields show nothing in that slot — no fallback needed, just empty. Users naturally regenerate plans when they change goals or equipment.

**Bedtime phase completion — decided:**
Do not use a time-of-day heuristic ("logged_at after 8pm"). Instead, add a `context` TEXT field to `stretch_logs` (e.g. `'bedtime'`, `'pre_workout'`, `'post_workout'`, `'standalone'`). The "Start Bedtime Stretches" button on the Day Hub passes `context=bedtime` when navigating to the stretch flow, and the stretch flow sets it on the log row. Then completion detection is exact: `stretch_logs` entry with `context='bedtime'` for today = Phase 4 done. This requires a DB migration (add `context` column to `stretch_logs`) and updating the stretch log POST route and flow entry points.

**PRs move to Exercise Library — decided:**
The PR section currently on the history page (heaviest working set per exercise ever) moves to the Exercise Library as a per-exercise detail. When a user taps an exercise card in the library, the detail modal shows a "Your PR" section: heaviest working set ever + date it was set. This is a better UX — you look up an exercise, you immediately see your history with it. The history page doesn't need a flat PR list once this is in place; the week-grouped Day Hub view is richer context anyway.
- Requires: `workout_log_sets` query filtered to `set_type='working'`, grouped by `exercise_name`, returning `MAX(weight_lbs)` + the date of that set
- No new DB columns needed — all data is in `workout_log_sets` already

**Build order:**
1. Add `context` column to `stretch_logs` (DB migration) + update POST route
2. Add dates to plan page + remove inline expand (day card taps navigate to Day Hub URL)
3. Build Day Hub page — active mode, phases with static content (no "Why this?" AI yet, just layout + completion indicators using new `context` field)
4. Wire all "Start X" buttons to existing stretch/workout flows with pre-selection params + context values
5. Update `generate-plan/route.js` prompt to include `context_note` per exercise; surface in Day Hub Phase 2 cards
6. Add AI coaching review panel + unread badge (add `coaching_feedback_read_at` column to `workout_logs`)
7. Build rest day Day Hub variant
8. Revamp history page to week-grouped Day cards with read-only Day Hub links; remove flat PR section
9. Move PRs to Exercise Library detail modal (query workout_log_sets for max working set per exercise)
10. Retire standalone stretching page, rename Stretch Library to Stretch Reference, update sidebar
11. Add weekly completion tracking bar to plan page and history week groups

---

**21. Micronutrient Daily Awareness — Contextual, Not Just Visible** — 💬 Discussed

**Current problem:** Micros are tracked and visible on the nutrition page, but there's no daily signal telling the user what's notable or what it means. The user has to know what to look for. The sodium → water goal adjustment was a positive moment because it was reactive and contextual — *that's* the standard every micro callout should meet.

*A. Daily micro standout card on the nutrition page:*
2–3 curated callouts, not a full breakdown. Prioritized by: (1) anything over 150% DV, (2) anything under 20% DV by late afternoon, (3) anything absent for 3+ consecutive days. Each callout is one sentence, specific, and says what it means:
> *"Sodium is 210% DV today — your water target has adjusted upward to compensate."*
> *"Iron is at 12% by 5pm — you have spinach tonight which helps; pair it with something acidic (lemon, tomato) to roughly double absorption."*
> *"Vitamin D has been absent 5 days in a row — no dietary sources or supplement coverage."*

*B. Reactive pairing callouts in meal insight:*
When a logged meal is high in a specific micro that pairs well or conflicts with another, the post-meal insight (Feature A) mentions it:
> *"That meal pushes your sodium to 140% for the day — worth a glass of water with it."*
> *"Good iron in that meal — if you're having coffee or tea with it, try to wait 30 minutes, tannins block iron absorption significantly."*

*C. Streak/pattern micro alerts (the high-value ones):*
- Vitamin D absent 5+ days → notable callout in daily brief, not just a bar on the nutrition page
- Omega-3 near zero for 2+ weeks → connect to any joint soreness in check-in notes
- Magnesium consistently low → connect to sleep quality data if correlation exists
- These connections are what make the app feel like a coach instead of a spreadsheet

*D. Daily brief must include one micro standout when the story is real:*
Not every day — only when something is genuinely notable or has a cross-feature connection. *"Your magnesium has averaged 22% of target for the week, and your sleep scores this week are running 15 points below last month's average — these two can be connected for some people."*

---

**22. The Teaching Philosophy — Contextual Education as a Core Feature** — 💬 Discussed

The stated goal of the app is to teach users about themselves. This means education should be contextual (triggered by relevant data, not encyclopedic browsing) and specific (not "here's what omega-3 does" but "your omega-3 has been near zero for 12 days and your joint complaints have increased — these are connected").

**The "ℹ Learn" touchpoint pattern:**
Any data point with non-obvious meaning gets a small ℹ tap target that opens a 150-word inline education card. These are static copy, written once, triggered by context — not AI-generated. Examples:

- Sleep score 52 → ℹ: *"Most of last night was light sleep — your brain cycled through stages but didn't spend enough time in deep (SWS) or REM. Deep sleep is when your body releases growth hormone and consolidates physical recovery. REM is when your brain processes emotion and consolidates memory. A score in the 50s typically means you got the duration but not the quality — you'll feel rested-ish but not sharp."*
- Measurements going up while weight goes down → ℹ: *"This is body recomposition — your fat-free mass (muscle, bone, glycogen, water) is increasing while fat is decreasing. The scale treats both the same. Measurements going up in your arms and chest while your waist stays flat or shrinks is one of the most positive signals the data can show."*
- Stretch recommendation before bed → ℹ: *"Static stretching at night activates your parasympathetic nervous system ('rest and digest'), lowering cortisol and heart rate. The slow breathing during held stretches directly signals your nervous system to downshift. People who stretch 10–15 min before sleep typically fall asleep faster and spend more time in deep sleep."*
- Omega-3 callout → ℹ: *"Omega-3 fatty acids (EPA/DHA) are incorporated into cell membranes throughout your body, including joint tissue and the brain. Without regular dietary or supplemental sources, inflammatory responses in joints and recovery from exercise both slow down. Most people get almost none from food unless they eat fatty fish 2–3x per week."*

**Rule for this app:** Every number or recommendation that requires domain knowledge to understand should have a ℹ available. This turns data from intimidating into educational. The user who just wants to know their calories can ignore the ℹ chips. The user who wants to actually learn sees them everywhere and gets smarter over time.

**Existing infrastructure to expand:**
- Sleep Tracker education cards already exist (collapsible Deep/REM/Light/Awake explainers) — this is the right pattern, extend it everywhere
- Nutrient Encyclopedia already has AI-generated profiles — those are the long-form versions; the ℹ cards are the short contextual versions
- Body metrics page already has BMI disclaimer — same ℹ pattern

---

### 💬 App Personality Layer — 📋 Fully Specced

**Philosophy:** The app should feel like a coach who's paying attention, not a chatbot that reacts to every tap. Personality lives in three places: post-meal micro-insights, daily brief windows (already specced), and a global check-in pop-up. No blocking modals, no commentary on every food item — batched and context-aware.

---

#### Feature A — Post-Meal Micro-Insight (Haiku call after closing a meal slot)

**When it fires:** After the user finishes logging to a meal slot and closes the modal or navigates back. NOT after every individual food item. Only fires if the meal slot has ≥ 2 items OR total calories for the slot > 200 (single coffee doesn't warrant commentary).

**API route:** `POST /api/nutrition/meal-insight` — Haiku, short prompt, < $0.001/call. Rate-limited (max 6/day via `api_rate_limits`). Uses `getUser()` + `is_disabled` check.

**What it receives:**
```json
{
  "meal_slot": "lunch",
  "foods_logged": ["Chicken breast 6oz", "Brown rice 1 cup", "Broccoli 1 cup"],
  "logged_time": "12:30",
  "current_time": "15:00",
  "backfill_minutes": 150,
  "slot_calories": 620,
  "slot_protein_g": 52,
  "day_totals_so_far": { "calories": 1050, "protein": 74, "carbs": 110, "fat": 32, "water_oz": 24 },
  "calorie_target": 2400,
  "protein_target": 160,
  "is_catchup_session": true
}
```

**`backfill_minutes` calculation:**
```js
const loggedAt = new Date(`${date}T${logged_time}:00`)
const diffMin = (Date.now() - loggedAt) / 60000
// > 120 = backfill, < 30 = real-time, between = neutral
```

**`is_catchup_session` detection:** If the user logs 2+ different meal slots within the same 10-minute window in this session, flag as catch-up. Tracked client-side in session state.

**Haiku system prompt key instruction:**
- If `backfill_minutes > 120`: use past tense, reflective framing. Do NOT say "great start to your morning" if it's 3pm and the meal was at 7am. Reference it as something that already happened.
- If `backfill_minutes < 30`: use present/forward-looking framing. Tips about what's coming next.
- If `is_catchup_session`: acknowledge they're catching up ("looks like you're logging your day retroactively — here's where things stand...").
- Max 2 sentences. Be specific — name the actual foods. Don't be generic.
- Reference what's ahead (dinner still to come?) or what's already done. Connect to their actual goal (deficit, surplus, protein focus).

**UI:** Dismissible toast banner sliding up from the bottom of the nutrition page — NOT a modal. 4 seconds auto-dismiss, or user taps × to close early. No persistent storage needed (it's ephemeral commentary, not a cached insight).

**Example outputs by context:**

*Backfill, 3pm, logging breakfast (logged_time 7am):*
> "Solid breakfast — eggs and toast gave you a strong protein start for the morning. You're at 1,050 calories for the day so far, which leaves good room for dinner."

*Real-time, 7am:*
> "Good morning fuel. That much protein at breakfast typically holds you 4–5 hours — no mid-morning crash if you stay hydrated."

*Catch-up session, 6pm, logging both breakfast and lunch at once:*
> "Looks like you're catching up on today's log — breakfast and lunch together put you at 1,050 calories and 74g protein. Protein's running a bit low for midday, so leaning heavier at dinner helps close that gap."

*Backfill, 8pm, logging lunch that was low-protein:*
> "Your lunch was mostly carb-forward — 12g protein for a full meal is on the lighter side. You've still got dinner, so a protein-heavy close to the day evens things out."

*On track, real-time dinner:*
> "That dinner puts you right at your calorie target and 148 of 160g protein — essentially a complete day. Whatever you have for a snack won't move the needle much."

---

#### Feature B — Two Daily Check-Ins with AI Micro-Response

**Current state:** Check-in is a buried card at the bottom of the Life Hub overview. Users miss it, and a single morning rating misses the full picture — someone tired at 3:30am from cut sleep may feel completely different by 10am after food and caffeine.

**New behavior:** Two bottom-sheet pop-ups per day — morning and afternoon — each tied to the user's personal `wake_time`. Each fires once per window per day, across any Life Hub page, 30 seconds after the user opens the app within that window.

**Two windows:**
- Morning: appears within 60 minutes of `wake_time` (e.g. user at 3:30am → morning pop-up triggers between 3:30–4:30am)
- Afternoon: appears at `wake_time + 7hrs` (e.g. user → afternoon triggers around 10:30am)
- LocalStorage tracking: `checkin_morning_YYYY-MM-DD` and `checkin_afternoon_YYYY-MM-DD` — separate keys so one doesn't block the other

**DB change (backward compatible, no migration of existing data):**
Keep current columns (`energy_level`, `mood_level`, `note`) as morning values. Add:
```sql
alter table daily_checkins add column afternoon_energy smallint;
alter table daily_checkins add column afternoon_mood smallint;
alter table daily_checkins add column afternoon_note text;
```

**Scale: 1–5 numeric, not emoji.**
Five tap buttons labeled 1 through 5. Anchor labels at each end: `1 — Low` and `5 — High`. Selected button fills with the Life Hub Overview accent color (purple). Professional, fast, takes 5 seconds. Afternoon check-in has a subtle framing line: *"How are you feeling now vs this morning?"* — orients the comparison without making it complicated.

**Design (bottom-sheet, not full overlay):**
- Slides up ~40% of screen height from the bottom
- Semi-transparent dark overlay on content above (not fully blocked)
- Title: "Morning Check-In" or "Afternoon Check-In" with today's date
- Energy row: 5 tap buttons labeled 1–5, label "Energy"
- Mood row: 5 tap buttons labeled 1–5, label "Mood"
- Optional one-line text input for a note
- Two buttons: "Save" (purple) + "Skip" (grey, dismisses for the day)
- After Save: inputs fade, brief loading pulse (1–2 seconds while Haiku runs), AI response appears in the same sheet, sheet auto-closes after 4 seconds or user taps to dismiss

**Implementation:** Lives in `LifeHubLayout` (`src/app/life-hub/layout.js`). Two separate `useEffect`s with `setTimeout` — one for each window. State managed in layout so it persists across page navigations within Life Hub.

**AI micro-response after submission:**
API route: `POST /api/checkin/insight` — Haiku, < $0.001/call. Rate-limited (2/day via `api_rate_limits` — one per window). Uses `getUser()` + `is_disabled` check.

What it receives:
```json
{
  "window": "morning",
  "energy_rating": 2,
  "mood_rating": 3,
  "note": "woke up mid sleep cycle",
  "sleep_score": 48,
  "deep_sleep_min": 14,
  "rem_sleep_min": 42,
  "yesterday_workout": true,
  "today_calories_so_far": 0,
  "today_caffeine_mg": 0,
  "today_steps": 200,
  "rolling_7day_morning_avg": 3.1,
  "rolling_7day_afternoon_avg": 4.2
}
```

Haiku system prompt rules:
- Always cite at least one specific data point — never generic ("sounds good!")
- If rating matches data predictions → validate and briefly explain the physiological mechanism
- If rating contrasts with data → acknowledge with curiosity ("your sleep data would have predicted a 2–3, but you're at 4 — the body surprises you sometimes")
- 2 sentences maximum, conversational and warm
- If 7-day rolling avg is available, contextualize: "this is above/below your usual"
- Never medical advice framing

Example responses:

*Morning 2/5, sleep score 48:*
> "That tracks — your sleep score last night was 48, which means most of it was light sleep without much deep recovery. Afternoons tend to run 1–2 points higher for you once food and movement kick in."

*Morning 4/5, sleep score 81:*
> "A 4 makes sense — you got solid deep sleep last night, and that's when your body does its real repair work. That kind of sleep tends to show up as a strong first half of the day."

*Morning 4/5, sleep score 52 (contrast case):*
> "A 4 on that sleep is actually above your recent trend — your data would have predicted a 2–3 today. Whatever you did yesterday seems to be paying off."

*Afternoon 3/5 after a midday workout, morning was 4/5:*
> "A slight dip from this morning makes sense — your body is in recovery mode after that workout. Protein and water in the next couple hours tends to close that gap."

*Afternoon 5/5 after rating 2/5 morning:*
> "Nice turnaround from a 2 this morning — going from a 2 to a 5 in one day usually means the grogginess cleared after food and movement hit. That's a strong bounce-back pattern."

**How briefs use both check-ins:**
- Afternoon brief (1pm): knows morning rating + trajectory, can say "you were at 2 this morning after short sleep — based on your steps and caffeine timing, you're probably tracking higher now"
- Evening brief (7pm): knows both — "morning 2, afternoon 4 — that's a classic bounce-back day for you"
- Weekly Wrap: morning vs afternoon avg by day — can surface patterns like "your mornings averaged 2.8 this week but afternoons averaged 4.1 — strongest correlation is days you hit 8k+ steps"

---

#### Feature C — Catch-Up Session Detection (client-side, no API)

**The pattern:** Track which meal slots have been logged in the current browser session and at what time. If 2+ slots are logged within 10 minutes of each other, set `is_catchup_session = true` in session state. Pass this flag to the meal-insight API call.

**Why it matters:** Changes the entire framing of the insight. Without it, logging breakfast at 6pm and lunch at 6pm would generate "great morning start" commentary that feels completely wrong. With it: "looks like you're catching up on your day — here's where things stand."

**Client-side state in `nutrition/page.js`:**
```js
const recentSlotLogs = useRef([]) // { slot, timestamp }
// On each log: push { slot, timestamp: Date.now() }
// Before meal-insight call: check if last 2 entries are < 10min apart AND different slots
const isBackfilling = recentSlotLogs.current.filter(
  e => Date.now() - e.timestamp < 600000
).length >= 2
```

---

#### Feature D — Workout Suggestions Button + Today's Exercise Overrides — 💬 Discussed

Non-blocking, user-in-control system for applying check-in-informed modifications to today's workout.

**Suggestions button on workout plan page:**
Each day card (especially today's) has a small "Suggestions" button in the top-right corner. If the morning check-in flagged something relevant to today's exercises, the button shows a small orange dot. No alarm, no forced banner — quiet signal, user taps when ready.

Tap → bottom sheet slides up. Each suggestion is its own card:
```
⚠️  Overhead Press → Chest Press
"Your shoulder soreness from this morning — pressing overhead 
loads the exact area you mentioned. Chest Press hits the same 
pushing pattern without the shoulder elevation."

[ ✓ Apply ]   [ Skip ]
```
Three parts per suggestion: what's swapping, one specific sentence explaining why (references the user's actual words/data), two buttons. User can apply some and skip others in any order.

**Today override vs plan edit — critical distinction:**
Applied swaps write to a `workout_session_overrides` table (date, original_exercise, override_exercise, reason). The saved `workout_plans` record is NEVER touched. The plan looks identical tomorrow. This maintains the user's permanent plan while accommodating daily physical state — they are completely separate concerns.

**What generates the suggestions:**
The check-in micro-response (Feature B) already calls Haiku with today's exercises. The action proposals (structured JSON alongside the text response — see Feature E below) get stored in component state / sessionStorage as `today_suggestions`. The Suggestions button reads from this state — no extra API call when the user opens the suggestions sheet.

---

#### Feature E — Conversational AI with Structured Action Proposals — 💬 Discussed

**The "Keep Talking" problem — solved with context snapshots:**

*Security concern:* If every conversational turn re-fetches the user's full data from the DB and sends it to Anthropic, a motivated user could trigger hundreds of expensive API + DB calls. This is a real attack surface.

*Solution — context snapshot pattern:*
- The FIRST AI response (check-in insight, post-meal insight, post-workout coaching) does one DB fetch of all relevant data
- That data is returned to the client as a `contextSnapshot` JSON blob alongside the text response
- Every subsequent "Keep Talking" message sends: conversation history + the SAME contextSnapshot from turn 1 — NO new DB query
- DB is hit exactly once per conversation session, regardless of turn count

*Rate limits (enforced in api_rate_limits table):*
- Max 8 turns per conversation session (after that "Keep Talking" replaced with "Start a new conversation")
- Max 3 conversation sessions per day per context type (check-in, meal, post-workout)
- Worst-case cost: 3 sessions × 8 turns × Haiku ≈ a few cents. Completely bounded.

**Structured action proposals — how the AI "does things":**

Every AI response in a conversation can include a `proposed_actions` array alongside the `message` text:
```json
{
  "message": "If it's been a few days, I'd actually pull both shoulder exercises, not just the overhead. Want me to flag the other one too?",
  "proposed_actions": [
    {
      "type": "swap_exercise",
      "from_exercise": "Overhead Press",
      "to_exercise": "Chest Press",
      "day": "today",
      "display": "Swap Overhead Press → Chest Press today"
    },
    {
      "type": "add_stretch",
      "stretch_id": "sho-static-doorway-pec-stretch",
      "session_type": "pre_workout",
      "display": "Add Doorway Pec Stretch to today's pre-workout"
    }
  ]
}
```

The client renders the `message` as text, then renders each action as an inline apply-card directly below the message in the chat. **Nothing writes to the database until the user taps Apply.** The AI never acts autonomously — it only proposes. This is the tool-use pattern applied to a chat interface.

**Inline stretch cards in conversation:**
When a proposed action has `type: "add_stretch"`, the client looks up the stretch by ID in `stretches.js` (static local data, no extra API call) and renders a compact card inline in the chat:
```
╔══════════════════════════════════╗
║ 🧘 Doorway Pec Stretch           ║
║ Static · Chest & Shoulders · 30s ║
║ Stand in a doorway, forearm on   ║
║ the frame, lean forward.         ║
║ [ + Add to Pre-Workout Today ]   ║
╚══════════════════════════════════╝
```
Tapping "Add" fires POST to `/api/workouts/stretch-log` or adds to `recommended_today` local state that surfaces on the Stretching page as **"AI-Recommended for Today"** at the top of the page. Stretches ALWAYS stay separate from workout exercise cards — they live on the Stretching page regardless of which conversation surface recommended them.

**Conversation signal → coach memory bridge:**
When a conversation session ends (user closes, hits turn limit, navigates away), a lightweight POST to `/api/coach-memory/from-conversation` records structured signals:
- Did the user apply all suggested swaps? (trust signal)
- Did the user push back? What did they say? (preference/constraint signal)
- Which body parts were mentioned? (physical concern tracking)
- Any temporal patterns stated? ("I always feel like this on Mondays")
These feed the weekly Edge Function alongside raw log data, so conversations actively train the coach over time — they're not just ephemeral exchanges.

**Applicable conversation surfaces:**
- Morning/afternoon check-in micro-response (Feature B)
- Post-meal insight (Feature A)
- Post-workout coaching response (Feature 16)
- All three use the same context snapshot + structured action proposal pattern

---

### 🔔 Push Notifications + App Personality — 📋 Fully Specced

#### Key Architecture Decisions Locked In (do not re-litigate)

**pg_cron is Supabase-native, not Vercel.** It runs inside Supabase's PostgreSQL extension (`pg_cron`) and schedules Supabase Edge Functions via SQL. Nothing Vercel is needed. Vercel cron would only matter if the scheduled work needed to run Next.js server code — this work (fetch Google Health → analyze → push notification) has no dependency on Next.js.

**500,000 invocations/month is the free tier Edge Function limit.** This is NOT a notification limit. 3 briefs/day × 30 days = 90 invocations/month. Even with 3 push notifications/day = 180 invocations. Free tier is effectively unlimited for single-user personal use.

**The 3-notification-per-day cap is a UX decision, not a platform limit.** It's enforced by the `push_notification_log` table (UNIQUE on `user_id + date + window`). The platform would allow far more. The cap exists to prevent the app from becoming annoying. It can be raised to any number by changing the business logic in the Edge Function — there is no Supabase pricing tier involved.

**Supabase free → paid upgrade is never needed for notifications.** The free tier supports unlimited push notifications technically. The only reason to upgrade Supabase would be for more database storage, more API requests, or branch environments — not for notification frequency.

**Three-brief system uses `window` column on `daily_briefs` table.** UNIQUE changes from `(user_id, date)` to `(user_id, date, window)`. Each window (`morning`/`afternoon`/`evening`) is generated independently by its own pg_cron schedule. The app shows all three that exist for today + yesterday's evening as fallback context.

**Brief timing is personalized per user, not hardcoded globally.** Storing `wake_time TIME` and `bedtime TIME` in `goals_profiles` (or `user_preferences` table) means brief windows are derived from the user's personal schedule: morning = wake_time, afternoon = wake_time + 6hrs, evening = bedtime - 2hrs. pg_cron fires hourly; the Edge Function checks if "right now" is within 15 minutes of each user's personal window before generating. A user who wakes at 3:30am gets their morning brief at 3:30am. A user who wakes at 9am gets theirs at 9am.

**The early-riser / 4am scenario resolved:**
- User opens app at 3:30am: if wake_time is set to 3:30, morning brief generates immediately. If no wake_time set, show yesterday's evening brief + "Morning brief generates at your set wake time" placeholder.
- User opens app at 10pm: all three today briefs exist (generated at their personal morning/afternoon/evening times). Show as a chronological day story, newest (evening) expanded by default.
- pg_cron fires regardless of whether the user opened the app — briefs are generated on schedule, app visit just reads from cache.

**Notification cap is configurable with no platform cost.** Default 3/day (one per window). Can be raised to 5, 8, or any number by changing the integer check in the Edge Function. No Supabase pricing tier involved. Smart suppression (don't fire if all signals look good) keeps it from feeling spammy regardless of the cap number.

**Data freshness: Edge Function does a live Google Health sync before generating content.** It does NOT read from the stale Supabase cache. Replicates the token refresh + API fetch + cache write logic from `sync/route.js`, then reads the now-current tables. Notification about "10,000 steps" will be based on actual current Google Health data, not whatever was cached from the last app visit.

**Load time improvement from pre-generated briefs:** Yes — significantly. Today's overview page currently calls Claude on first daily load (blocks render while waiting for AI). With pg_cron pre-generating at 8am/1pm/7pm, the page load is a DB read (< 100ms) instead of a Claude call (2–4 seconds). The only case where Claude is called on-load is if the user visits before the scheduled window has fired (e.g. 6am before the 8am morning brief). The existing fallback logic handles this gracefully (shows yesterday's brief until today's generates).

**The current Daily Brief does NOT do intraday exercise detection.** It reads yesterday's total step count from `health_steps_hourly` and daily HR summary from `health_heart_rate_daily`. It does not cross-correlate steps + HR by time window. To detect "exercise at 2pm," the brief needs to query both `health_heart_rate_intraday` (hourly) and `health_steps_hourly` (hourly) and find windows where both spiked simultaneously (e.g. HR avg > resting + 30 AND steps in that hour > 800). This is the "intraday exercise detection" upgrade planned below.

#### Smart Brief Design — What Makes Each Window Different

Each window gets a different system prompt focus, different data emphasis, and different tone:

**Morning (8am) — Reflective + Forward**
Data: last night's sleep (sleep_score, onset_minutes, deep_min, REM_min, awake_count), yesterday's total activity (steps, workout logged), yesterday's nutrition summary, today's supplement timing recommendations.
Tone: calm, orienting. Tell the story of recovery. Connect sleep quality to expected energy today. If sleep was poor, acknowledge it and give one concrete tip (protein breakfast, avoid caffeine after 2pm). If sleep was great, set an optimistic pace. Mention one thing to watch for today based on yesterday's pattern.
Example smart point: "Your deep sleep was only 18 minutes last night (target: 60–90). That usually shows up as slower reaction time and stronger sugar cravings by afternoon — a high-protein breakfast reduces both."

**Afternoon (1pm) — Momentum + Course Correction**
Data: today's steps so far, today's food log (calories, protein, water), today's HR intraday data (was there a workout?), energy check-in if logged.
Tone: direct, actionable. You have half a day's data — use it. Identify the one biggest gap (protein low? hydration behind? steps at 800?) and give one specific action. If things are on track, acknowledge it briefly and set up the evening.
Example smart point: "You're at 6,200 steps and 1,100 calories at 1pm. Pace is good. Protein is at 68g against a 160g target — that's the one thing to close before tonight. A Greek yogurt + chicken at dinner puts you within 20g."

**Evening (7pm) — Summative + Recovery Setup**
Data: full day's food log, total steps, workout logged (with HR zones if available), sleep score from last night for context, water total.
Tone: closing the loop. Celebrate what went well. Name the one thing that slipped without judgment. Set up sleep: what to eat (or not eat), when to stop caffeine (based on what they logged), when to stop screens if sleep was poor last night.
Example smart point: "Solid day — you hit your protein goal and 9,200 steps. You had 180mg caffeine at 4pm. If last night's 22-minute sleep onset is a pattern, cutting off caffeine by 2pm tomorrow could make a difference."

#### Intraday Exercise Detection (upgrade to add to brief generation)
Query `health_heart_rate_intraday` + `health_steps_hourly` for the same user/date. Find hours where:
- `health_heart_rate_intraday.avg_bpm` > (resting_bpm + 30) AND
- `health_steps_hourly.steps` > 600 in that same hour

If 2+ consecutive hours match → high confidence exercise window. Inject into AI brief context: "User appears to have exercised from [startHour] to [endHour] based on step+HR correlation." Claude then references this confidently instead of hedging with "if you worked out."

If HR spike but no step spike → stationary elevated HR (could be stress, illness, strength training). Brief notes: "Your HR was elevated from X–Y without significant steps — that could be a strength workout, stress, or heat."

#### What Else to Add (additional ideas from session)
- **Notification tap-through:** tapping a morning brief notification opens the Life Hub overview directly to the brief panel (already handled by `data.url` in the push payload)
- **Brief "last updated" timestamp:** small grey label under each brief showing when it generated — helps user understand if afternoon brief reflects a noon sync vs a 12:59pm sync
- **Manual brief regeneration:** "🔄 Refresh" button on each brief card that calls the POST endpoint on demand (same logic as today's single daily brief) — useful on days when a lot happened after the scheduled window
- **Smart notification suppression for quiet hours:** Edge Function checks current time in user's local timezone against `bedtime` field. If send time falls within sleep window, defer to next brief window.
- **Frequent Google Health data sync (no notification):** separate pg_cron job every 2 hours that does token refresh + Google Health fetch + cache write only — no brief, no notification. Keeps step/HR tables fresh for all other features (recovery score, brief generation, notification rules) regardless of app visit recency.

### 📅 Weekly Wrap — ✅ Built (Phase L)

**Overview**
Real push notifications delivered to the user's phone lock screen (iOS Safari + Android Chrome) using the Web Push API + Supabase Edge Functions + pg_cron. No Vercel paid plan required. No cron jobs on Vercel. Works even when the app is closed.

---

#### The Core Data Freshness Problem (and the solution)

The user's concern is valid: if a notification fires at 7pm saying "you've only taken 2,000 steps" when the actual count is 10,000, the notification is worse than useless — it destroys trust. This happens because the Google Health data in Supabase is only as fresh as the last app visit.

**Solution:** The Supabase Edge Function that sends notifications does NOT read from the stale cache. It runs a live refresh first:
1. Reads the user's tokens from `google_health_tokens`
2. Refreshes the access token if expired (same logic as `refreshTokenIfNeeded` in `googleHealth.js`)
3. Calls Google Health API directly to fetch fresh steps, HR, sleep for today
4. Writes fresh data to the hourly/daily cache tables
5. THEN reads the now-current data and generates the notification

This means notification data is always live at send time, regardless of whether the user has opened the app. The Edge Function essentially replaces the app's role as the sync trigger — it becomes the scheduled sync that also sends a notification as a side effect.

---

#### Architecture: All Six Pieces

**Piece 1 — VAPID Keys (generated once, stored as secrets)**
- Run `npx web-push generate-vapid-keys` locally (one-time)
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` → Vercel env var (all environments — safe to be public, it's a signing key, not a secret)
- `VAPID_PRIVATE_KEY` → Vercel env var (secret) + Supabase Edge Function secret
- `VAPID_SUBJECT` → `mailto:sethproper40@yahoo.com`
- These never rotate unless the subscription system is rebuilt. Store them somewhere safe (password manager).

**Piece 2 — `push_subscriptions` DB table**
```sql
create table push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  endpoint text not null,         -- push service URL (browser-generated)
  p256dh text not null,           -- client public key (browser-generated)
  auth_key text not null,         -- auth secret (browser-generated)
  user_agent text,                -- for debugging (e.g. "Chrome/Android")
  created_at timestamptz default now(),
  unique(user_id, endpoint)       -- one subscription per browser/device
);
alter table push_subscriptions enable row level security;
-- Users can manage their own subscriptions
create policy "user manages own subscriptions" on push_subscriptions
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
```
Note: a user can have MULTIPLE subscriptions if they've granted permission on multiple devices/browsers. The Edge Function sends to ALL of them.

**Piece 3 — `/api/push/subscribe` Vercel route**
- `POST` — receives `{ endpoint, keys: { p256dh, auth }, userAgent }`
- Auth-gated with `getUser()` — only authenticated users can register
- Upserts to `push_subscriptions` (onConflict: user_id + endpoint)
- `DELETE` — removes the subscription for the current device (called when user revokes permission in Settings)
- No `is_disabled` check needed — this is not an AI route and doesn't cost money to run

**Piece 4 — Permission UI in Settings**
- A "Notifications" section in Settings page
- On first render: check `Notification.permission` — if 'default', show "Enable Notifications" button; if 'granted', show "Notifications enabled ✓" + "Disable" button; if 'denied', show "Notifications blocked in browser — tap the lock icon in your address bar to re-enable"
- On "Enable": call `Notification.requestPermission()`, then if granted, call `navigator.serviceWorker.ready` → `registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: NEXT_PUBLIC_VAPID_PUBLIC_KEY })`, then POST the subscription object to `/api/push/subscribe`
- On "Disable": call DELETE on `/api/push/subscribe`, then `registration.pushManager.getSubscription()` → `subscription.unsubscribe()`
- The permission prompt only appears once ever on each device — after that, the browser remembers the choice

**Piece 5 — Service Worker push handler (`public/sw.js`)**
The service worker already exists (PWA). Add a `push` event listener:
```js
self.addEventListener('push', (event) => {
  const data = event.data?.json() ?? {}
  event.waitUntil(
    self.registration.showNotification(data.title ?? 'Life Hub', {
      body: data.body,
      icon: '/icons/icon-192.png',
      badge: '/icons/badge-72.png',
      data: { url: data.url ?? '/life-hub' },
      tag: data.tag ?? 'lifehub-update',   // replaces previous notification with same tag
      renotify: false,                      // don't vibrate if replacing same tag
    })
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(list => {
      const url = event.notification.data?.url ?? '/life-hub'
      const match = list.find(c => c.url.includes(location.origin))
      if (match) { match.focus(); match.navigate(url) }
      else clients.openWindow(url)
    })
  )
})
```
Security note: `tag` deduplication means if 3 pm and 7 pm notifications both use `tag: 'nutrition-nudge'`, the 7 pm one silently replaces the 3 pm one on the lock screen — no notification spam.

**Piece 6 — Supabase Edge Function (`supabase/functions/daily-push/index.ts`)**
This is the brain. Called by pg_cron on a schedule (e.g. 8am, 1pm, 7pm EST daily).

High-level logic per scheduled window:
```
1. Load all push_subscriptions rows (service role read)
2. For each user:
   a. Load their google_health_tokens row
   b. Refresh access token if expired (call oauth2.googleapis.com/token)
   c. Update access_token + expires_at in DB
   d. Fetch fresh data from Google Health API:
      - steps (today's civil date)
      - heart rate (today)
      - sleep (last night)
   e. Write fresh data to health_steps_hourly / health_heart_rate_daily / health_sleep_sessions
   f. Load their food_log_entries for today (calories, protein, water from food entries)
   g. Load their water_logs for today
   h. Load their goals_profiles (step goal, calorie target, protein target, water goal)
   i. Load their workout_logs for today (did they work out?)
   j. Load their daily_checkins for today (energy level)
   k. Determine which notification window this is (morning/midday/evening)
   l. Apply rule-based logic to pick a notification message
   m. Call web-push library with the user's subscription endpoint
3. Mark sent in a `push_notification_log` table (prevents duplicates if function runs twice)
```

**Notification logic per window:**

*8am — Morning Brief Notification:*
- Sleep < 6hrs → "You got [X] hrs of sleep. Energy may be lower today — stay ahead of it with a protein-heavy breakfast."
- Sleep ≥ 7.5hrs → "Solid [X] hrs of sleep. Good recovery base today."
- Yesterday steps > 10k → "You hit [X] steps yesterday. Good baseline — see if you can match it today."
- Default → "Morning. Let's see what today looks like."

*1pm — Midday Check:*
- Steps < 2000 by 1pm → "Only [X] steps so far today. A 10-min walk after lunch gets you to 3,000 easily."
- No food logged + it's 1pm → "No food logged yet. Even if you're not tracking strictly, a quick log helps the app give you better insights."
- Water < 32oz → "You're at [X]oz of water at 1pm. Dehydration at this point causes the classic afternoon energy dip — drink 16oz now."
- Calorie deficit > 800 by 1pm → "You're running a big deficit early. That 3–4pm crash you might feel is usually hunger in disguise."

*7pm — Evening Summary:*
- Steps > 10k → "You hit [X] steps today. That's about [X] calories burned from movement alone."
- Steps < 5k + workout logged → "Low step count but you had a workout. Movement quality over quantity — you're good."
- Protein < 80% of target + calorie goal hit → "Close to your calorie target but protein is at [X]g — [target]g is the goal. A quick protein source before bed protects muscle overnight."
- All goals hit → "Great day — steps, food, and water all on track. Recovery is tonight's job now."
- No food logged all day → "Looks like today wasn't a tracking day. No problem — even logging tomorrow's breakfast gets the streak going."

---

#### Security Design

**What could go wrong and how it's prevented:**

| Threat | Mitigation |
|--------|-----------|
| Someone intercepts your push subscription endpoint and sends fake notifications | Web Push spec encrypts all payloads end-to-end using ECDH — only your browser's private key can decrypt them. Even if someone has your endpoint URL, they can't send a notification without the VAPID private key. |
| VAPID private key leaks | Stored only in Vercel env vars (secret) and Supabase Edge Function secrets — never in code, never in git. Rotatable by generating new keys and re-subscribing. |
| Someone calls the Edge Function directly to spam notifications | The function is invoked by pg_cron only (internal Supabase call). If you add an HTTP trigger, gate it with a shared secret header checked inside the function. |
| Edge Function reads other users' tokens | Function uses service role but is coded to only read the token for the user_id it's processing. Logic is auditable. |
| `push_subscriptions` table exposed | RLS enabled — users can only see their own subscriptions. Edge Function uses service role but only touches the subscription of the user it's currently processing. |
| Notification content leaks health data if phone is shared | Web Push payloads are encrypted in transit. On the lock screen, iOS/Android show the notification body — this is the same as any health app. User can disable lock screen notification previews in phone settings if needed. |
| Token refresh inside Edge Function exposes client secret | `GOOGLE_HEALTH_CLIENT_SECRET` stored as Supabase secret (encrypted at rest, injected at runtime, never visible in logs). Same security model as Vercel env vars. |
| `push_notification_log` bypassed — sends duplicate notifications | Table stores `(user_id, date, window)` unique constraint. Function checks before sending, inserts after. If the insert fails (duplicate), the notification was already sent — no retry. |

**What the Edge Function can and cannot do:**
- ✅ Can read all user health data (service role)
- ✅ Can call Google Health API with stored tokens
- ✅ Can send Web Push notifications
- ✅ Can write to health cache tables
- ❌ Cannot call Claude/Anthropic API (would cost money per notification, on a schedule = uncontrolled spend). Notification content is rule-based, not AI-generated.
- ❌ Cannot access Vercel env vars (they're separate from Supabase secrets — VAPID private key needs to be stored in BOTH Vercel AND Supabase secrets)

**Rate limits and cost:**
- pg_cron fires the Edge Function 3× per day
- Each Edge Function invocation does 1 Google Health refresh + 1 web-push send per user
- Single user = trivially cheap. If the app ever gets other users, the rate limiting is 3 notification windows/day/user (enforced by the push_notification_log table)

---

#### Build Order (sequential — each step testable before the next)

**Step 1 — Generate VAPID keys + add to env**
- Run `npx web-push generate-vapid-keys` locally
- Add `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` to Vercel (all environments)
- Add `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `GOOGLE_HEALTH_CLIENT_ID`, `GOOGLE_HEALTH_CLIENT_SECRET` to Supabase Edge Function secrets
- Commit nothing — no code changes needed for this step

**Step 2 — DB migration**
- Create `push_subscriptions` table with RLS (see schema above)
- Create `push_notification_log` table: `(id, user_id, sent_at, window, title, body)` + unique on `(user_id, date(sent_at), window)`

**Step 3 — `/api/push/subscribe` route + Settings UI**
- POST: receives subscription object, upserts to `push_subscriptions`
- DELETE: removes subscription for current device
- Settings page: "Notifications" card with permission state management

**Step 4 — Service worker push handler**
- Add push + notificationclick listeners to `public/sw.js`
- Test: use browser DevTools → Application → Service Workers → "Push" button to send a test push

**Step 5 — Supabase Edge Function (rule-based, no Claude)**
- `supabase/functions/daily-push/index.ts`
- Implements the full logic: token refresh → Google Health fetch → cache write → rule evaluation → web-push send
- Test by invoking manually via Supabase dashboard

**Step 6 — pg_cron schedule**
- SQL migration: `select cron.schedule('morning-push', '0 12 * * *', ...)` etc. (UTC times — 12:00 UTC = 8am EST, 17:00 UTC = 1pm EST, 23:00 UTC = 7pm EST)
- DST handling: use America/New_York tz conversion in the Edge Function, not in the cron schedule

**Step 7 — Test end-to-end**
- Grant notification permission in Settings
- Manually invoke the Edge Function
- Verify notification appears on phone lock screen
- Verify tapping it opens the app to the right page

---

## Vercel Deployment — When Ready

**Steps:**
1. Connect GitHub repo to Vercel (Import Project → select `cert-study-app`)
2. Set framework preset to **Next.js**
3. Add all environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `ANTHROPIC_API_KEY` (secret, never public)
   - `OWNER_PIN_HASH` (SHA-256 hex hash of owner PIN)
   - `SUPABASE_SERVICE_ROLE_KEY` (from Supabase → Settings → API → service_role)
   - `GOOGLE_HEALTH_CLIENT_ID`
   - `GOOGLE_HEALTH_CLIENT_SECRET`
   - `NEXT_PUBLIC_SITE_URL` (the Vercel production URL)
4. Deploy and verify all features work on the live URL
5. Update Google OAuth redirect URIs in Google Cloud Console to include the Vercel URL

**Post-deploy Supabase config (requires live URL):**
- Auth → URL Configuration → add `https://yourdomain.com/update-password` to Redirect URLs
- Auth → URL Configuration → set Site URL to Vercel production URL

**Features that must be tested on Vercel (cannot test locally):**
- `/update-password` — password reset email flow
- Google Health OAuth — full connect/disconnect
- Owner admin "Send Password Reset" — sends real email

**Features that must be built AFTER Vercel deploy:**
- Vercel Cron Job (health auto-sync) — Vercel-only, configured in `vercel.json`
- PWA conversion — service workers require HTTPS ✅ Built

---

## Performance Fix Notes

These are the precise, line-level fixes for every issue found in the Phase 57 performance audit. Safe quick wins were applied in Phase 57. The remaining items (nutrition/page.js split) are documented here for Phase 58+.

### APPLIED in Phase 57 (Safe Quick Wins)

**Fix A — heart-rate/page.js: Throttle SVG hover + binary search**
- File: `src/app/life-hub/health/heart-rate/page.js`
- Problem: `handleSvgMouseMove` fires on every mouse move event (up to 60×/sec), runs an O(n) linear scan through up to 1,440 `chartPoints`.
- Fix applied:
  - Added `lastMoveTime` ref; skip handler if < 50ms since last run (throttle)
  - Pre-sort `chartPoints` is already done; binary search replaces linear scan
  - All derived SVG values (`avgPath`, `bandPath`, `yTicks`, `xOf`, `yOf`, chart coordinates) wrapped in `useMemo` keyed on `[chartPoints, yMin, yMax]`
  - `useMemo` also applied to `allBpm/allMin/allMax` arrays, `dataMin/dataMax/yMin/yMax`, `wStartX/wEndX`

**Fix B — life-hub/page.js: Memoize Recovery Score calculation**
- File: `src/app/life-hub/page.js`
- Problem: Recovery score calc (sleep/hydration/protein/energy/workout/HRV/stretch) runs every render inside a `useEffect`, stored in state — not a render-path issue but the entire 40-line block runs synchronously.
- Fix applied:
  - The calc already runs inside `useEffect` (on load) so it only runs once per data fetch — no memoization needed in render path. Audit finding was a false alarm for this specific file.

**Fix C — workouts/log/page.js: SELECT specific columns (not SELECT *) on exercise prefetch**
- File: `src/app/life-hub/workouts/log/page.js`, line 353
- Problem: `.select('*')` fetches all exercise columns including large `instructions` array and `gif_url` when only name is needed for the prefetch map; individual `fetchExerciseDetail` calls also use `SELECT *`.
- Fix applied:
  - Line 353: changed to `.select('id, name, body_part, equipment, target, secondary_muscles, instructions, gif_url')`
  - Line 378: kept `select('*')` (individual detail fetch — needs all fields for modal)

**Fix D — measurements/page.js: Memoize WeightChart path calculations**
- File: `src/app/life-hub/goals/measurements/page.js`
- Problem: `WeightChart` is a plain function called in render — `rawPath` and `avgPath` are string computations that run on every parent re-render (e.g. when delete confirm modal opens/closes).
- Fix applied:
  - Converted `WeightChart` from a plain function to a proper React component (`function WeightChart({ history })`) so it receives props and can use hooks
  - Added `useMemo` for `pts`, `vals`, `avgVals`, `rawPath`, `avgPath` inside the component

**Fix E — nutrition/page.js: Move DIETARY_RULES and getDietaryWarnings to module level**
- File: `src/app/life-hub/nutrition/page.js`
- Problem: `DIETARY_RULES` and `getDietaryWarnings` are already defined at module level (lines 1219–1248) outside the component — no change needed. Audit finding was correct that they should be there, and they are.

**Fix F — nutrition/page.js: Memoize SavedFoodsTab myFoods filtering (5-pass → 1-pass)**
- File: `src/app/life-hub/nutrition/page.js`, `SavedFoodsTab` component (around line 1474)
- Problem: `myFoods` is filtered 5 separate times (pinned, unpinned, loggedToday, loggedThisWeek, loggedOlder, neverLogged) on every render with 5 separate `.filter()` passes.
- Fix applied: Replaced 5 separate `.filter()` calls with a single `useMemo` pass that builds all 5 arrays in one loop.

**Fix G — daily-brief/route.js: Build supplement keyword index once**
- File: `src/app/api/life-hub/daily-brief/route.js`, lines 172–189
- Problem: `suppList.filter(s => suppHasKw(s, 'iron'))` etc. — 4 separate `.filter()` scans over the same array. Each invokes `suppHasKw` which itself loops over `Object.keys(s.nutrients)`. O(n×m) per filter, called 4 times.
- Fix applied: Single pass builds a `Set`-based index per keyword before the filter calls, then lookups are O(1).

**Fix H — heart-rate/page.js: Don't load both 5-min and hourly if 5-min has data**
- The API already returns both from `/api/health/heart-rate` in one call. Client picks `useFiveMin = fiveMin.length > 0`. Both datasets are always held in memory simultaneously.
- Fix applied: Conditional early discard — after `setData`, if `fiveMin.length > 0`, clear the `intraday` array from state to free memory. No additional network call needed.

### DEFERRED — Phase 58 (Nutrition Page Split)

**Fix I — nutrition/page.js: Split 2,748-line file into separate component files**
- This is the root cause of mobile OOM on the nutrition page.
- Current state: Everything — SearchModal (lines 97–441), AddFoodModal (lines 442–1117), EditFoodModal (lines 1118–1217), SavedFoodsTab (lines 1441–1697), MealBuilderModal (lines 1698–2000+) — is all in one 2,748-line client component.
- Plan:
  1. Create `src/components/nutrition/SearchModal.js` — extract lines 97–441
  2. Create `src/components/nutrition/EditFoodModal.js` — extract lines 1118–1217
  3. Create `src/components/nutrition/SavedFoodsTab.js` — extract lines 1441–1697
  4. Create `src/components/nutrition/MealBuilderModal.js` — extract lines 1698–2000+
  5. Wrap each with `React.lazy()` + `<Suspense>` so they're code-split and only load when opened
  6. Each extracted file imports only what it needs (Supabase client, MEAL_NUTRITION_KEYS, getDietaryWarnings)
- Risk: High — shared state (logModal, editModal, mealBuilderOpen, etc.) must be lifted or passed as props. Needs careful prop threading. Plan for a dedicated session.

**Fix J — life-hub/page.js: Consolidate 20 parallel Supabase queries**
- Current: 20 simultaneous queries in Promise.all on every page load
- Plan: Group related queries — health tables (steps/HR/sleep) can be deferred until after first paint; goals/checkins/workouts are critical path. Split into 2 waves: critical (8 queries) load first, secondary (12 queries) load after render.
- Risk: Medium — requires restructuring the useEffect and state initialization order.

---

---

### 📱 Health Sync & Wearable Parity Plan 💬 Discussed

**Session context (2026-07-09):** Discussed closing the gap between our health tracking and what Google Health / Bevel do natively. The fundamental constraint is that we use the Google Health REST API (server-to-server), not native Health Connect (Android OS) or HealthKit (iOS). This means we can never fully match real-time reads, but we can get very close on freshness and we can surpass them on insight depth since we have nutrition, workouts, sleep, and study data together in one place.

**The seven gaps and fixes, in priority order:**

---

**Gap 1 — Resting HR and HRV always show dashes (BROKEN, fix first)**
- Root cause: the field names we guess at in `sync/route.js` and `background-health-sync/index.ts` when parsing Google's API response for `daily-resting-heart-rate` and `daily-heart-rate-variability` data types have never matched the actual response structure
- Debug output `_debugRestingHR` and `_debugHRV` was added to the POST `/api/health/sync` response — need user to hit Refresh on Health page, open network tab, find the POST response, and share the raw `_debugRestingHR` and `_debugHRV` fields
- Once actual field names are confirmed, fix the parsing in both `src/app/api/health/sync/route.js` AND `supabase/functions/background-health-sync/index.ts` in the same commit (they must stay in sync)
- Status: ⏳ Blocked on user sharing debug response

---

**Gap 2 — Steps overwrite bug (causes count regression)**
- Root cause: `health_steps_hourly` upsert uses `onConflict: 'user_id,date,hour'` which blindly replaces existing step counts with whatever the current sync returns. If a sync has partial data for an hour (e.g., Edge Function's 3-hour lookback catches a partially-complete hour, or pagination cuts off early), the lower incoming value overwrites the correct higher value already in the DB.
- Real example: User had ~12k steps correctly stored. Background sync ran with a 3-hour window and returned partial data for some hours. Upsert replaced good values with lower ones. Total dropped to 8,761.
- Fix: Replace the upsert logic with a Postgres function `upsert_steps_hourly(user_id, date, hour, steps)` that uses `INSERT ... ON CONFLICT DO UPDATE SET steps = GREATEST(EXCLUDED.steps, health_steps_hourly.steps)` — always keeps the higher value
- Must fix in both `src/app/api/health/sync/route.js` AND `supabase/functions/background-health-sync/index.ts`
- DB migration needed: create the `upsert_steps_hourly` RPC function
- Status: ✅ Built — migration `upsert_steps_hourly_greatest` applied; both sync routes now use RPC with GREATEST

---

**Gap 3 — Sync lag (2 hours background, 15 min on health page open)**
- Already improved this session: health pages now force sync on open (2-min cooldown), hub page fires background sync before user reaches Life Hub
- Remaining gap: background cron still runs every 2 hours. Changing to every 15 min is free (2,880 invocations/month vs 500k free tier limit) and would mean data is never more than 15 min stale even without opening the app
- Fix: update pg_cron schedule from `0 */2 * * *` to `*/15 * * * *`
- Status: 💬 Discussed, not yet built

---

**Gap 4 — "Last synced X min ago" transparency indicator**
- Health pages currently show a small "Last synced HH:MM" timestamp but it's easy to miss
- Better: a subtle chip on each health card reading "Synced 4 min ago" or "Synced 23 min ago" in green/yellow/red based on staleness (< 5min = green, 5–30min = yellow, > 30min = red)
- This makes staleness feel intentional rather than broken — users know what they're looking at
- Status: 💬 Discussed

---

**Gap 5 — Depth: 7-day and 30-day trends (currently only show today)**
- We already have weeks of data in `health_heart_rate_daily` and `health_sleep_sessions` — we just don't show it
- What to add:
  - HR page: 30-day resting HR trend line (already partially there — extend to 30 days, add annotation for 7-day avg)
  - Sleep page: 14-day sleep duration bar chart + bedtime consistency scatter (how variable your sleep/wake times are — Bevel charges for this)
  - Steps page: 30-day daily total bars alongside the existing 7-day view
- Status: 💬 Discussed

---

**Gap 6 — Sleep consistency score**
- Bevel's most-talked-about feature: measures how consistent your bedtime and wake time are over 14 days, separate from sleep duration or quality
- Formula: take stddev of bedtime minutes and stddev of wake minutes across 14 days; low stddev = high consistency score
- Display as a 0–100 score alongside Sleep Score on the Sleep page, with a "what this means" InfoChip
- Data source: `health_sleep_sessions.start_time` and `end_time` — we already have this
- No new table needed, computed on the fly
- Status: 💬 Discussed

---

**Gap 7 — Weekly AI health insight (where we beat both apps)**
- Neither Google Health nor Bevel connects your health metrics to your nutrition, workouts, and life context. We can.
- Once or twice a week, Claude looks at: HRV trend (improving/declining), sleep quality trend, workout load (sets × reps volume), calorie vs target consistency, hydration, and stress signals (check-in energy scores) and returns a 3-sentence "what your body is telling you this week" paragraph
- Displayed as a card on the Health Overview page — similar to the Daily Brief card but health-specific and weekly-refreshing
- Rate limited: 2/week. Cached in a new `health_insights` table (user_id, week_start, insight_text, generated_at)
- This is our genuine differentiator — no standalone health app has your food logs, supplement stack, workout sets, and study schedule to cross-reference
- Status: 💬 Discussed

---

**Native app consideration (discussed same session):**
- Converting to a native app (Expo/React Native) would close all sync gaps permanently via Health Connect/HealthKit direct reads
- Cost delta vs current: only new cost is Apple Developer Program ($99/yr) + optional Expo EAS ($29/mo). Backend (Supabase + Anthropic) unchanged
- Security changes: XSS eliminated (no DOM), but new risks: app binary reverse engineering, deep link hijacking (use expo-secure-store + proper scheme handling), unencrypted AsyncStorage (use expo-secure-store for tokens)
- Build effort estimate: 4–8 weeks — backend is done, it's purely UI port + native bridge work
- Decision: not now, but the architecture already supports it cleanly when ready

---

**Build order for the health parity plan:**
1. Fix resting HR/HRV field names (blocked on debug data from user) 
2. ✅ Fix steps overwrite bug (GREATEST upsert via RPC)
3. Drop background cron to 15 min
4. Add staleness chips to health cards
5. Add 30-day trend views
6. Add sleep consistency score
7. Add weekly AI health insight

---

### 🎨 UI/UX Overhaul — Full Audit (2026-07-09)

Full top-to-bottom audit comparing against Apple Health, Google Health, Fitbit, and Bevel. Every item below is a confirmed finding. Items are grouped by area and ranked within each group by impact. Status tags apply to each item independently.

---

#### Life Hub Landing — Restructure (HIGH PRIORITY)

**Problem:** The Life Hub home has 6 distinct stacked zones before the user reaches anything interactive. Current order: status pills → 3 Daily Brief cards → Recovery Score → 2×2 section cards → Check-in. The check-in — the most interactive element, the thing that feeds all other data — is buried at the bottom after ~800px of content. The Recovery Score, arguably the most valuable number we generate, is a collapsed card buried after three brief cards.

Every competitor anchors their home to one visual hero: Apple = activity rings, Fitbit = ring + calorie ring, Google = three big data cards, Bevel = recovery score ring. You see the most important thing within 2 seconds. We make you scroll to find anything interactive.

**Duplication issue:** The status pills (top) and the 2×2 section cards (middle) show the same four data points — calories, workout, steps/health, water/weight — twice before the user reaches the check-in.

**Proposed new order:**
```
1. Recovery Score RING — hero, full-width, centered, colored by score
   Three component chips below it: Sleep / Hydration / Protein (the top 3 by weight)
   "Expand breakdown" link opens the current detailed view

2. Check-in (energy + mood) — immediately below the ring
   These belong together: the ring is the output, the check-in is the input.
   Compact form: two rating rows + optional note + Save button, no heatmap visible yet

3. Today's Quick Stats — one slim row: Calories · Steps · Water · Workout
   Each is a tappable chip linking to the relevant sub-page
   Replaces BOTH the current status pills and the 2×2 section cards

4. Daily Brief — ONE card with three tabs (☀️ Morning / 🌤️ Afternoon / 🌙 Evening)
   Active window tab highlighted, inactive tabs visible but muted
   Content loads in place when tab is tapped — no separate cards, no stacked headers
   Collapsed by default (shows first 2 lines), expand to read full

5. 28-Day Heatmap — below the brief, collapsible
   Shows check-in history at a glance

6. Section nav cards — at the very bottom, for navigation only
   Simplified: just label + section color + arrow, no duplicate data
```

This mirrors the Bevel mental model: *here's your score* → *here's the input that affects it* → *here's the rest of your day*.

**Status: 📋 Fully Specced**

---

#### Recovery Score — Visual Redesign (HIGH PRIORITY)

**Problem:** The current presentation is a 42px number left-aligned, mini 28px bar charts right-aligned, everything in one cramped row. The collapsed state doesn't communicate the importance of the score. Users who never expand it are missing the most valuable output the app generates.

**Bevel comparison:** Full-width colored ring with score centered inside. Single sentence label below ("Well Recovered / Low Recovery"). Component chips in a row below that. The ring IS the visual anchor of their entire home screen.

**Proposed redesign:**
- SVG circle progress ring, full-width card (~200px diameter)
- Score number centered inside ring (56px, bold), colored by health tier
- Tier label below score inside ring ("Well Recovered")
- Four component chips in a 2×2 grid below the ring: Sleep (X/25) · Hydration (X/20) · Protein (X/20) · Energy (X/15)
- HRV and Stretching chips appear below if data exists
- Each chip: icon + label + pts + small progress bar
- "What's driving this?" expand button at bottom → opens the current detailed breakdown (that content is already excellent, just hidden)
- The collapsed state (ring + chips) replaces the current cramped number+bars header
- Card color: ring stroke color bleeds into card background at 5% opacity, making the entire card feel colored by your health status

**Status: 📋 Fully Specced**

---

#### Daily Brief — Tab-Based Single Card (HIGH PRIORITY)

**Problem:** Three separate collapsible cards (Morning, Afternoon, Evening) are always visible simultaneously as card headers. This means three stacked card header rows before the user sees a data point. The morning card is always present even when empty (shows placeholder text). When all three have content, there are three "Read more" chevrons before anything else on the page.

**Fix:** One card. Three tabs at the top of the card: `☀️ Morning` | `🌤️ Afternoon` | `🌙 Evening`. Active tab is highlighted with the brief's color (purple/yellow/indigo). Inactive tabs that have content show a green dot. Tapping a tab swaps the content in place.

- Morning tab always visible and active by default (existing behavior)
- Afternoon tab shown grayed if no check-in done yet; tapping shows "Complete a check-in to generate your afternoon insight"
- Evening tab shown grayed before 6pm; after 6pm shows "Generating..." state then content
- If a tab has no content and isn't the current window, it's dimmed but still tappable
- Card is collapsed by default — shows first 2 lines of text + "Read more"
- One card, one design, no stacked headers

**Status: 📋 Fully Specced**

---

#### Mobile Bottom Tab Bar (HIGH PRIORITY)

**Problem:** On mobile, the sidebar is a slide-out from a hamburger button fixed at top-left. The top-left corner is the hardest-to-reach part of a phone screen for right-handed users. Every major health app (Apple Health, Google Health, Fitbit, Bevel) uses a bottom tab bar on mobile because thumbs reach the bottom, not the top-left.

Additionally: the Life Hub sidebar currently has ALL navigation nested inside dropdowns. On mobile, opening the hamburger, finding the right dropdown, tapping it open, then tapping a link is 4 interactions. A bottom tab bar + drill-down is always 2: tap section → tap sub-page.

**Proposed bottom tab bar (mobile only, ≤768px):**
```
[ Overview ] [ Health ] [ Nutrition ] [ Workouts ] [ Goals ]
```
- 5 tabs, each with section color when active, `var(--text-secondary)` when inactive
- Icon above label (use simple emoji or SVG)
- Active tab has color fill underline or pill
- Tapping a tab navigates to the section root page
- Sub-pages still exist via links within each section
- Desktop keeps the current sidebar — this is mobile-only
- The hamburger button is removed on mobile entirely

**Files affected:** `src/components/LifeHubSidebar.js` (new MobileBottomNav component), `src/app/life-hub/layout.js` (conditionally render bottom nav instead of sidebar on mobile)

**Status: 📋 Fully Specced**

---

#### Sidebar Bottom Scroll Bug (CONFIRMED USER-REPORTED BUG)

**Problem:** On both Study Hub and Life Hub sidebars, items near the bottom (Settings link, account avatar) are cut off and can't be clicked. The sidebar hits the bottom of the viewport and the user can't scroll it further.

**Root cause:** The sidebar `aside` has `min-height: 100vh` and `overflowY: auto`. On short screens (or when the browser's address bar is expanded on mobile), `100vh` is taller than the visible area, causing the bottom items to render below the visible fold. The `auto` overflow means the sidebar should scroll — but on mobile Safari and some Chrome configurations, the scroll container doesn't get focus and the user can't scroll it.

**Fix:**
- Change sidebar height from `min-height: 100vh` to `height: 100dvh` (dynamic viewport height — adjusts for mobile browser chrome automatically)
- Add `overflow-y: auto` and `-webkit-overflow-scrolling: touch` for iOS Safari
- Test at iPhone SE viewport (375×667) and with browser address bar visible

**Affects:** `src/components/LifeHubSidebar.js` and `src/components/StudyHubSidebar.js`

**Status: 📋 Fully Specced**

---

#### Study Hub Mobile — Everything Too Small (CONFIRMED USER-REPORTED BUG)

**Problem:** On mobile, the Study Hub pages (cert guide, test taking, study mode, etc.) render at desktop scale. Text is tiny, buttons are hard to tap, layouts don't reflow. Specifically:
- Test questions: question text wraps but answer choices become very narrow
- Cert Guide: 5-tab navigation doesn't fit on mobile; tabs wrap or overflow
- Domain Trend charts: SVG charts render at desktop width compressed into mobile screen
- Reference sheets: tables with 4+ columns become unreadable
- The floating reference panel and floating chat bubble compete with content on small screens

**What needs to happen:**
- All test-taking pages need a mobile-first pass: larger tap targets (min 44px height), question text at 15-16px minimum, answer options full-width with more padding
- Cert Guide tabs need to scroll horizontally on mobile (`overflow-x: auto`, `white-space: nowrap`)
- SVG charts (DomainTrend, ScoreChart) need `viewBox` + `width: 100%` responsive treatment
- Reference sheet tables need `overflow-x: auto` wrapper with horizontal scroll
- FloatingChat and FloatingReferencePanel need mobile-specific positioning (avoid overlapping content)
- Bottom padding on test pages to prevent fixed buttons overlapping last answer choice

**Status: 💬 Discussed, needs full mobile audit pass per page**

---

#### Study Hub Overview — Too Sparse (HIGH PRIORITY)

**Problem:** The Study Hub overview page shows only the `DailyStreak` component (a 30-question streak tracker and 28-day heatmap). That's it. There's no answer to "what should I study today?" — the user has to already know where to go.

Compare to Bevel's training home: your last session, your next recommended session, your current streak. Three things. You immediately know what to do.

**Proposed Study Hub overview page layout:**
```
1. Greeting + recommended action (dynamic)
   "Your CCNA domain 4 accuracy is 48% — weakest area. Practice it today?"
   [→ Practice Domain 4] button

2. Cert predicted scores — all 3 certs in one row
   CCNA: 74% | Net+: 68% | Sec+: —
   Progress bars colored by cert. Same data currently shown on hub picker page.

3. Daily Streak + heatmap (existing DailyStreak component, keep as-is)

4. Quick actions row
   [Take a Test] [Study Mode] [Review Wrong Answers] [Flashcards]
   Four buttons, 2×2 grid on mobile

5. Recent activity (last 3 test sessions)
   Score + cert + mode + date. Quick sense of momentum.
```

**Status: 📋 Fully Specced**

---

#### Breadcrumb Navigation on Sub-Pages (MEDIUM PRIORITY)

**Problem:** On sub-pages like `/life-hub/health/steps`, `/life-hub/workouts/history`, `/life-hub/nutrition/encyclopedia`, there is no breadcrumb or back link. The only way to navigate back to the section root is to open the sidebar and find the link. This adds 2-3 extra interactions for every back-navigation on mobile.

**Fix:** Add a breadcrumb row at the top of every sub-page, above the page H1. Format: `← Health Overview` or `Health / Step Tracker`. This is a 2-line change per page (import Link, add one div above the h1).

**Pattern:**
```jsx
<div style={{ marginBottom: '12px' }}>
  <Link href="/life-hub/health" style={{ fontSize: '13px', color: 'var(--text-secondary)', textDecoration: 'none' }}>
    ← Health Overview
  </Link>
</div>
```

**Pages that need this:**
- `/life-hub/health/steps`, `/life-hub/health/heart-rate`, `/life-hub/health/sleep`
- `/life-hub/workouts/history`, `/life-hub/workouts/exercises`, `/life-hub/workouts/stretches`, `/life-hub/workouts/day/[dayIndex]`
- `/life-hub/nutrition/add-food`, `/life-hub/nutrition/log-manual`, `/life-hub/nutrition/encyclopedia`, `/life-hub/nutrition/meal-plan`
- `/life-hub/goals/measurements`, `/life-hub/goals/supplements`, `/life-hub/goals/setup`
- `/study-hub/ccna`, `/study-hub/network-plus`, `/study-hub/security-plus` (→ back to Study Hub)
- `/study-hub/labs/[setId]/[labId]` (→ back to lab set)

**Status: 📋 Fully Specced**

---

#### Check-In Rating Buttons — Mobile Tap Targets (MEDIUM PRIORITY)

**Problem:** The energy/mood rating row renders 5 buttons at `flex: 1` width. On mobile (375px wide) each button is ~62px wide with a sublabel inside at `font-size: 10px`. The sublabels ("Exhausted", "Energized") are unreadable and the tap targets are borderline — Apple's minimum recommended tap target is 44×44px.

**Fix:**
- Move the active sublabel ABOVE the rating row, not inside each button
- The label updates as the user taps (shows the label for the selected value)
- Each button becomes just a number with color background on select — no text inside
- On desktop this stays the same; on mobile the sublabel row disappears and the dynamic label above replaces it

**Pattern (mobile):**
```
Energy — [Energized ✓]   ← dynamic label updates on tap
[1] [2] [3] [4] [5]      ← larger, number-only buttons
```

**Status: 📋 Fully Specced**

---

#### Left-Border Card Pattern — Visual Monotony (MEDIUM PRIORITY)

**Problem:** Every single card in Life Hub uses `borderLeft: 3px solid ${color}`. Status pills, section cards, brief cards, recovery score, check-in card — identical pattern. When everything uses the same visual language, nothing stands out. The eye has no anchor.

**Bevel/Apple approach:** Differentiation through card TYPE:
- Hero cards: filled background tint, large typography
- Data cards: clean white/surface, no borders, subtle shadow
- Action cards: filled color button-like appearance
- Info cards: plain text panel, minimal border

**Proposed card hierarchy:**
- Recovery Score: filled ring card (hero — breaks the pattern entirely)
- Check-in: inset background (slightly different from surface), input-like feeling
- Daily Brief: plain text card, thin full border (not just left), feels like a document
- Status pills: keep left-border, these are navigation elements not data displays
- Section summary cards: remove, replaced by quick stats row

**Status: 💬 Discussed — can be implemented progressively per component**

---

#### Real Exam Crash — Test Generation (CONFIRMED USER-REPORTED BUG)

**Problem:** User attempted to generate a Real Exam for CCNA and it crashed during generation. Real Exam mode requires 120 questions (matches actual CCNA exam count). This is the same class of issue as the template batch crash — large question counts cause the Anthropic API response to truncate or time out before completing.

**Investigation needed:**
- Check `/api/generate-questions/route.js` — does it have a timeout?
- Real Exam generates questions in one API call or multiple? If one call, 120 questions is almost certainly too large for a single response
- Check if the crash is a timeout, a JSON parse error (truncated response), or a 504 from Vercel (10s default serverless timeout)
- The fix pattern from templates: break into batches of 5, use parallel calls, merge results

**Fix approach (after investigation):**
- For Real Exam mode, generate questions in parallel batches (e.g., 6 batches of 20)
- Each batch targets specific domains proportional to exam weight
- Merge + shuffle after all batches resolve
- If any batch fails, retry that batch before surfacing an error
- Add a loading state on the test page that shows progress: "Generating questions... (60/120)"

**Status: 💬 Discussed, needs investigation before spec**

---

#### Visual Hierarchy — Typography and Spacing (LOWER PRIORITY)

**Problem:** Our cards have `padding: 16-24px` with `gap: 10-14px` between cards — tightly packed. Bevel uses 32px+ gaps between sections. The breathing room is what makes their UI feel premium.

**Typography contrast gap:** Hero numbers should be significantly larger than secondary text. Current biggest type is Recovery Score at 42px but it's surrounded by 11-20px text — the contrast ratio isn't dramatic enough. Apple/Bevel use 56-72px for hero numbers.

**Specific fixes:**
- Section gaps on Life Hub landing: increase from `marginBottom: 20px` to `marginBottom: 32px`
- Recovery Score number in ring: 56px
- Section card hero text: increase from 22px to 28px
- Status pill values: increase from 20px to 24px
- Increase sidebar link padding from `7px 12px` to `9px 12px` for better tap targets

**Status: 💬 Discussed — low-risk, can apply during any other page touch**

---

#### Things We Do Better Than All Four Competitors (Keep These)

These are genuine differentiators — don't lose them in any redesign:

1. **AI coaching context depth** — Daily Brief reads 10+ tables before writing. Bevel's AI is generic. Google/Apple have no AI prose.
2. **Cross-domain correlation** — "Low energy followed a calorie deficit" is unique to us. No competitor surfaces this.
3. **Check-in context awareness** — Adapting energy/mood labels after leg day, calorie deficit, or low sleep is more sophisticated than anything in Bevel or Google Health.
4. **Recovery Score breakdown** — The expanded breakdown with per-component tips is more educational than Bevel. They show the score; we explain it.
5. **Nutrition depth** — 38 micronutrients, AI encyclopedia, dietary warnings, TDEE calibration. Fitbit nutrition is a calorie counter. Apple shows macros.
6. **Study integration** — Unique. No health app has this. The correlation between study performance and health habits is a genuine product moat.
7. **The micro-insight after check-in** — "Your last 3 low-energy days all followed a calorie deficit" — this is a feature no competitor has.

---

#### Test Page Mobile — Header Row Overflow (CONFIRMED BUG)

**Problem:** The test page header row (`src/app/study-hub/test/page.js`) contains: cert label + template progress bar + question navigation dots + timer + Pause button — all in a single flex row. On mobile (375px), this row collapses to unreadable. The question nav dots (`maxWidth: 220px` flex-wrap) spill over other content. The Pause button gets pushed off screen. The timer overlaps with the cert label.

**Fix:**
- Mobile: stack header into two rows
  - Row 1: cert label (left) + timer (center) + Pause button (right)
  - Row 2: question nav dots in a horizontally scrollable strip (`overflow-x: auto`)
- Template progress bar only shows on desktop; remove from mobile entirely (redundant with question count chip)
- Nav dots on mobile: smaller (12px × 12px), more spacing-efficient, scroll horizontally rather than wrapping

**Files:** `src/app/study-hub/test/page.js`

**Status: 📋 Specced**

---

#### Test Page — Trainer Chat Panel Mobile Width (CONFIRMED BUG)

**Problem:** The `ChatPanel` component in `src/app/study-hub/test/page.js` is `width: 320px, minWidth: 320px`. On an iPhone (375px viewport), this panel takes up 85% of the screen width, covering the question and answer choices behind it. There's no way to see the question text while the chat is open.

**Fix:**
- On mobile (≤768px): render ChatPanel as a bottom sheet instead of a side panel
- Bottom sheet: `position: fixed; bottom: 0; left: 0; right: 0; height: 60vh; border-radius: 14px 14px 0 0; z-index: 900`
- A drag handle at the top allows expanding to full height
- The 💬 button that opens it stays where it is (bottom-right)
- Desktop keeps the current side panel behavior unchanged

**Files:** `src/app/study-hub/test/page.js` — `ChatPanel` component

**Status: 📋 Specced**

---

#### Cert Guide — Tab Navigation Overflow on Mobile

**Problem:** `src/app/study-hub/cert-guide/page.js` renders 5 tabs: `['Overview', 'Overlap', 'Exam Details', 'Career & Value', 'Study Roadmap']`. These are displayed as a flex row with no overflow behavior. On mobile the tabs are likely wrapping to two rows (awkward) or getting clipped. "Career & Value" and "Study Roadmap" are long labels.

**Fix:**
- Wrap tab container in `overflow-x: auto; white-space: nowrap; -webkit-overflow-scrolling: touch`
- Each tab: `display: inline-block` or `flex-shrink: 0` to prevent collapsing
- Shorter labels on mobile: "Overview" / "Overlap" / "Exam" / "Career" / "Roadmap"
- Alternatively: on mobile collapse into a `<select>` dropdown (simpler but less polished)
- A fade-out gradient on the right edge signals that the row is scrollable

**Files:** `src/app/study-hub/cert-guide/page.js`

**Status: 📋 Specced**

---

#### Study Hub Overview — Grid Layouts Break on Mobile

**Problem:** `src/app/study-hub/page.js` uses `display: grid; gridTemplateColumns: repeat(3, 1fr)` for the cert readiness cards and `repeat(4, 1fr)` for the stats row. On mobile these become three 110px columns or four 80px columns — far too narrow to be readable. No `@media` queries exist for mobile reflow.

**Fix:**
- Cert cards: `repeat(3, 1fr)` on desktop → `repeat(1, 1fr)` (single column) on ≤480px, or `repeat(2, 1fr)` on ≤768px with the third card full-width below
- Stats row: `repeat(4, 1fr)` on desktop → `repeat(2, 1fr)` on ≤600px
- Can be done with CSS variables or `@media` inside the inline `style` object, but since we use inline styles only, use the `isMobile` state pattern already established in `LifeHubSidebar.js`

**Files:** `src/app/study-hub/page.js`

**Status: 📋 Specced**

---

#### Settings Page — Tab Row Overflow on Mobile

**Problem:** `src/app/settings/page.js` has 6 tabs: `['Account', 'Notifications', 'Study', 'Data & Reset', 'Security', '⚠ Danger Zone']`. On mobile these almost certainly wrap to a second row, pushing all content down. 6 tabs is too many for a mobile tab row anyway.

**Fix (option A — horizontal scroll):** Same as Cert Guide fix — `overflow-x: auto; white-space: nowrap` on the tab container. Each tab becomes a scrollable pill.

**Fix (option B — dropdown on mobile):** Replace the 6-tab row with a `<select>` dropdown on ≤640px. The dropdown shows the active section name and a chevron. More compact but less discoverable.

**Recommendation:** Option A (scrolling pills) — more consistent with the rest of the app's visual language.

**Files:** `src/app/settings/page.js`

**Status: 📋 Specced**

---

#### Workout Log — Post-Workout Check-in Buttons (SMALL BUG)

**Problem:** The post-workout check-in modal (`PostWorkoutModal` in `src/app/life-hub/workouts/log/page.js`) shows difficulty and energy rating buttons at `flex: 1` each, five in a row. At 375px wide with `gap: 6px` and `padding: 28px 24px` on the container, each button is approximately 51px wide. The sublabels inside each button (`font-size: 9px`) are illegible — "Very Easy", "Exhausted" etc. at 9px on a 51px button is below any readable threshold.

**Fix:** Same as the check-in rating button fix — move the active label ABOVE the button row, show only the number inside each button, update the label dynamically on tap. The `DIFF_LABELS` and `ENERGY_LABELS` arrays are already defined per-value — just elevate the display to a row above.

**Files:** `src/app/life-hub/workouts/log/page.js` — `PostWorkoutModal` component (lines ~153–209)

**Status: 📋 Specced**

---

#### Workout Exercise Detail Modal — Trainer Chat on Small Screens

**Problem:** The exercise detail modal in `src/app/life-hub/workouts/log/page.js` (the `ExerciseModal` component) includes a trainer chat section at the bottom with a `maxHeight: 180px` scrollable history area. On mobile, the modal itself has no `max-height` constraint and contains: an image (220px) + exercise name + tag chips + instructions (variable) + green feel box + red do-not box + chat history + chat input. This can easily require 700-900px of scroll inside a modal that has `alignItems: center` centering it in the viewport. The result is a modal that's taller than the screen, the chat is unreachable without scrolling inside the modal.

**Fix:**
- Modal container: `maxHeight: 90vh; overflow-y: auto; -webkit-overflow-scrolling: touch`
- On mobile (≤640px): collapse the instructions by default behind a "Show instructions" toggle — most users open this to ask the trainer a question, not to read 8 steps
- Chat input should be sticky inside the modal at the bottom (`position: sticky; bottom: 0; background: var(--surface); padding: 10px 0`)

**Files:** `src/app/life-hub/workouts/log/page.js` — `ExerciseModal` component (lines ~60–151)

**Status: 📋 Specced**

---

#### Nutrition Page — Micronutrient Panel Hidden by Default

**Problem:** The micronutrient panel on `src/app/life-hub/nutrition/page.js` is collapsed by default (`microOpen` state starts `false`). This is a 38-field panel covering vitamins, minerals, and tracked micros — arguably the most valuable unique feature of our nutrition tracking. It's buried below the food log, collapsed, with a small toggle chip. Users who never discover it miss the entire encyclopedia integration, the gap report, and the DV% bars.

**Comparison:** Cronometer (our closest competitor on micronutrient depth) shows a prominent "Nutrition Targets" panel that's always visible as a sidebar. MyFitnessPal shows the micronutrient breakdown as the first card after macros.

**Fix options:**
- Open the panel by default (just change `useState(false)` → `useState(true)`)  — but this makes the page very long
- Better: move a "micronutrient snapshot" above the food log — a compact 3-column grid showing the 6 most important nutrients (Vitamin D, Iron, Calcium, Magnesium, Fiber, Protein) as colored bar chips. Clicking any chip jumps to the full micronutrient panel (or encyclopedia page for that nutrient).
- The full 38-field panel stays collapsed but now there's a visible summary above the fold

**Files:** `src/app/life-hub/nutrition/page.js`

**Status: 💬 Discussed — needs design decision on approach**

---

#### Build Order for UI/UX Overhaul

Priority order based on impact and user-reported severity:

```
PHASE A (bugs — do first):
  1. Sidebar bottom scroll bug (100vh → 100dvh) — both sidebars
  2. Real Exam crash investigation + fix
  3. Study Hub mobile text/layout pass (most-used pages first: test, cert guide)
     a. Test page header row stacking on mobile
     b. ChatPanel → bottom sheet on mobile
     c. Cert Guide tabs → horizontal scroll
     d. Study Hub page grid → responsive reflow
     e. Settings page tabs → horizontal scroll

PHASE B (Life Hub home restructure):
  4. Recovery Score ring redesign
  5. Daily Brief → single tabbed card
  6. Life Hub landing zone reorder (ring → check-in → stats → brief → heatmap → section nav)

PHASE C (navigation):
  7. Mobile bottom tab bar (Life Hub)
  8. Breadcrumbs on all sub-pages

PHASE D (polish):
  9. Check-in button tap targets on mobile (Life Hub + workout log PostWorkoutModal)
  10. Typography + spacing pass
  11. Left-border card pattern diversification
  12. Study Hub overview page with recommended action + cert scores
  13. Workout exercise modal — sticky chat input + collapsible instructions on mobile
  14. Nutrition micronutrient snapshot above the fold
```

---

### 🔍 UX/UI Audit Round 2 (2026-07-22) — New Findings
Fresh code audit of both hubs. Items below are NEW (not in the 2026-07-09 audit). Recommended build order at bottom.

1. **Exam countdown on Study Hub overview** — 💬 Discussed. `profiles.exam_dates` JSONB exists but is never shown on the overview. Add "CCNA in X days" chips to the cert readiness cards (red when <30 days, warning <60). High motivational value, small build.
2. **"Jump back in" row on Study Hub overview** — 💬 Discussed. One row surfacing: paused test (paused_tests), labs in progress (lab_progress partial sets), flashcards learning (flashcard_progress consecutive_correct > 0 but not mastered). Currently the user must remember what they were doing.
3. **Skeleton loaders on both hub landings** — 💬 Discussed. Both hubs show plain "Loading your data..." text. Replace with grey shimmer skeleton cards matching final layout to prevent layout jump and reduce perceived wait.
4. **DST date bug on Life Hub home** — 📋 Specced. `life-hub/page.js` `dateStr()` uses `Date.now() - daysBack * 86400000` — off by one on daylight-saving transition days. Fix to match the `toLocaleDateString('en-CA')` + `setDate()` pattern used in nutrition (Phase 92).
5. **Notification schedule UI in Settings** — 💬 Discussed. wake_time/bedtime only settable via 5-step Goals Setup; Settings → Notifications should show computed send times ("Morning brief: 8:00 AM — based on wake time") with inline time pickers writing to goals_profiles.
6. **PWA install banner** — 💬 Discussed. App is PWA-ready (manifest + sw.js) but never invites install. One-time dismissible banner; installed PWAs get more reliable Android push delivery.
7. **Life Hub home file size** — note: 971 lines, ~30 state vars. Split into components during the planned home restructure (don't split separately).
8. **Accessibility pass** — 💬 Discussed, LOW priority (single user). ~5 ARIA attributes app-wide; charts, rating buttons, progress rings unlabeled for screen readers; keyboard navigation untested. Fold small fixes into pages being touched anyway rather than a dedicated pass.

**Recommended order (agreed 2026-07-22, pending user confirmation):**
1. Life Hub home restructure (already specced in 2026-07-09 audit) + quick wins in same session (DST fix, skeletons, sidebar 100dvh)
2. Notification schedule UI + PWA install banner
3. Study Hub motivation layer (exam countdown + jump-back-in row)
4. Polish wave (typography, card variety, empty states, personality layer, **accessibility fixes** — add ARIA labels to rating buttons/rings/charts + keyboard nav on custom controls, folded into each page as it's touched)

---

### 🔍 Feel & Flow Audit (2026-07-22, session 2) — User-Reported + Code-Confirmed

User-reported pain points, investigated in code. Each has root cause + proposed solution.

**1. 📷 Photo food logging is UNREACHABLE (confirmed dead feature)**
- The 📷 Photo tab was built in `AddFoodModal.js` (tab exists at line ~473, full upload/analyze/review flow works, route `/api/nutrition/ai-photo-log` live).
- BUT: every "Add [slot]" button on the nutrition page navigates to `/life-hub/nutrition/add-food?slot=X` (the standalone page) — which has ONLY Favorites + Search tabs. Nothing sets `logModal` state anymore, so `AddFoodModal` never opens. The photo feature shipped, then the add-food page superseded the modal without porting the photo tab.
- **Fix:** Add a 📷 Photo tab to `add-food/page.js` (port the flow from AddFoodModal), then either delete AddFoodModal or reduce it to shared components. This also answers "how do I take pictures of food" — currently: you can't.

**2. 🍽️ Nutrition add-food flows feel like "every part has its own rules" (confirmed — 4 parallel surfaces)**
- Four different add surfaces with different tab sets, different manual-entry forms, different drink handling:
  a. `add-food/page.js` — Favorites (5 sub-tabs) + Search; no Manual tab, no Photo tab (AI estimate goes through sessionStorage → log-manual page)
  b. `AddFoodModal.js` — Favorites/Manual/Search/Photo (orphaned, unreachable)
  c. `SavedFoodsTab.js` — its own inline log flow on the nutrition page
  d. `water/page.js` — completely separate drink search/save/log flow
- **Fix (consolidation spec):** ONE canonical add surface = `add-food/page.js` with 4 tabs (⭐ Favorites | 🔍 Search | ✏️ Manual | 📷 Photo). Manual tab embeds the log-manual form inline (no sessionStorage hop). Drinks: water page quick-adds stay, but "add a drink" deep-links to add-food?slot=drink with is_drink filter preset. Delete AddFoodModal after port. Every entry point behaves identically.
- Also: nutrition page uses `window.location.href` for Add buttons (full page reload, slow) — switch to `router.push`.

**3. 🧘 Day Hub stretching feels bland + pre-check complaint**
- User does NOT want stretches pre-checked in the guided session (`ids=` mode) — reverse of what Phase 92 shipped. Change: start unchecked; check = done (consistent with non-pinned mode).
- Guided session expanded view shows how_to/common_mistakes/contraindications but NOT the `why` text (data exists in stretches.js — only Day Hub cards show it). Add why to the expanded card.
- No images/illustrations exist for any of the 38 stretches — user who doesn't know a stretch by name is lost. **Fix options:** (a) static illustration per stretch in `public/stretches/` (same pattern as exercises), (b) simple SVG stick-figure diagrams. Needs asset sourcing decision.
- No education on WHY dynamic-before / static-after / static-before-bed. The stretching page has physiological callouts, but the guided session doesn't. Add a collapsible education banner per context (pre_workout explains dynamic warm-up physiology, post_workout explains static + recovery, bedtime explains parasympathetic downshift).

**4. 📱 Mobile text still too small on study pages (partially confirmed)**
- Test page in-test view: question text is 16px (fine), but metadata row, Save/Flag buttons, template chips are all 11px; the difficulty selector row (config screen, ~line 857) is `display: flex` with NO wrap and no mobile class — 3 cards squeeze side-by-side on a phone = tiny text. Mode grid + cert grid have media rules; difficulty/question-count rows do not.
- **Fix:** mobile pass on test page config screen (stack difficulty cards, larger touch targets), bump 11px metadata to 12-13px minimum on mobile, verify per-page at 375px width. User says "certain study pages" — audit each study page at 375px: reference, cert-guide, progress, results, flashcards.
- **Rule going forward:** no font below 12px on mobile, question/answer text ≥15px.

**5. 🖼️ Exam questions lack exhibits (topology diagrams + config output) — realism gap**
- Real CCNA/Network+ exams show topology exhibits and config/CLI output blocks; our questions are plain text only. `question_templates` has no exhibit support. The `LabTopology.js` SVG renderer already exists and could render topology JSON inside test questions.
- **Fix (specced):** add optional `exhibit` JSONB column to `question_templates`: `{ type: 'topology', topology: {...LabTopology format...} }` or `{ type: 'config', text: 'R1# show ip route\n...' }` or both. Test page renders exhibit between question text and options (topology via LabTopology, config in a monospace code block). Template generator prompt updated to produce exhibit-based questions for topology-relevant domains (IP Connectivity, Network Access, etc.). Owner regenerates a batch of exhibit templates per cert.
- This is the highest-effort item but directly serves exam accuracy — the user's core goal.

**6. Additional problems found while auditing (new)**
- `window.location.href` navigation in nutrition page (full reloads where router.push belongs) — see #2.
- AddFoodModal orphaned = ~1000 lines of dead-ish code shipping in the bundle.
- Test page difficulty/question-count selectors have no mobile handling (see #4).

**Status: 💬 Discussed — priorities to be agreed with user before building.**

**DECISION (2026-07-22): Stretch images = source real photos/illustrations**, not SVG stick figures. User saw two SVG samples and found stick figures harder to picture. Sourcing ~38 license-safe, visually consistent images is the work item. Fallback: SVG diagrams for any stretch without a good photo.

---

### 🔍 Feel & Flow Audit — Session 3 Additions (2026-07-22)

**7. ⚠️ Silent data loss on food logging (BUG, high priority)**
- `add-food/page.js` `logEntry()` POSTs to `/api/nutrition/log` and navigates back to nutrition WITHOUT checking `res.ok` — zero `res.ok` checks in the whole file. If the log fails (rate limit, network blip, session expired), the user is sent back to the food log believing it saved. No error shown, entry gone.
- **Fix:** check response, show inline error + keep the user on the page with their selection intact. Same pattern-check needed on water page quick-add and supplement Mark Taken.

**8. No success feedback anywhere (app-wide pattern)**
- Only 1 file in the app has any toast-like mechanism. Logging food, saving check-ins, marking supplements = the page just changes with no confirmation moment. Combined with #7, the user can't distinguish "saved" from "silently failed."
- **Fix:** one shared `<Toast>` component (bottom-center, auto-dismiss 2s, success/error variants) used by all log/save actions. Small build, large trust payoff.

**9. Silently swallowed errors app-wide**
- 26 empty `catch {}` blocks across 14 page files — failed fetches leave sections blank with no retry or message (e.g. My Favorites list just doesn't appear). **Fix:** minimum viable: set an error state with a "Couldn't load — tap to retry" row instead of empty catch.

**10. Native browser dialogs clash with app UI**
- `alert()` in flashcards generate, workouts setup, workouts page, test page weak-domains; `window.confirm()` in StudyHubSidebar test-in-progress guard. All other confirmations use styled modals. **Fix:** replace with the app's modal/toast patterns.

**11. favTab localStorage overrides smart slot default**
- `add-food/page.js` line 36: saved `favTab` beats `smartFavDefault`, so tapping "Add drink" opens whatever sub-tab was used last instead of Drinks. **Fix:** slot-specific defaults win when slot is drink/snack; localStorage only remembers within same slot type.

**12. Back button in add-food header uses window.location.href**
- Full reload on every Back tap (plus all Add buttons, already noted in #2/#6). Convert all to router.push in the consolidation pass.

**Answers received (2026-07-22):**
1. Stretch photos: **user will source them personally** (avoiding AI generation). Checklist of all 35 stretches + target filenames (`public/stretches/<id>.jpg`) delivered to user. 5 suggested additions offered: Wrist Flexor/Extensor, Standing Glute Stretch, Knees-to-Chest, Seated Straddle, Downward Dog — awaiting user pick. NOTE: data file has 35 stretches, not 38 as older notes claimed.
2. Sidebar bottom cutoff + Real Exam crash: user will test — **⏰ REMIND USER in a future session to check both.**
3. Toast system: **CONFIRMED build item** — success toast on log/save AND visible error state when a save fails. Ship with the silent-data-loss fix (#7) in the same session.

**⏰ Standing reminders for future sessions:**
- Ask user: is the sidebar bottom cutoff still happening? Is the Real Exam crash still happening?
- Ask user: how did notification delivery behave over several days (test passed 2026-07-22 after settings change)?
- When user delivers stretch photos → build stretch image display + wire filenames by stretch id.

---

## 🗺️ MASTER PLAN (2026-07-22) — Consolidated & Code-Verified

All audit findings consolidated into build sessions, sequenced by dependency. Code assumptions verified where noted. This supersedes the scattered priority lists above — build in this order.

### Session 1 — Trust & Feedback Quick Wins ✅ BUILT (Phase 93)
Small independent fixes, all touching nutrition + stretches. No migrations.
1. **Shared `<Toast>` component** (`src/components/Toast.js`) — bottom-center, auto-dismiss ~2s, success (✓ green) + error (red, longer dismiss) variants. Context or simple event-bus so any page can fire it.
2. **Fix silent food-log data loss** — `add-food/page.js` `logEntry()` (line ~58): check `res.ok`; on failure show error toast + STAY on page with selection intact; on success show "✓ Logged" toast then navigate. (Verified: zero res.ok checks in file today.)
3. **router.push replacements** — nutrition/page.js lines 964/1020/1052, add-food back button + 3 log-manual links, DailyLogReview.js line 41, measurements page line 321. All currently `window.location.href` full reloads.
4. **favTab default precedence** — add-food line 36: when slot is drink/snack, smart default WINS over saved localStorage tab.
5. **Stretch guided-session fixes** (stretches/page.js): (a) remove pre-check — `useState(new Set())` even in pinned mode, check = done; (b) add `why` text to expanded card (data exists, currently unrendered there); (c) context education banner above list — 3 short physiology explainers keyed by context (pre_workout=dynamic warm-up raises muscle temp/nervous system, post_workout=static + recovery window, bedtime=parasympathetic downshift); (d) make ▼ expand affordance more obvious ("Details" label).
6. **Port 📷 Photo tab into add-food page** — copy photo flow from AddFoodModal (states ~line 159-215, UI ~line 811+, resize helper): file input w/ capture, preview, description field, analyze via /api/nutrition/ai-photo-log, review items, log each. Tab row becomes ⭐ Favorites | 🔍 Search | 📷 Photo.
7. **Replace native dialogs** — alert() in test/page.js:477, flashcards/page.js:76, workouts/setup:142, workouts/page.js:218 → error toast; window.confirm in StudyHubSidebar:62 → styled modal (matches pause modal pattern).
8. **DST date fix** — life-hub/page.js `dateStr()`: replace ms-subtraction with setDate + toLocaleDateString('en-CA').

### Session 2 — Nutrition Consolidation ✅ BUILT (Phase 94)
1. **add-food page = the one canonical surface**, 4 tabs: Favorites | Search | ✏️ Manual | Photo. Manual tab embeds the log-manual form inline (port from log-manual/page.js; keep AI-prefill path but drop the sessionStorage page-hop — AI estimate fills the inline form directly).
2. **Delete AddFoodModal.js** (~1000 lines, orphaned — verified unreachable: only mounted via logModal state that nothing sets). Extract any still-needed pieces (photo flow already ported; dietary warning chips come from nutritionUtils).
3. **log-manual/page.js** → keep route as thin redirect to add-food?tab=manual (bookmarks/muscle memory), or delete if unreferenced.
4. **Water page drink adds** deep-link to add-food?slot=drink (Favorites opens on Drinks sub-tab via #4 above); quick-add oz buttons stay as-is.
5. **Error retry states** — replace empty `catch {}` in nutrition surfaces (my-foods fetch etc.) with "Couldn't load — tap to retry" rows.
6. Update Parallel Implementations table in CLAUDE.md — several sync pairs die with AddFoodModal.

### Session 3 — Study Hub Mobile Text Pass ✅ BUILT (Phase 95)
1. Test page config screen: difficulty + question-count selectors stack on mobile (currently unwrapped 3-across flex, line ~857).
2. In-test view: bump 11px metadata/buttons to 12-13px; Save/Flag bigger touch targets.
3. Per-page pass: reference, cert-guide, progress, results, flashcards, bookmarks (check text scaling, grid reflow, horizontal scroll).
4. **New hard rule → CLAUDE.md UI checklist: no font below 12px on mobile; question/answer body text ≥15px.**
5. Sidebar 100dvh + -webkit-overflow-scrolling fix, both sidebars (pending user repro confirmation, but harmless to apply).

### Session 4 — Exam Exhibits (topology + config questions) ✅ BUILT (Phase 96)
1. **Migration:** `ALTER TABLE question_templates ADD COLUMN exhibit JSONB` — `{ topology: {...LabTopology format...}, config_text: 'R1# show ip route...' }`, either/both optional.
2. **fillTemplate:** apply {{variable}} substitution inside exhibit.config_text and topology labels too.
3. **Test page render:** between question text and options — topology via existing LabTopology component (verify its props: nodes/links format from lab files), config_text in monospace pre block with horizontal scroll container (mobile!).
4. **Bookmark/wrong-answer snapshots:** include exhibit in question_snapshot JSONB + render in bookmarks page + wrong-answer review.
5. **generate-templates route:** prompt upgrade — for topology-relevant domains (IP Connectivity, Network Access, Network Implementation, Security Architecture etc.) instruct Claude to produce exhibit-based questions with the topology JSON schema documented in the prompt. Owner then generates fresh batches per cert.
6. FloatingReferencePanel/chat unaffected.

## 🗺️ MASTER BUILD ROADMAP (authoritative, 2026-07-22) — BUILD IN THIS ORDER, DO NOT REORDER without updating here
This supersedes all scattered "Session N" numbering below. Detailed specs for each item live in the sections beneath this roadmap (Exam Realism Track, infra audit, gap analysis, 2026-07-09 UI audit). Cross-reference by the R#/gap# tags.

### ⚠️ GENERATION HOLD (user, 2026-07-22): User will NOT run any AI generation (flashcard decks OR question templates) until the ENTIRE realism track is built. → Front-load all pure-code work; defer every generation-dependent step (S1 decks, S3 verify RUN, S4 coverage refill, S5 purge+regen) to a final "Generation Day" at the end. Build the machinery now, pull the trigger once at the end. REORDERED build order below reflects this: start S2.

### Definition of Done — EVERY session must pass ALL of these before it's called complete:
1. `npm run build` passes clean
2. Relevant items from the REGRESSION CHECKLIST (in the infra audit section) verified — especially "legacy MC still works" after any test-page change
3. `CLAUDE.md` updated (structure/features/counts) in the SAME commit
4. `build-notes.md` updated: new Phase Log entry at top + item marked ✅ BUILT in this roadmap + removed from Future Features
5. Committed + pushed to `claude/sleepy-keller-rqiv6h` AND merged to `main` (deploy)
6. Summary to user: what was the problem, what changed, what to test
7. Any feature discussed-but-not-built this session added to Future Features before ending

### BLOCK A — Exam Content Fidelity (makes questions FEEL right; no new question formats yet)
- **S1 — Flashcard Decks** 🔄 RE-SCOPED → FUTURE PLAN (decision 2026-07-23): author flashcards as STATIC VERIFIED DATA FILES, NOT runtime generation. Rationale: flashcards are static facts (no {{placeholder}} randomization like question templates), so there's no reason to generate them — authoring in-repo gives verifiable accuracy (reviewable in git, no hallucination/fact-check needed), permanence, editability, and the data file IS the "table of what we need" (100% coverage by construction). Plan: (1) author `src/data/flashcards/<cert>.js` per cert in reviewable batches — concept cards mapped to examObjectives sub-objectives + CompTIA acronym decks (Sec+/Net+) + CCNA commands/terminology deck; each card {front, back, example}; (2) delete the 201 legacy AI cards; (3) one-time seed into flashcards table (keeps existing study UI + flashcard_progress); (4) RETIRE generate-flashcards route. NO deck/card_key migration needed (data files carry structure). Existing 201 AI cards stay studyable until replaced. Start with ONE deck as a quality sample before authoring hundreds.
- **S2 — Real Exam Mode Authenticity** ✅ BUILT (Phase 97) — FIX live bug #1 (force all domains in real mode) + bug #2 (skip spaced-rep personalization in real mode → pure official weights); add scaled-score/pass-likelihood estimate on results screen (gap #3); per-cert navigation rules incl. Cisco no-going-back for CCNA (gap #4). Makes existing Real Exam honest; no new infra.
  - **DECIDED (user, 2026-07-22):** Scaled score = show an HONEST pass-likelihood estimate, made AS ACCURATE AS POSSIBLE from available data (weighted domain accuracy vs official pass threshold, green/yellow/red readiness), NOT a fabricated exact scaled number — CompTIA/Cisco scaling formulas are proprietary/unpublished so a precise scaled score is impossible; never fake one. Accuracy levers to use: weight by official domain %, require minimum sample size per domain before showing confidence, factor in recency (recent accuracy > old), and only draw on real-exam-style questions (not easy-tier) for the estimate. Show the estimate with a plain-language confidence caveat.
  - **DECIDED (user, 2026-07-22):** Real Exam mode = NO going back, ALL certs (not just CCNA). Once you advance past a question it is locked — remove Previous button + block navigation to answered questions in real mode. Practice/Simulation keep free navigation.
- **S3 — Generation Quality Engine** ⬜ — fact-check verify pass with BEST-answer nuance (gap #5, must NOT reject correct-but-not-best distractors) + real Jaccard dedup vs all difficulties (concern #1) + rewrite difficulty guide to the locked definition (voice constant, only distractor depth changes) + confirm current exam versions SY0-701/N10-009/200-301 v1.1 (gap #6). Design verify as a second BATCHED call to avoid serverless timeout (gap #11). Generation-API only; no test-render changes.
- **S4 — Coverage Engine (R1)** ✅ BUILT (Phase 105) — `src/data/examObjectives.js` (current-version sub-objective lists, all 3 certs) + `sub_objective TEXT` column + generator targets UNCOVERED sub-objectives + coverage table UI on templates page (X/Y per domain).
  - **"EVEN / CORRECT SPACING" — the BETTER way (user asked 2026-07-22):** don't rely on the owner remembering to generate per domain. Build a coverage-aware generation orchestrator:
    1. **Coverage dashboard** per cert — grid of domain × difficulty with counts, color-coded (red = below target, green = at target), + sub-objective coverage once S4 data exists.
    2. **Weight-proportional targets, not flat-even:** the CORRECT spacing mirrors the REAL exam = proportional to official domain weights (e.g. Sec+ dom 4 = 28% → more questions than dom 1 = 12%). Target per domain = base × (domain weight). This is more authentic than flat-even. Difficulty mix per the S10 blend (mostly medium, some hard).
    3. **"Fill Gaps" button:** computes which domain×difficulty combos are below target and auto-generates the needed batches SEQUENTIALLY with a progress bar (respects the batch-size-5 limit + verify pass). One click → pool fills to correct weighted coverage. Subsumes manual per-domain generation.
  - NOTE: template variable_sets mean each template yields many varied concrete questions, so pool size need not be huge — but weighted coverage + sub-objective breadth is what kills the "brand new question" feeling. Freshness comes from breadth, not just count.
- **S5 — Pool Cleanup + Regeneration** ⬜ — audit existing 161 (all-hard, off-style); regenerate medium+hard per domain with style guides + verify + coverage. Content fidelity complete after this. (gap #10)
  - **FK SAFETY VERIFIED (2026-07-22):** only FK to question_templates is `flagged_questions.template_id` with `ON DELETE SET NULL` (0 flags exist). question_answers + topic_performance have NO FK (snapshot/aggregate). → HARD DELETE of all templates is SAFE: no failure, no cascade, answer history + weakness tracking survive intact. Reset the pool freely.
  - **DELETE/RESET TOOL (user requested 2026-07-22):** owner-only controls on templates page (or premade-templates): "Delete all templates for [cert]" and "Delete all templates (all certs)" + per domain/difficulty. HARD delete (not retire) since goal is fresh start. Double-confirm modal (⚠️ irreversible, shows count). New reset scope in /api/reset or a dedicated owner endpoint with owner-email guard.
  - **SEQUENCING (important):** do NOT delete-and-regenerate until S3 verify pass exists, or the fresh pool won't be fact-checked and you'll regenerate twice. Recommend bundling: build DELETE tool (S5a) + S3 quality engine + S4 coverage, THEN one clean purge + coverage-driven regen. Delete once, regenerate once, into a verified evenly-spaced pool.

### BLOCK B — New Question Formats (need the refactor first)
- **S6 — QuestionBody + scoreAnswer Refactor** ✅ BUILT (Phase 98) — extract one `<QuestionBody>` component (switch on question_type) replacing all 3 inline render paths + pure `scoreAnswer(q, answer)` used by saveResults AND live scoring; make answers-map + resume tolerate non-string values. INVISIBLE to user. FULL regression of every existing flow (checklist). Foundation — blocks S7-S9.
- **S7 — Multi-select / "Choose two" (R5)** ✅ BUILT (Phase 99) — `correct_answers TEXT[]` (null=legacy); checkbox UI; exact-set (all-or-nothing) scoring; carries through snapshots/bookmarks/resume.
- **S8 — PBQ-lite (R6)** ✅ BUILT (Phase 100) — `question_type` ordering + matching; `type_payload JSONB`; tap-to-place (no drag) for mobile; `rationale` explanation (concern #3).
- **S9 — CCNA CLI Mode Engine (R8, Tier 1.5)** ✅ BUILT (Phase 101) — `src/lib/iosCliEngine.js` (mode state machine + command table + abbrev expansion + replay grading); terminal-transcript UI (Enter runs line, prompt evolves, mode practice enforced via wrong-mode rejection); per-command rationale. Biggest single build. Desktop-recommended banner + mobile hints (UX gap #18). Disable global 1-4/Enter handler when CLI focused.

### BLOCK C — Real Exam Experience (needs all formats to exist)
- **S10 — Real Exam Blend + Pacing (R7 + R3)** ✅ BUILT (Phase 102) — per-cert recipe assembly (official domain weights, ~70/30 medium/hard, PBQ-first, 2-3 multi-select, exhibits, real count+timer), graceful degradation when pool can't fill (gap #15), CLI/PBQ excluded from Mixed (gap #14); pacing feedback on results (~1 min/q budget, R3); readiness signal (gap #8). Ties the exam experience together.

### 🔔 NOTIFICATIONS 2.0 ✅ BUILT (Phase 108) — N1 per-type timing + N3 explainers + N4 rich content; timezone-aware Edge Function rewrite with same-slot bundling. Edge Function code complete on disk, **deploy pending** (user must deploy `daily-push` via Supabase).

### 📱 STUDY HUB BOTTOM NAV ✅ BUILT (Phase 108) — `StudyHubBottomNav.js` (Home/Test/Cards/Labs/Progress), mobile-only, test-in-progress guard, mounted in study-hub/layout.js; FloatingChat lifted above nav on mobile.

### BLOCK D — Rest of App (previously planned, pull forward anytime user wants a break from the track)
- **S11 — Life Hub Home Restructure** ✅ largely pre-built (Phase 91); see Phase 106 note — recovery ring hero, single tabbed brief, zone reorder, skeleton loaders, split 971-line page (2026-07-09 audit spec).
- **S12 — Notification Schedule UI + PWA** ✅ BUILT (Phase 107) — settings shows/edits send times (wake/bedtime), PWA install banner.
- **S13 — Study Hub Motivation Layer** ✅ BUILT (Phase 106) — exam countdown chips (exam_dates), jump-back-in row (paused test/labs/flashcards).
- **S14 — Polish Wave** ⬜ (in progress) — ✅ empty states + streak milestones (Phase 114), ✅ modal a11y (Phases 115–116), ✅ Life Hub typography + spacing (Phase 134), ✅ card-type diversification (Phase 135), ✅ theme presets (Phase 136), ✅ section-color theming (Phase 137), ✅ non-modal a11y (Phase 138). Remaining: optional personality layer + opportunistic chart ARIA. S14 core complete.

### PARKED (waiting on user — slot in when ready)
- Stretch photos (user sourcing; checklist delivered) → then stretch image display build + optional 5 new stretches
- ⏰ Confirm with user: does sidebar bottom cutoff still occur? Does Real Exam crash still occur? How has notification delivery behaved over several days?
- Multi-select partial-credit / Tab-complete + `?` CLI help (gap #7, #9) — optional enhancements, fold in if desired

---

### 🎯 Exam Realism Track (added 2026-07-22, user-approved) — build BEFORE Life Hub restructure
User decisions: build 1, 3, 4, 5, 6 below; SKIP "not exam-like" flag (user declined); post-exam debrief = covered enough by existing flagging.

**R1. Objective-driven coverage engine (BUILD FIRST)**
- Embed official sub-objective lists per domain (CCNA 200-301, N10-009, SY0-701 exam objectives) in a new data file `src/data/examObjectives.js`
- generate-templates prompt receives the sub-objective list + which ones existing templates already cover → instructs Claude to target UNCOVERED sub-objectives
- Coverage table UI on templates page: per domain, X of Y sub-objectives covered (match templates to sub-objectives via a `sub_objective` TEXT column on question_templates, set at generation time)
- Migration: `ALTER TABLE question_templates ADD COLUMN sub_objective TEXT`

**R3. Pacing feedback**
- Real exams ≈ 1 min/question (Sec+ 90q/90min, N+ 90q/90min, CCNA ~102q/120min ≈ 1.18min)
- Track per-question time during tests (timestamps between answers); results screen shows avg time/question vs the real exam budget, color-coded; flag slowest 3 questions
- No DB change needed if computed client-side and stored in test_sessions (add `avg_seconds_per_question` NUMERIC or derive from duration_seconds/total — per-question needs JSONB; keep simple: avg + slowest domains)

**R4. Official acronym flashcard decks (PRE-GENERATED, not user-triggered)**
- CompTIA publishes official acronym lists in exam objectives (Sec+ ~300, N+ ~200); CCNA has standard command/protocol glossary
- One-time generation session: owner generates ALL acronym cards per cert in bulk (batched API calls), saved to existing `flashcards` table with a `deck_type='acronym'` tag or cert-suffix — decide at build: likely new column `deck TEXT DEFAULT 'core'`
- Flashcards landing shows Core deck + Acronyms deck per cert

**R5. Multi-select "(Choose two)" questions**
- Schema: `correct_answers TEXT[]` (nullable — null = single-answer legacy) on question_templates; template generator may emit `"correct_answers": ["A","C"]` + question text ends "(Choose two.)"
- Test page: checkbox UI when correct_answers present; submit enabled when exactly N selected; scoring = exact set match
- Carries through bookmarks/wrong-answer snapshots like exhibit

**R6. PBQ-lite question types**
- New template types: `ordering` (drag/tap to order steps — e.g. CompTIA troubleshooting methodology), `matching` (match terms to definitions)
- Schema: `question_type TEXT DEFAULT 'mc'` + type-specific JSONB payload
- Test page renders per type; mobile = tap-to-place (no drag needed)
- Cisco-style stateful CLI sim is OUT of scope — Packet Tracer labs cover that need
- Build LAST of this track (biggest UI lift)

Build order: R1 → R3 + R4 (same session) → R5 → R6

**R8. CCNA CLI command-entry question type (NEW — user-approved concept, 2026-07-22)**
- Real CCNA 200-301 has: **sims** (live stateful CLI, graded on end-state, fully interactive), **simlets** (read-only sim + MC), drag-and-drop, MC single/multi.
- **Tier 1.5 = BUILD THIS (upgraded from Tier 1 to include MODE tracking — see USER CONCERN 4 in the infra audit):** command-entry question type with mode-aware validation via `src/lib/iosCliEngine.js` (mode state machine + command table + abbreviation expansion, replay-grading). Terminal-transcript UI (Enter runs each line, prompt evolves by mode). Forces enable/conf t/interface navigation because wrong-mode commands are rejected.
  - Schema: `question_type='cli'` + type_payload JSONB `{ starting_mode, goal: [{command, required_mode}], accepted_alternates: [...], hostname }` + `rationale`
  - Honest limitation documented: grades mode+commands, NOT simulated network end-state; `show` output not reflective unless pre-scripted (Tier 2)
- **Tier 2 = LATER/optional:** scripted "feels-live" terminal — canned show output per step for a few showcase scenarios; feels interactive on the happy path only; not truly stateful.
- **Tier 3 = OUT OF SCOPE (do NOT attempt):** full live stateful IOS simulator = Packet Tracer/Boson territory, years of eng. Packet Tracer labs section already covers the interactive-sim training need.

Build order: R1 → R3 + R4 (same session) → R5 → R6 → R8 (CLI type, pairs well with R6 PBQ engine)

**Design decisions locked in (2026-07-22 discussion):**
- **Difficulty redefinition — voice never changes, only thinking depth:** Easy = recall/definitions in exam phrasing (learning tool). Medium = THE real exam level (short scenario, one concept, standard distractors) — becomes the bulk of the pool. Hard = same format/voice/length but nastiest distractors (two-plausible-answers, edge cases, correct-in-another-context traps) — the over-preparation tier. Difficulty guide in generate-templates must be rewritten to this definition so hard ≠ different genre (no CySA+ drift at any tier).
- **Real Exam mode blend (R7 — new):** stop forcing hard-only. Assemble per-cert recipe: ~70% medium / 30% hard (once medium pool exists), PBQ-lite items first, 2-3 choose-twos, exhibits sprinkled, official domain weights (already), real question count + timer (already). Practice mode keeps free difficulty choice for grinding.
- **R4 per-cert variants:** acronym decks are CompTIA-only (no Cisco acronym list exists). CCNA gets a **pre-made commands/terminology/concepts deck** instead — seeded directly (NOT user-generated): command purposes, OSPF states, administrative distances, STP/RSTP port roles+states, subnetting facts (/8–/30 host counts, magic number), common ports, protocol behaviors, encapsulation, DTP/VTP, ACL logic. User explicitly wants this pre-built to "solve a lot of problems." Seed straight into flashcards table with deck tag.
- **CCNA applicability:** multi-select very high (Choose two is a Cisco staple); exhibits highest of the 3 certs; R6 matching covers Cisco drag-and-drop; lab sims = Packet Tracer section (out of scope by design).
- **Over-preparation strategy = hard distractors + coverage breadth + pacing, never a different question genre.** User's goal: real exam should feel like the medium set they've seen a hundred times.
- **Generation workflow unchanged for owner** — same Generate button; R1 coverage table tells you WHERE to generate, prompt auto-targets uncovered sub-objectives.

### 🏗️ STUDY PAGE INFRASTRUCTURE AUDIT (2026-07-22) — Read before building ANY realism-track item
Deep read of test/page.js (1384 lines), generate-templates, generate-questions, fillTemplate, bookmarks, wrong-answers. This is the "what breaks" reference — check every item here before calling a realism build done.

**THE CENTRAL ARCHITECTURAL TRUTH — everything assumes single-letter A/B/C/D answers:**
- Scoring is string equality everywhere: `finalAnswers[i] === q.correct`, `answers[current] === letter` (saveResults line ~698/706, submitAnswer, simSelectAnswer). Multi-select, CLI, ordering, matching ALL break this — need a per-type `isCorrect(q, answer)` scoring function.
- `const letters = ['A','B','C','D']` hardcoded (line 39); `q.options.map` with `letters[i]` in THREE separate render paths (practice ~1325, simulation ~1232, and the answer-review ~189). No shared question-body component — every new type must be handled in all 3 paths OR we refactor to one `<QuestionBody>`.
- `answers` state is a map `{ index: 'A' }` (string values). Multi-select answer = array; CLI = typed string; ordering = array; matching = object. **The answers map value type changes** — pause/resume + localStorage snapshot serialize this map (interruptedTest), so resume must tolerate non-string values.
- Explanations keyed by letter: `q.explanations[letter]` (line 1344). CLI/ordering/matching have no letters.

**KEYBOARD HANDLER CONFLICT (line 371-387):** global keydown maps '1'-'4' → select option, Enter → submit/next. This will HIJACK typing in a CLI textarea (user types "1" in an IP, Enter to make a newline). MUST disable the global handler when a text/CLI input is focused (check document.activeElement tag, or gate on question_type).

**SNAPSHOT/PERSISTENCE SURFACES that need each new field (question_type, type payload, correct_answers, rationale):**
1. `question_snapshot` JSONB (wrong answers, saveResults line 711) — currently adds exhibit; add new fields or wrong-answer review renders blank
2. `bookmarked_questions` insert (api/bookmarks) + bookmarks page render — same
3. localStorage `interruptedTest` snapshot + Supabase `paused_tests` — full question array serialized; new payloads must round-trip
4. Mixed-cert mode merges questions from 3 parallel calls (line 645) — new types must survive the merge/shuffle
5. ChatPanel gets `question/options/topic` (line 1379) — options undefined for CLI/ordering; tutor context needs type-aware props

**SCHEMA CHANGES NEEDED (cumulative across realism track):**
- `question_templates`: `sub_objective TEXT` (R1), `correct_answers TEXT[]` (R5, null=legacy single), `question_type TEXT DEFAULT 'mc'` (R6/R8), `type_payload JSONB` (R6/R8 — ordering items / matching pairs / cli accepted-answers), `rationale TEXT` (R6/R8/CLI explanation since no per-letter)
- `bookmarked_questions` + `question_snapshot`: mirror question_type + type_payload + correct_answers + rationale
- All nullable/defaulted so the existing 161 templates keep working untouched.

**USER CONCERN 1 — Fact-checking + dedup (currently WEAK):**
- Dedup today: only `question_template` TEXT sent to Claude with "don't duplicate" instruction. No similarity math, no cross-difficulty check. IMPROVE: server-side Jaccard similarity (reuse the ≥50% word-overlap detector already in premade-templates page) against ALL existing templates in that cert+domain (all difficulties) AFTER generation; drop/flag near-dupes before insert.
- Fact-checking today: NONE. Generated answers are trusted blindly. BUILD: a **verify pass** — after generation, send each Q + marked answer + distractors back to Claude (ideally a fresh call, "act as a Cisco/CompTIA SME") asking: is the marked answer definitively correct? is any distractor ALSO correct (fatal)? any factual error? Only insert templates that pass; log failures. ~2x generation cost, high trust payoff. This is the single biggest quality lever for "not blatantly wrong."

**USER CONCERN 2 — CLI input format (no shift+enter) — REVISED to terminal-transcript for mode practice:**
- Real exam: type command → Enter runs it → next line. Multi-line config = sequential Enters.
- SOLUTION (upgraded from textarea to terminal-transcript because of the mode-practice requirement below): single-line input where **Enter commits the line** to a transcript above (echoed with its live prompt prefix) and a fresh prompt appears. Enter naturally = "run this command" — no shift needed. A "Submit / Done" button ends the question.
- Why transcript over textarea: it shows the EVOLVING PROMPT (`Router>` → `Router#` → `Router(config)#` → `Router(config-if)#`) which is core realism AND is required to give live feedback on mode transitions.
- CRITICAL: disable the global 1-4/Enter keyboard handler while the CLI input is focused, or Enter advances the question instead of running the line.

**USER CONCERN 4 — Mode-transition practice (enable/disable/conf t/interface/exit/end) — the CLI realism crux:**
- User wants the CLI questions to force practicing IOS mode navigation, not just the "meat" commands.
- KEY INSIGHT: a live CLI does two separable things — (1) track MODE + which commands are legal per mode, (2) simulate the NETWORK (routing tables, show output). #2 is impossible Tier 3. **#1 is a small finite deterministic state machine and is exactly what mode practice needs.** Build #1 only. Call it **Tier 1.5 — mode-aware validation.**
- BUILD: `src/lib/iosCliEngine.js` — a mode state machine + command table (~60-100 commands in CCNA scope). Each entry: { command/pattern, required_mode, resulting_mode }. Modes: user_exec (`R>`), priv_exec (`R#`), global_config (`R(config)#`), interface_config (`R(config-if)#`), router_config (`R(config-router)#`), line_config (`R(config-line)#`), vlan_config. Transitions: enable→priv, disable→user, `configure terminal`/`conf t`→global, `interface X`→if, `router X`→router, `line X`→line, `vlan N`→vlan, `exit`→up one, `end`/Ctrl-Z→priv.
- GRADING via REPLAY: feed each typed line through the mode machine. A command typed in the WRONG mode is rejected with a real IOS error (`% Invalid input detected at '^' marker.`) — so skipping `enable`/`conf t`/`interface` causes the config command to fail → question wrong. This FORCES the navigation practice the user wants. Then check the set of successfully-applied commands (entered in a valid mode) against the question's required goal set. Forgiving of PATH (extra exits, different order, end-then-reenter) but strict on MODE — mirrors real-exam outcome grading while requiring genuine navigation.
- Includes the IOS abbreviation expansion + interface-name canonicalization from the cliValidate spec (fold cliValidate INTO iosCliEngine — one lib).
- BOUNDARY (honest): `show` commands do NOT reflect typed config (that's network sim = Tier 3). Config questions don't need show. If a question needs show output, pre-script canned output (Tier 2). Document this so we don't promise a stateful device.
- This is the LARGEST single lib in the realism track — bounded and buildable, but real work. Tier 1.5 > the initial "match commands" Tier 1.
- Explanation/rationale for CLI questions (concern 3) shows: the correct command sequence WITH prompts + per-command why + (if user failed) which line was rejected and the mode reason.

**USER CONCERN 3 — Explanations for ALL new types incl. CLI:**
- MC/multi-select: keep per-letter `explanations` (works as-is).
- CLI/ordering/matching: no letters → add a general `rationale TEXT` field. Generator MUST produce it. For CLI: show expected command(s) + rationale explaining WHY each command (e.g. "`router ospf 1` starts OSPF process 1; `network 10.0.0.0 0.0.0.255 area 0` advertises the /24 into area 0"). Reveal panel renders `rationale` when no per-letter explanations exist. Every new question type is BLOCKED from "done" until its reveal shows a why.

**DE-RISK RECOMMENDATION — do this refactor FIRST, before R5/R6/R8:**
Extract a single `<QuestionBody question={q} answer={answers[i]} onAnswer={} revealed={} />` component that switches on `question_type` and owns rendering + selection for every type, plus a pure `scoreAnswer(question, answer) → bool` used by saveResults AND live scoring. Replace all 3 inline render paths with it. This turns "add a question type" into "add one branch in two functions" instead of touching scoring, 3 render paths, snapshots, and resume separately every time. Without this refactor, each of R5/R6/R8 risks regressing the other two and the existing MC flow.

**REGRESSION CHECKLIST — verify before calling ANY realism item done:**
- [ ] Existing MC (legacy, no question_type) still renders + scores in practice/simulation/real
- [ ] Mixed-cert mode still merges/shuffles without crashing on new types
- [ ] Pause mid-test on a new-type question → resume restores the typed/selected answer
- [ ] Wrong answer on a new-type question → appears correctly in Wrong Answer Review
- [ ] Bookmark a new-type question → renders in Bookmarks with its exhibit/payload/rationale
- [ ] Keyboard 1-4/Enter still works for MC but does NOT hijack CLI textarea
- [ ] Reveal shows a "why" (per-letter explanations OR rationale) for the type
- [ ] Score math correct (multi-select = exact set match; CLI = normalized accepted match)
- [ ] Mobile: new type usable at 375px (no drag-required; tap/textarea)
- [ ] Real Exam blend recipe doesn't request more of a type than exist in pool

### 🔎 PRE-BUILD GAP ANALYSIS (2026-07-22) — What's still missing for real-exam fidelity + what to QA
Reflective pass after the whole realism track was planned. These are gaps NOT yet in the plan. Two are live bugs found by reading code.

**🐛 LIVE BUGS FOUND (fix as part of R7 Real Exam blend):**
1. **Real Exam mode doesn't guarantee all domains.** startTest passes `topics: selectedTopics` even in real mode (line ~671). The UI says "All domains covered (fixed)" and disables the picker, but if the user had selected specific domains before switching to Real Exam, that selection persists and the "real" exam only draws those. FIX: force selectedTopics = all domains (or pass []) when mode === 'real'.
2. **Spaced repetition skews the Real Exam.** generate-questions applies weak-domain multipliers (up to 2.5x) for ALL modes including real (route lines ~76-90). The real exam uses FIXED official domain weights with no personalization — our Real Exam over-samples your weak domains, so the domain mix isn't authentic. FIX: pass a flag (e.g. `personalize:false` or `mode:'real'`) to skip the spaced-rep multiplier in real mode; use pure official weights.

**EXAM-FIDELITY GAPS not yet planned:**
3. **Scaled scoring / pass estimate.** Real exams are scaled (CompTIA 100-900, pass 750; Cisco scaled ~825/1000), NOT raw %. We show raw %. A user at 80% raw can't tell if that's a pass. ADD: results screen shows a pass-likelihood/scaled estimate using official domain weights + pass thresholds (we already compute weighted predicted score — reuse it on the result, not just the cert page).
4. **No-going-back navigation.** DECIDED (user 2026-07-22): Real Exam mode = no going back for ALL certs. Once you advance, the question locks. Remove Previous + block returning to answered questions in real mode only; Practice/Simulation keep free navigation. (Note: real CompTIA technically allows review, but user wants the stricter no-back for all — matches Cisco and maximizes the "no shock" prep value.)
5. **BEST-answer vs fact-check tension (CRITICAL for CompTIA feel).** CompTIA's signature is "two answers are both technically correct, pick the BEST." Our planned fact-check verify pass (concern 1) could WRONGLY reject these as "distractor also correct." The verify prompt MUST distinguish "distractor equally correct = reject" from "distractor correct-but-not-best = intended CompTIA style, keep." Without this nuance the verify pass strips out exactly the questions that feel most real.
6. **Exam-version currency.** Current versions: Security+ SY0-701, Network+ N10-009, CCNA 200-301 (v1.1). Templates were AI-generated — audit that content matches CURRENT objectives (e.g. SY0-701 added GenAI/zero-trust emphasis, dropped older items). Embed the RIGHT version's objectives in R1.
7. **Partial credit rules per type.** CompTIA multi-select = all-or-nothing (get 1 of 2 → 0). Cisco sims = partial credit. Our scoring is binary — fine for multi-select (matches CompTIA), but CLI/PBQ should consider partial credit to match Cisco. Decide per type; document.
8. **Readiness signal.** "Am I ready?" indicator tied to REAL thresholds (consistent ~85%+ on fresh questions across ALL domains, not just overall avg). More honest than raw predicted score.
9. **Tab-complete & `?` help (CLI muscle memory).** Real IOS has Tab completion and `?` context help — people rely on them. Our CLI sim (R8) without them trains slightly different muscle memory. OPTIONAL enhancement: at least `?` help; Tab-complete is a stretch. Note so we set expectations.

**POOL HEALTH (do BEFORE heavy new-type work):**
10. **Existing 161 templates are all-hard + mostly off-style (CySA+ flavor).** Mixing them with new proper-style questions makes a single test feel schizophrenic. NEED a cleanup+regen gate: audit existing, retire off-style/all-hard, regenerate with style guides + verify pass + coverage. Retiring is safe for history (question_answers/topic_performance are snapshot-based, don't FK to templates) — verify this assumption before mass-retire.
11. **Verify-pass cost/latency vs serverless timeout.** Generation batch is locked at 5 (truncation). Adding a per-question verify pass ~doubles time + tokens — risk of Vercel function timeout. DESIGN: verify as a second batched call (all 5 at once), or a separate endpoint, so it fits the timeout. Must solve before shipping fact-check.
12. **Learning-wrong-info risk = worst outcome.** Shared AI questions with a wrong marked answer teach the user wrong. Verify pass is NON-NEGOTIABLE, not optional. Emphasized.

**ENGINEERING / REGRESSION (beyond the question-type checklist already logged):**
13. **Spaced-rep interaction with new types + difficulty.** Harder CLI/hard questions drag domain accuracy → over-weight that domain in future draws. Probably fine, but confirm it's not a doom loop. Also: should users be able to filter to practice ONLY a question type (only CLI, only multi-select)? Likely yes — add type filter to practice mode.
14. **Mixed-cert mode + new types.** CLI is CCNA-only — exclude from Mixed. PBQ/multi-select — decide. Mixed already excludes Real Exam mode.
15. **Graceful degradation when pool can't fill the blend.** Real Exam wants official domain weights + type mix + count; if pool lacks e.g. medium CLI questions, must degrade gracefully (fill with what exists, never crash or short the count).
16. **Full-flow regression (not just question rendering):** practice, simulation, real, mixed, pause/resume (localStorage + paused_tests), bookmarks, wrong-answer review, flag-and-replace, mark-as-learned, weakness finder, predicted score, streak, mixed shuffle — ALL must be re-verified after the QuestionBody/scoreAnswer refactor, not just the new types.

**UI / UX (keep it as good as it is):**
17. **Test config screen clutter.** Adding difficulty + type filters + modes risks a cluttered setup. Keep Real Exam as ONE button (it owns the recipe); put complexity only in Practice. Audit the setup screen after changes.
18. **CLI on mobile.** Typing IOS on a phone keyboard (symbols, no tab) is painful; real exam is desktop. Decide: desktop-recommended banner for CLI questions, and/or on-screen command hints. Don't ship CLI that's miserable on the phone the user actually studies on.
19. **Results screen hierarchy.** With pacing + scaled score + readiness + domain breakdown, the results screen gets dense. Needs deliberate visual hierarchy so the one number that matters (pass-likelihood) leads.
20. **Generation loading UX.** Verify pass makes generation slower — owner-facing, but needs a real progress/loading state so it doesn't look hung.
21. **Tutor chat (ChatPanel) context for new types.** Gets question/options/topic today; options is undefined for CLI/ordering. Feed type-aware context so the tutor can actually help on a CLI/PBQ question.
22. **Explanation teaching quality.** The app's value is LEARNING, not just testing. Spot-check that AI explanations actually teach (especially the CLI rationale explaining mode logic). A wrong answer with a weak explanation is a missed teaching moment.

**SUGGESTED GATING ORDER (revised):** QuestionBody/scoreAnswer refactor → pool cleanup+regen with style guides + verify pass (fixes #5,#10,#11,#12,#6) → R1 coverage + fix real-mode bugs #1,#2 + R7 blend + scaled score #3 + nav rules #4 → R3 pacing → R4 decks → R5 multi-select → R6 PBQ → R8 CLI engine. Readiness #8, type filters #13, Tab/? #9 fold in where natural.

### Session 5 — Life Hub Home Restructure (spec already in 2026-07-09 audit)
1. Recovery Score SVG ring hero + component chips + expand.
2. Daily Brief single tabbed card (Morning/Afternoon/Evening).
3. Zone reorder: ring → check-in → slim stats row → brief → heatmap → simplified nav cards.
4. Skeleton loaders on both hub landings (grey shimmer cards matching final layout).
5. Split page.js (971 lines) into components (RecoveryRing, DailyBriefCard, CheckInCard, QuickStats) during the rebuild.

### Session 6 — Notification Schedule UI + PWA
1. Settings → Notifications: show computed send times ("Morning brief · 8:00 AM — based on your wake time") + inline time pickers writing wake_time/bedtime to goals_profiles; nudge windows explained per toggle.
2. PWA install banner — one-time dismissible, beforeinstallprompt capture + iOS Safari instructions fallback; note reliability benefit for push.

### Session 7 — Study Hub Motivation Layer
1. **Exam countdown** — profiles.exam_dates (verified: edited in settings, shown on home page, absent from study-hub overview). Add countdown chips to cert cards: red <30d, yellow <60d.
2. **Jump back in row** — paused test (paused_tests), in-progress labs (lab_progress partial sets vs lab step counts), learning flashcards (flashcard_progress unmastered w/ progress). One row, max 3 items, above Recommended Focus.

### Session 8 — Polish Wave
Typography/spacing pass · left-border card diversification · empty-state redesigns · milestone moments · theme presets · personality layer (specced in Future Features) · accessibility labels (ARIA on rating buttons/rings/charts, keyboard nav) — folded per page.

### Parked / awaiting user
- Stretch photos (user sourcing; checklist delivered) → then image display build + optional 5 new stretches (Wrist, Standing Glute, Knees-to-Chest, Seated Straddle, Downward Dog).
- Sidebar cutoff + Real Exam crash repro confirmation → fixes fold into Sessions 3/4.
- Notification delivery observation over coming days.

**Open questions for user:** Does the sidebar bottom cutoff bug still occur? Does the Real Exam crash still occur? (Neither appears in the Phase Log as fixed.)

---

### 🔔 Push Notifications — Status

**Infrastructure:** Fully built and active
- `daily-push` Edge Function deployed, cron runs every 30 min (`*/30 * * * *`), active ✅
- `background-health-sync` Edge Function deployed, cron runs every 2 hours, active ✅
- `generate-coach-memory` Edge Function deployed, cron runs Monday 2am, active ✅
- Settings page has "Enable Notifications" button that requests browser permission and saves subscription

**Delivery fixed 2026-07-22 (verified with live test push):**
- Root cause 1: VAPID private key was imported as PKCS8, but `web-push` generates raw base64url keys — import threw on every send and was silently swallowed. Fixed via JWK import built from the raw private + public keys.
- Root cause 2: payload was sent as plain JSON — Web Push requires RFC 8291 `aes128gcm` encryption with the subscription's p256dh/auth keys. Implemented full encryption (ECDH → HKDF → AES-128-GCM).
- Per-user errors are no longer swallowed — returned in the response `errors[]` array.
- Test mode added: POST `{"test": true}` to the function sends an immediate test notification to all subscriptions, ignoring windows.
- **User still needs to set wake_time + bedtime in Goals Setup** — currently NULL, so windows default to 08:00/14:00/22:00 UTC (4 AM / 10 AM / 6 PM EST).

---

### 🚪 Hub Gate + Force Sync on App Open (Built 2026-07-09)

- Next.js middleware at `src/middleware.js` intercepts all deep links and redirects to `/` (hub picker) if session cookie `hub_gate` is missing
- Hub page (`/`) sets `hub_gate` cookie on mount and fires background health sync
- Life Hub landing (`/life-hub`) also fires sync on mount with progress bar events
- All three health sub-pages (Overview, Steps, Sleep) force sync on open with shared 2-min cooldown key `health_force_sync_at` in localStorage
- `HealthSyncBar` component at top of screen shows sync progress across all Life Hub pages

---

## Phase Log

### Phase 232 — Chapter 3.1 videos (IN PROGRESS, two parts)
- **Split:** 6,800 words of reading, so two videos: Part 1 "Knowing what you have" (pages 1–7, Lab 38), Part 2 "Changing it safely" (pages 8–12, Labs 39–40, quiz). Plans being written: docs/video-plans/network-plus-3-1.md and -3-1b.md.
- **Book aligned before planning:** chapter 3.1's 2 a.m. call, label printer and wireless survey now happen at headquarters, where CoreSW, IDF2SW and IDF-2 are (they said "the main clinic"); the service-request example uses room 217 (panel port 2A-07), because room 214 is 2A-01 everywhere else; chapter 3.1 and Labs 38–40 use US spelling. One pretest/check question changed spelling, so it gets a new id the next time the owner presses "Sync study-guide questions".
- **More book fixes, found by the planners:** IDF-2 is the storeroom in the middle of the second floor (it said "at the end of the corridor"), patch panel 2A is at U7 above IDF2SW at U5 (glossary), Lab 38 no longer sends the learner to Lab 36's drawing for IDF2SW's rack position (Lab 36 drew the MDF's rack), a matching hash "shows" (not "proves") the file is the one the vendor published, "page 4" instead of "two pages back", US words in Lab 40. A second practice question changed spelling (Sync picks it up).
- **Plans v1:** Part 1 26 scenes, 124 beats, 5,520 words ≈ 36 min; Part 2 22 scenes, 124 beats, 4,949 words ≈ 33 min. Under review by ten reviewers (five per part).

### Phase 231 — Chapter 2.4 videos (SHIPPED 2026-12-25, two parts) + build tools in the repo
- **Split:** 6,038 words of reading ≈ 55–60 min at the depth of 2.1–2.3, so two videos: Part 1 "The closets: cables, racks, and air" (pages 1–6, Lab 35), Part 2 "Power, climate, and fire" (pages 7–11, Labs 36–37, quiz). Plans in progress: docs/video-plans/network-plus-2-4.md and -2-4b.md.
- **Tools:** scripts/lesson-build/ (preview, cut-off text check, regression, plan check, lesson generator, say-diff) moved out of the temporary folder; run.sh now fails on text that is still typing when its beat ends, and its lint step is cached.
- **Fixed in 2.3 Part 1:** "✓ slower, but works" was cut short on phones (found by the new check).
- **Plans v1 written:** Part 1 20 scenes, 107 beats, 4,903 words ≈ 32 min; Part 2 25 scenes, 135 beats, 4,762 words ≈ 31 min. Under review by ten reviewers. The blind beginner now gets a script-only file (scripts/lesson-build/plan/script.mjs), never the plan's quiz map.
- **Book, glossary and labs aligned (found by the planners):** panel port 2A-01 = room 214 jack 1 = IDF2SW Fa0/1 everywhere, as the labs wire it (chapter 3.1's cable-map example, its page check and two glossary cards said 2A-07 / Fa0/7; chapter 2.4's 2A-07 label example is now room 217); the glossary's MDF example is headquarters, not the main clinic; the UPS example says 10–15 minutes like the chapter; Lab 35's backbone answer no longer gives the room's 120 m as the backbone's length; Lab 36 explains CoreSW's 520 W planning figure, the vertical PDU and the PoE share of the heat; chapter 2.4 and Labs 35–37 use US spelling. The owner should press "Sync study-guide questions" once (three questions changed wording).
- **Bug fixed (live from the 2.3 release until this fix on 2026-12-25):** shipping 2.3 deleted the 2.1 and 2.2 entries from `lessons.js`, so those four videos were missing from the site; restored. New guard: `scripts/lesson-qa/registry.mjs`, run by the pre-push hook, fails when a lesson file on disk isn't registered (the other checks read the registry, so they couldn't see it).
- **Built, recorded, checked:** Part 1 21 scenes, 117 beats, 30.5 min; Part 2 25 scenes, 143 beats, 33.1 min (`np-2-4a…f.js`, shared drawings in `np-2-4.js`). Round 1 of the panel: narration reworded and re-recorded, both parts redrawn from one shared fix sheet; `teach.js` gained `footNotes`, `FeatureTracker` a `swap` option and a default-off `pillK`. Plans v2.1 were approved before the build.
- **Shipped:** `draft` removed in lessons.js. Final automatic checks: Part 2 PASS with 0 findings; Part 1 with 7 layout flags, all zoomed-in shots whose building runs past the frame, looked at and accepted (baselines/network-plus-2-4-p1.json); longest still stretch 5.3 s. Record: docs/video-review-panel.md "Chapter 2.4". Domain 2.0's videos are complete; next is chapter 3.1.
- **Round 2, Part 2 (motion + phone):** no new must-fix; all but one round 1 must-fix confirmed fixed (homework reminders partly), 12 smaller on-screen items fixed (no re-recording): the gas leak plays in an empty room, a switched PDU's outlets flip on one by one after the battery ran out, the one-second bar appears with "can't ride through", a "?" while "capacity" and "runtime" are swapped.
- **Round 2, Part 1 (motion):** round 1 must-fixes 8 fixed, 1 partly; one new must-fix, fixed: on desktop the main room stood on the same floor line as the closet right after "same floor = horizontal", so it's now drawn one floor down with the backbone dropping through. Also fixed: the fiber panel's empty first seconds, a tick on "tight bends" while the glass broke, the tangled blocked air, the cut cable's mark in red, Lab 35's note.
- **Round 2, Part 1 (phone):** 4 of 4 round 1 must-fixes confirmed fixed, no new one; fixed from its suggestions: "front" and "back" stand over the rack edges they name, "new modules, same glass" sits beside "speed", "voltages differ = ground difference".
- **Stale-report guard:** Part 1's round 2 was first packed from an older run's report. `run.sh` now deletes the old report when it starts and stamps the commit it checked, `report.mjs` prints it, and `pack.sh` refuses to build a pack without a report.
- **Plan review (stage 2), all ten graded GOOD:** both beginners 22/22 on the chapter quiz from the scripts alone; SME 367 claims (Part 1, 3 wrong, all in planned pictures) and 372 claims (Part 2, 5 wrong). Biggest findings: volts, amps and watts were used six scenes before they were explained; a tripped breaker was drawn blacking out a lane that had a UPS in it; the floor closet was named before the 100 m limit made it necessary; an unsafe line about looking at a fiber connector. Book changes from the review: chapter 2.4 pages 4, 8, 9 and 10 (airflow versions, what overloading a breaker does, sharing vs redundancy, raising humidity, why sprinklers exist in equipment rooms) and Labs 35 and 36.

### Phase 230 — Chapter 2.3 videos (SHIPPED 2026-12-25, two parts)
- **Plan (stage 1):** two planners. Part 1 "The air: bands, channels, and names" (docs/video-plans/network-plus-2-3.md, v1.1: 23 scenes, 120 beats, ~34 min, pages 1–7, Lab 32; owns the shared sections: CHAPTER_2_3_MAP, PATHS, both parts' class-plan rows, LAB_DESC_2_3, shared np-2-3.js specs ApCell / Client / ClinicAir / Spectrum / ScanTable, the alignment list) and Part 2 "Locking and running Wi-Fi" (docs/video-plans/network-plus-2-3b.md, v1.1: 25 scenes, 141 beats, ~31 min, pages 8–12, Labs 33–34 + quiz; scene files np-2-3d/e/f).
- **Book aligned before review (from the planners' alignment list):** page 1's CSMA/CA line mentions acknowledgments; page 2's 6 GHz row says "must use WPA3 (or Enhanced Open on an open network)"; page 2's waiting room is a "picture a dual-band AP" what-if (Lab 32's WaitingAP is a single 2.4 GHz radio); page 10's guest ACL step names DHCP; Lab 32 step 1 sets ExamAP to channel 1 and step 2 puts WaitingAP on 6 (so step 4's checkpoint is the same for everyone); Lab 33's second passphrase is Headquarters2026!; Lab 50's briefing no longer says Brightwater "has bought" the North clinic.
- **Plan review (stage 2), all ten graded reviews in:** Part 1 beginner 28/28 and Part 2 beginner 20/20 on the chapter quiz from the scripts alone; SME Part 1 ~358 claims (2 wrong: width b5's "each AP its own channel" at 40 MHz, 6 GHz "parts open in the U.S."), SME Part 2 359 claims (2 wrong: the passphrase "typed into both APs in Lab 32", message two's "two random numbers"). Biggest structural finding: Part 2's story mixed two sites, so the vet-who-left story moved wholly to headquarters (Labs 33–34). More book edits from the review: page 2 "almost every Wi-Fi device"; page 3's lanes analogy rebuilt around a bridge that holds one car at a time; page 3 width "about 25 channels at 20 MHz"; page 4 "All of 6 GHz is open for Wi-Fi in the U.S."; page 4's DFS example explains why the drops repeat (many APs move back to the configured channel 100 after the 30-minute wait); page 8's WPA3 example (two old laptops keep transition mode, the card reader moves to its own WPA2 network); page 11 "The AP downloads its configuration from the controller".
- **Plans APPROVED 2026-12-24 (v2.1, two rounds):** Part 1 23 scenes, 122 beats, 5,772 words ≈ 38 min; Part 2 25 scenes, 141 beats, 5,063 words ≈ 33 min. Confirmation round: SME/teacher/beginner APPROVE WITH NOTES on both; motion Part 1 and phone Part 2 NOT APPROVED on coordinate-only collisions, fixed in v2.1 and rechecked by script.
- **Build step 1 (drafts, not visible to learners):** lesson data generated from the plans (ch-2-3-lesson.js / ch-2-3b-lesson.js, 0 say mismatches; registered in lessons.js as `draft: true` with PATHS['2.3']); shared drawings in np-2-3.js (ApCell, Client, ClinicAir, Spectrum, ScanTable, AirtimeLane) + stub scene files np-2-3a…f, FeatureTracker default-off `noun` / `teaching`; frame regression over every shipped lesson: 0 of 33,380 frames changed. 2.3 pronunciation fixes in generate.py (BSSID, ESSID, ESS, IBSS, CSMA/CA, dBi, ExamAP, LAP1, LWAP, ACL, EAP → "eep", OWE, PIN, verb "use(s)").
- **Recorded:** Part 1 35.5 min and Part 2 32.6 min of narration (263 clips), uploaded to the `lessons` bucket at network-plus/2-3 and 2-3b; six scene builders built every scene (np-2-3a…f; Part 2's headquarters map HqAir / hqGeo, Rail, VsRows live in np-2-3e.js and are shared by d and f; Part 1's Decisions / DecisionsCard in np-2-3a.js and PowerMeter in np-2-3b.js are shared by c). Three cue keys moved to the spoken word they belong to (Part 2 migrate b4 off#2, roles b3 server#2, ap-compare b2 point#2) and design b3 gained «forty»; no `say` changed. First automated runs: Part 1 FAIL 69 (airtime lane drawn past the frame, a doubled room label from a React key collision in ClinicAir, antenna patterns past the frame, one negative rect width), Part 2 FAIL 10 (range circle and broadcast ripples past the frame, a few labels covered); stillness passed on both (longest still 4.4 s / 4.8 s). All fixed (AirtimeLane and ClinicAir in np-2-3.js by the lead, the rest by the builders).
- **Automated re-runs:** both parts PASS (0 layout findings, longest still 4.8 s). On the way, the steering scene hung the browser: its crowded-lane loop only stopped at a cue that hadn't come yet. Rule: any open-ended loop over time in a scene must also stop at the current time.
- **Full panel, round 1 (ten reviews, all graded GOOD):** Part 1 beginner 28/28, teacher 5/4/4/3/4/5, SME 260 claims with 0 wrong; Part 2 beginner 20/20, teacher 5/4/4/3/4/5, SME 310 claims with 0 wrong. Fixed: 15 Part 1 beats reworded and a new narrated exam pin after mesh (36.0 min now), 19 Part 2 beats reworded (why broadcast discovery stops at a router, why job two comes before the vet, local mode vs local switching, CAPWAP encrypts only its control messages, the portal and HTTPS), plus every motion and phone must-fix (interference toll road, phone DFS grid and channel chart, final recap pictures, ACL reading order, WLC1 as authenticator, ap-compare split picture). Not taken: splitting beats (renumbers the scene code; the lines were tightened instead) and silent holds after questions.
- **Tooling:** stillscan.js plays the video in parallel sections (a still stretch belongs to the section it starts in, so none is cut or counted twice); the review transcript no longer prints the ready-check questions (the blind beginner read them before the quiz).
- **Round 2, Part 1 (motion + phone):** all but one round 1 must-fix confirmed fixed, 13 smaller on-screen items found and fixed (no re-recording). Map minutes set to the recorded lengths (36 and 34).
- **Round 2, Part 2 (motion + phone):** all but one round 1 must-fix confirmed fixed, 11 smaller on-screen items found and fixed, plus the nice-to-haves (no re-recording).
- **Shipped:** `draft` removed in lessons.js; Part 1 36.0 min, Part 2 33.8 min. Only chapter 2.3's own scene files changed after the shared-code regression run (0 of 33,380 frames of the shipped lessons differ). Record: docs/video-review-panel.md "Chapter 2.3".

### Phase 229 — Chapter 2.2 videos (SHIPPED 2026-12-21, two parts; replaced the 2.2 pilot)
- **Plan (stage 1):** two planners. Part 1 "VLANs, trunks, and SVIs" (docs/video-plans/network-plus-2-2.md, DRAFT: 18 scenes, ~30 min, pages 1–6, Lab 29; SVIs before the voice VLAN so the payoff shows Vlan50 going up/down → up/up; also the shared sections: CHAPTER_2_2_MAP, PATHS['2.2'] = video 1 → pages 1–6 → Lab 29 → video 2 → pages 7–12 → Labs 30–31 → quiz, both class plans, LAB_DESC_2_2) and Part 2 "Links and loops" (-2-2b.md, in progress). The Part 1 planner listed 10 chapter/lab alignment items (the biggest: "North clinic" means 10.61.x in Lab 31, 10.1.0.0/22 in chapters 1.6–2.1, 10.62.0.0/16 in Lab 50). FIXED in the book: "North" is the separate clinic everywhere (10.62.0.0/16 from Lab 50, the DR site in 3.3, the airport in 2.3; the 1.6–2.1 branch model is its own file); the 10.61 / CoreSW network is **headquarters** in Labs 30–38 (19 lines), chapter 2.4's pages (4) and the 3.1 layer-views diagram's screen-reader text. Both 2.2 plans must follow (Lab 31 = headquarters' renovated closet).
- **Plan review (stage 2), all ten graded reviews in:** Part 1 beginner 21/21 and Part 2 beginner 25/25 on the chapter quiz from the scripts alone; SME Part 1 ~297 claims (2 wrong: the Vlan50 SVI flips up when the phone's port links up after PoE, not after DHCP answers; the recap's "an access port carries one VLAN" against the voice VLAN), Part 2 231 claims (2 wrong: "one root port per switch" (the root has none); max age drawn after learning instead of first). Teacher MUSTs: how an SVI works and what "up, up" means (status vs line protocol, which the quiz asks), the Lab 29 audit thread named and closed, the voice payoff's priority (QoS isn't on in Lab 31), the LACP payoff contradicting the hash just taught (one address pair = one cable), "designated" used before defined, why PortFast is still needed with RSTP. Motion + phone: 18 + 13 (Part 1) and 30 + 20 (Part 2) layout MUSTs found by plotting the plans' coordinates against the reused code (starLayout, bldgGeo, LookAlikes, RowTable can't draw what was planned). Lead decisions sent to both planners for v2 (local layouts in the 2.2 files rather than changing shared components; US spelling; never name the blocked port's light colour). Reviews kept in the scratchpad (p22/plan-reviews).
- **Plans APPROVED 2026-12-21:** Part 1 v2.2 (~32.8 min, 120 beats) and Part 2 v2.2 (~33.4 min, 127 beats) after the ten-review round, a confirmation round (nine APPROVE WITH NOTES, motion Part 2 NOT YET → eight coordinate blockers fixed → re-check found three more, applied exactly as specified; the capture lint is the final check). New default-off teach.js options planned: class-plan `labLabel` (Lab 31's short name on phone rows) and `footNote.pCues`.
- **Book alignment (applied):** page 3's trunk walkthrough no longer assumes a second switch; page 6's management SVI uses Lab 29's 172.16.40.234/29 + gateway .233; page 2's VTP note says nothing copies VLANs between switches without a VTP domain; page 3 warns that `switchport trunk allowed vlan` replaces the list (use `add`); page 5's CoS queueing needs QoS enabled; page 9's storm text (copies circle and each broadcast adds more; they multiply only with three or more looped links) + its page check; page 11's jumbo setting is often system-wide and needs a reload; Lab 30 step 3 notes both links are FastEthernet cost 19 so the root's port ID breaks the tie; Lab 31 step 5 "before the renovation". Still OPEN (need Packet Tracer): Lab 31's first DHCP leases (.21), page 2's "goes dark" link light, Lab 30 step 1's blocked-port link light. Part 1's homework b0 now says page 6 uses the lab's own addresses.
- **Build (stage 3) started:** lesson data generated from the approved plans (ch-2-2-lesson.js 18 scenes / 120 beats, ch-2-2b-lesson.js 22 / 127; say-diff 0 against both plans, every cue present), exports CHAPTER_2_2_MAP, LAB_DESC_2_2, LAB_LABEL_2_2. The pilot was renamed ch-2-2-pilot-lesson.js / -audio.js and stays what learners see: lessons.js registers `'2.2'` as the pilot unless NEXT_PUBLIC_DRAFT_LESSONS=1 (then the two new draft parts and PATHS['2.2']); at ship, drop the ternaries and delete the pilot files. SPOKEN fixes for 2.2 (checked in context): BldgSW/BldgSW2/CoreSW/RogueSW/SW1–3 were spelled "S double-you" (→ building switch [two], core switch, rogue switch, switch one/two/three, possessives kept), DEI read "day", TPID "tee-pid", VID "vid", CoS "co-S", ISL "isle" (→ spelled), PCs/SVIs/MACs/IDs/LabPC's lost their s, lower-case vlan in commands read "vlan" (→ vee-lan), Po1 → "P O one". Recorded: Part 1 120 beats / 30.2 min, Part 2 127 / 30.7 min, uploaded to the `lessons` bucket (network-plus/2-2, 2-2b; the pilot's unhashed files in 2-2 are untouched). Shared drawings built (np-2-2.js: WallJack, CoreMap, FrameBar, SwitchPair, DoubleTagFrame; 117 fixture frames linted; np-2-1d exports TagFrame; teach.js `labLabel` + `footNote.pCues`, default-off): regression over 29,240 shipped frames, 0 changed. Stub scene files np-2-2a…e registered; scene builders next.
- **Scenes built (2026-12-21):** five builders, one file each: np-2-2a (open, switch job, VLANs, VLAN database, the 802.1Q tag, trunk config; exports AuditCard), np-2-2b (native VLAN, VLAN hopping, management SVI, routing SVIs, when an SVI is up, voice VLAN, final + the Part 1 teach scenes), np-2-2c (Part 2 open, the loop + storm, spanning tree's answer, bridge ID, the triangle election, the slow link; exports StepsRail, WallLoop, ElectionTri, WB_DECK_22B), np-2-2d (imaging room, classic vs rapid timers, edge ports, LACP bundle, hashing), np-2-2e (duplex basics + mismatch, MTU sizes + hops, symptoms, final). Every builder's preview frames lint clean apart from chips in flight; static PASS. Lesson data: map + lesson minutes set to the recorded 30 / 31 min; three cues fixed that resolved to an earlier copy of their word (native `one#2`, svi-up `down#3`, voice `access#2`) plus a new `said8`. Part 1 homework: teach.js draws no footNote under a labPanel, so the saved file is a descAppend on the Lab 29 row (desktop under the right-hand text; phone after a shortened "opens …2-1-stick.pkt" line from the new default-off class-plan option `phoneOpens { rowCue: text }`). Regression: 29,240 shipped frames, 0 changed.
- **Panel round 1 (all ten reviews in, all graded GOOD):** Part 1 SME 261 claims / 1 wrong (hopping b7 called spare ports in VLAN 1 "safe"; they're still open to switch spoofing), beginner 21/21 on the quiz; Part 2 SME 234 claims / 0 wrong (imprecise: 802.1D's five states, the root-adoption rule names the ROOT in the BPDU, the port-ID tie-break is the sending neighbor's), beginner 23/25 (2 from Part 1). Narration fixed in both parts (Part 1: Dana's audit listed in the order it's done so item N = N of five, VTP named before it's used, ISL aside replaced by the spoken command, "add" spoken, "four ideas", QoS trusts the phone, a 7th final-board row for a new SVI's up/down, Lab 31 named for the SVI test; Part 2: hashing's gateway-MAC payoff explained, RSTP's proposal/agreement introduced before PortFast, crawl vs hang contrast in symptoms, non-designated named, five 802.1D states, the sending neighbor's port ID), re-recorded and uploaded (lessons bucket network-plus/2-2 and 2-2b). Picture fixes: builders A and B done (AUDIT_ITEMS reordered, VTP drawn as three switches copying/overwriting lists, tag ring on the Tag cell, voice steps accumulate on phones, final board row 7, hopping reply arrow, homework panel rows preview via the new default-off teach.js `labPanel.previewItems`); C, D, E done too (blocked port drawn at BldgSW2's end, bridge-ID title + pills, election trace under the pills, loop counter grows by 2 per broadcast, phone racetrack and cost strip; imaging on phones uses its own vertical pair with all four ends labelled, the spanning-tree vlan … priority 4096 command typed on its words, rstp's five classic states and proposal/agreement, the VLAN trees for PVST+/MSTP, hashing's MAC-only → MAC + IP split and the miscabled third switch; symptoms on one phone screen with the crawl vs stop contrast, amber highlights as outlines, jumbo's "would need gigabit" storage switch; teach.js gains default-off `phoneLabExtra`). Static PASS, shipped-video regression 29,240 frames 0 changed. Re-run of run.sh on both parts: only chips in flight plus two 6.1 s still stretches, filled with cue-driven motion (trunk-config b2: the broadcast chip waits at BldgSW and climbs on «climbed», standby tag pulses on «aside»; jumbo b7: the gigabit tags pulse on «jumbo», and since the pulse was too faint for the stillness scan, "3560: jumbo on gigabit ports only" types in on «jumbo» on desktop). Part 1 run.sh PASS with its baseline accepted (3 chips in flight: switch-job b2 port 3, svi-mgmt b6 chip over VLAN 99); round 2 on Part 1 (motion: 6 of 10 fixed + 4 partly; phone: 5 of 6 + 1 partly) found vlan-db b11's VTP overwrite still not shown and two pills piled up, phone final row 7 cut off at the beat end, the voice terminal line on its border and a hopping label still saying "= native" after the fix; all fixed by builders A and B (the three VLAN lists now empty on «overwrite» and come back on «own»). Part 2 run.sh PASS with its baseline accepted (chips in flight + rstp b4's merge copies; longest still 5.7 s); round 2 on Part 2 (motion: 10 of 14 fixed, 3 partly, hashing b3 not; phone: 6 of 8 + 2 partly) — fixed by C, D, E: hashing b3's six bright alternating chips + tally span the sentence, hashing b7's what-if box clear of ROOT, rstp b3's proposal/agreement under the rapid bar, LobbyPC moves with the spare jack, the phone imaging-room pair is vertical in imaging, lacp and hashing (np-2-2d exports VPAIR), role pills under the Fa0/24 labels, the open b2 upload bounces off the blocked port, phone cost strip under the triangle, amber highlights as outlines with ≤ 7% tint, jumbo b7's storage-switch placeholder clear of the borders, and Lab 31's save file as its phone homework row's third line. Container restart mid-round lost nothing.
- **Shipped (2026-12-21):** final run.sh on fresh builds: Part 1 PASS (30.9 min, 0 new / 3 accepted layout findings, longest still 5.3 s), Part 2 PASS (31.6 min, 0 new / 9 accepted, longest still 5.7 s); every accepted finding is a chip in flight or rstp b4's merge copies landing. lessons.js now registers the two parts with no `draft` and PATHS['2.2'] unconditionally; the pilot (ch-2-2-pilot-lesson.js / -audio.js) is deleted. Left for later (polish backlog): narration-only items the panel raised but didn't block (split hashing b4 / rstp b4 into more beats, tell the learner where to tap to start a lab and what to do without the previous lab's file, a 'cause a duplex mismatch yourself' lab pointer, a sixth look-alike for crawl vs hang), lacp's negotiation bubbles, five phone subtitle splits on weak words (bridge-id b3, edge b5, mtu b1, jumbo b7, final b1).

### Phase 228 — Chapter 2.1 videos (SHIPPED 2026-12-21, two parts)
- **Plan (stage 1):** TWO videos, as the series plan says: Part 1 "How routers learn routes" (pages 1–6: the routing table, route sources, reading one line, static + floating static, dynamic routing, OSPF (cost, healing, areas), EIGRP + the feasibility check, BGP; docs/video-plans/network-plus-2-1.md, also the shared map, PATHS, class plan, np-2-1.js spec and the chapter/lab alignment list; cold open = the HQ–South link fails, payoff = [110/3] via North as Lab 26 shows) and Part 2 "Choosing, translating, and sharing the gateway" (pages 7–11: longest prefix → AD → metric, NAT/PAT, router on a stick, FHRP/HSRP; network-plus-2-1b.md; cold open = three routes, one packet). Homework: Part 1 → pages 1–6 + Lab 26; Part 2 → pages 7–11 + Labs 27, 28 + quiz. Two planners in parallel, then reconciled (v1.1: Part 2 teaches router on a stick before FHRP, the order Lab 28 builds them, and the map follows that order).
- **Plan review (stage 2):** five reviews (beginner 44/44 quiz items taught; SME ≈589 spoken claims, 2 on-screen errors (BGP's AS path added on arrival, a table header naming the wrong router) + 17 imprecise; teacher 4 MUSTs (AD only ranks the SAME prefix, R1 vs HQ never told apart, the cost rule giving the wrong total, why the main line needs no NAT); motion 26 and phone 25 MUSTs, all geometry). v2 by two editors; confirmation round SME APPROVE, the other four APPROVE WITH CHANGES; v3 APPROVED 2026-12-19 (Part 1 22 scenes / 149 beats / 5,669 words ≈ 37 min; Part 2 23 / 117 / 4,801 ≈ 31.6 min). Decisions: R1 (clinic file) and HQ/North/South (three-clinic file) told apart with file tags; documentation ranges named as stand-ins for public addresses; narrated exam pins stay static cards.
- **Chapter and labs aligned with the videos (applied):** page 1 "two numbers (more on the route selection page)"; page 3 BGP named as the exception for finding neighbors; page 4 router ID = highest loopback first, the OSPF cost rule includes the destination network's own cost, DR/BDR wording; page 5's EIGRP example framed as a what-if with North's /22 summary; page 7's HQ default route no longer points at R1's ISP (an imagined Serial0/0/0 line; route-lookup tool row too) and a note that both candidates point at North; page 8's WebHost example notes Lab 27's test server; page 11 SVI wording; Lab 26 step 3 states the longest-prefix rule and its briefing no longer claims it follows page 7; Lab 28 step 5's failover timing hedged for Packet Tracer.
- **Build (stage 3):** shared drawings in lessonAnims/np-2-1.js (ClinicRouters/routerGeo with full/left/top/mini layouts, RouteTable cisco/line/split, RouteLine, AdLadder) + np-1-3 PktChip `w` (default 156; all 5,464 frames of 1.3/1.4 identical); stub scene files np-2-1a…e registered in LessonPlayer.js; lesson data generated from the plans (ch-2-1-lesson.js 22 scenes / 149 beats / 5,669 words, exports CHAPTER_2_1_MAP + LAB_DESC_2_1; ch-2-1b-lesson.js 23 / 117 / 4,801; say-diff 0) and registered as drafts with PATHS['2.1'] (every earlier classPlan unchanged).
- **Pronunciation (stage 4):** new SPOKEN fixes, each checked in context: EIGRP → E I G R P (was "eye-gup"), IGP / EGP / AS / ABR spelled (read as words), VIP → V I P and RIP → rip (both switched readings), IS-IS → I S I S, BldgR2 → building R two, NewBldg → new building, R1's → R one's, verb "use" after also / PCs / desk. Recorded (Heart): Part 1 35.5 min / 149 beats, Part 2 29.9 min / 117 beats; uploaded to the `lessons` bucket at network-plus/2-1 and 2-1b (266 files, 0 failed); registered with `audio` (still draft); map minutes 36 / 30; static PASS. Scenes built by five builders (np-2-1a 9 scenes, b 8, c 5, d 7, e 6; every builder preview frame lint clean except a few sub-second packet passes; cue additions in dual b10 and bgp b2 to break still gaps).
- **Shared fixes found while building:** teach.js class-plan row glyphs no longer land on a long lab title (moved just after the title when there is room, else left out; intro lab rows now count their right-hand lines too); the phone part-map folds the next part's card back on `peekEndCue` (unless that cue is the last peeked item's, as in 1.4, which keeps its frames); np-2-1 RouteTable rings on a field glued to its neighbours ("/24" after "10.0") are a tint + underline instead of a box through the digits. Markup regression over every shipped lesson: 24,632 frames, 0 changed.
- **First run.sh (both parts):** Part 1 had a 7.4 s still in ospf b2 (the multicast address now types on its spoken word, "twenty-four", new cue `addr2`); Part 2 had a blank frame at fhrp-kinds b3 (the table now fades on «device» with the VIP slot) and the metric table crossing the frame edge (RouteTable drops a row once it has fully slid out with `dx`). The other flags are packets passing over a label for under half a second. Ready checks: every answer was A in both parts (the player doesn't shuffle multiple-choice options); the correct options were swapped into C A D B C and B D A C B with their explanations.
- **Shared subtitle change (all videos, from the panel's phone reviews):** `phraseChunks`/`keepNumbersTogether` no longer split a spoken number at the digit-grouping comma ("one hundred thirty thousand, eight hundred sixteen") and keep an interface letter with its number ("G zero slash zero dot ten"). Chunk diff over all 1,812 recorded beats: 20 chunks changed, all in 2.1 except one 1.8 Part 2 line that no longer splits "sixty-five thousand, / five hundred thirty-six" and the 2.2 pilot's no-break spaces; every changed phone chunk still fits two lines at 16 px in a 330 px strip (measured).
- **Panel round 1 (all ten reviews, all graded GOOD):** SME Part 1 279 claims / Part 2 237, 0 wrong narration; on-screen errors: the route box at heal b5–b6 and ospf b8 still showed [110/2] after the narration moved traffic to North, "D = DUAL" replacing "D = EIGRP", R1's table beside the three-clinic map, the port-forwarded packet keeping its outside address after R1, ✓ on ExamPC/LabPC for a VLAN 10 gateway; story clashes with Lab 27 (PAT needed before the backup works; WebHost sits behind the main provider, 192.0.2.200 stands in). Beginners 25/25 and 18/19 (the miss a Part 1 topic). Teacher MUSTs: "distance" meaning the neighbor's metric in dual (now "reported distance"), the four-steps-into-six mapping, connected 0 and RIP 120 missing from the list to learn, the destination network's cost, RIP's place, the unspoken "before" route; Part 2: what to memorise, the inside-global mix-up, a new fact in the recap, "PAT list", the check-in at a topic boundary, the Lab 5 aside. Consolidated by one agent per part: Part 1 29 beats changed, Part 2 26 changed + 2 new (119 beats); chapter page 1 (D hook), page 5 (reported distance, Fast Ethernet), page 8 (why the test server stands in), page 10 + Lab 28 step 3 + a quiz explanation ("packets routed between VLANs"); SPOKEN "A D for short" → "eh D". A chunker change to avoid a weak word before a spoken number was tried and reverted (it made 43 shipped subtitle lines worse: 78–92 character phone lines, 2-word orphans).
- **Re-recorded after round 1:** Part 1 149 beats / 37.0 min, Part 2 119 beats / 31.3 min; uploaded to the `lessons` bucket (network-plus/2-1, 2-1b); static check PASS. Next: round-1 visual fixes in the scene files against the new timings, then QA + round-2 panel (motion + phone). Round-1 visual fixes done in np-2-1a/b/c/d/e (slashed zero in route lines); Part 2 QA: layout 0 findings, one 7 s still in homework b2 fixed with Lab 28 row pulses on «VIP» and «shut»; Part 1 QA: no still ≥ 6 s (longest 5.7 s), the static b4 packet now fades as it reaches the internet cloud (it parked on the label on phones), the ospf b8 LSAs meeting at HQ accepted as a passing overlap. Both parts PASS (Part 1 longest still 5.3 s, Part 2 4.4 s, Part 2 0 layout findings); round-2 panel (motion + phone, both parts) running. Round-2 phone (Part 1) found the long EIGRP numbers ("one hundred twenty-eight thousand, two hundred fifty-six") were kept together as one unbreakable block and split mid-word on phones; `keepNumbersTogether` now also lets a run over 36 characters break after a digit-group comma, "thousand" or "million" (all videos: 29 → 15 blocks over 34 characters, none over 36; chapter 1.5's satellite distances were 44–46). static.mjs now FAILS on any phone subtitle block over 38 characters, and the QA loader compiles JSX so the checks can import LessonAnims.js. Round-2 fixes done in all five scene files (see docs/video-review-panel.md); class-plan `doneO` (opt-in done-row opacity, 0.8 for 2.1). After round 2: both parts PASS run.sh (Part 1 longest still 5.7 s, 3 accepted passing overlaps; Part 2 5.2 s, 0 findings), frames checked by eye (final b1's "layer 3 switch" line now types in 0.75 s), markup regression on the shipped videos 0 changed, `draft` removed: **SHIPPED 2026-12-21**. Full panel notes in docs/video-review-panel.md. Round-2 phone (Part 2) chunker fixes, all videos: (1) a label never ends a phrase when its number follows ("VLAN / ten", "port / four forty-three", "chapter / one point four"), and "exam room" stays together (22 phrases moved, all checked; applied after the short-tail rule so no 4-word orphans); (2) phones (`phraseChunks(…, 40)`) split a phrase that can't wrap into two lines of ~40 characters once more near its middle (3 words a side, or 2 after a comma/colon; never after dot/slash; weak endings avoided). Measured in a 326 px strip: phone phrases over two lines 9 → 1 of 11,211 (the one left is 1.8b prefixes-3, which would need a number split across two subtitles) + both parts' teach data (scene.short, "guess first" chips, local look-alike grids so np-1-7.js stays untouched, taller phone whiteboard, port-forward packet rewritten at R1, WebHost behind the internet cloud, only StaffPC ✓ for the VLAN 10 VIP).

### Phase 227 — Chapter 1.8 videos (SHIPPED 2026-12-19, two parts)
- **Plan (stage 1):** TWO videos (series plan): Part 1 "Networks run by software" (pages 1–3 + 5–8: planes, SDN, IaC, source control, SD-WAN, zero trust, SASE/SSE; docs/video-plans/network-plus-1-8.md, also the shared map, learning path, np-1-8.js specs and chapter/lab alignment list; cold open = an infected laptop hunted switch by switch, payoff = one controller policy) and Part 2 "New wrappers, new addresses" (pages 4 + 9–11: VXLAN, IPv6, transition; network-plus-1-8b.md; cold open = two tenants with the same private range + IPv4 exhaustion, payoff = VNIs + NAT64/DNS64). Homework: Part 1 reading only; Part 2 pages + Labs 23, 24, 25 (Lab 25 opens Lab 24's file) + quiz. Two planners in parallel, then reconciled (v1.1: one np-1-8.js spec, scene files np-1-8a…e, map items in teaching order, word + beat cue keys, hex spoken digit by digit). Plan review (stage 2): five reviews (beginner 50/50 quiz items taught; SME 1 wrong spoken claim (2001:db8:: called routable), 3 wrong on-screen (drift "fails: 3" counting offline routers, a one-line diff called three lines, a ruler segment twice its width); teacher 4 MUSTs; motion 25 MUSTs, all geometry; phone 24 MUSTs). v2 written by two editors. Confirmation round: all five APPROVE WITH CHANGES (playbook card shows page 7's new banner, the conflict diffs differ only on the name line, eui64 b2 names the universal/local bit, Packet Tracer doesn't fall back to GRE on its own, no scaled WrapBars, coordinate fixes). Both plans APPROVED 2026-12-18 — v3 (Part 1 26 scenes / 164 beats / 5,789 words ≈ 36 min; Part 2 26 / 149 / 5,772 ≈ 35.6 min). Build (stage 3): lesson data generated from the plans (ch-1-8-lesson.js exports CHAPTER_1_8_MAP, ch-1-8b-lesson.js; saydiff 0; registered as a two-part draft array with PATHS['1.8']; lessons.js `also` entries may be [from, to] pairs and the pages label collapses them into ranges ("Read pages 1–3 + 5–8"); every earlier chapter's class plan and learning path unchanged). Shared drawings built (np-1-8.js: ClinicWan + clinicGeo, Laptop, FeatureTracker, WrapBar, HexTiles; StoryGlyph gear/keycard/dashboard/moon/envelope, Glyph phone, BlockLine tickFmt, header-fields ruler groupCues/pWrap/total, LanMap addr2, homework footnote under six rows; subtitles keep spoken hex groups and "colon" runs on one line; 19,310 frames of 1.1–1.7 and 2.2 render identically before and after). Stub scene files np-1-8a…e. New SPOKEN rules: hex letter A as "eh" in hex contexts (VM-A, customer A, "zero A", "A B", "A six"), quad-A / an A record, PoP(s) → pop(s), SASE → sassy (first mention spelled), CASB → caz-bee, EVPN, ICMPv6, NAT64 one way. Narration recorded (Heart; Part 1 164 beats 36.5 min, Part 2 149 beats 37.0 min) and uploaded to the `lessons` bucket at network-plus/1-8 and 1-8b; static PASS. Five scene builders done (np-1-8a: open … upgrades with AlertCard/PlaneStack/CtrlMap/PolicyCard/Fleet exported for b; np-1-8b: git … final; np-1-8c: open, VXLAN scenes, a headers-mtu wrapper, tenants, dci (+ MtuBar, WB_DECK_18B, VmChip, TenantBox); np-1-8d: ipv6-why … no-broadcast (+ HexTable); np-1-8e: slaac … final); every preview frame lint-clean (840 + 976 + 594 + 614 + 742). Narration fix queued: shorten b6 says "six groups of zeros" for an address with five. First run.sh FAILED (Part 1: 15 = PoP labels under rule chips, parcels sliding in from off-frame, a reach ring past the edge, SW1 under the gate, a 7.0 s still in next1; Part 2: 6 = the NDP broadcast/RA rings past the frame, a blank final b2 frame) → all fixed by the builders (rule chips stop under the PoP cloud, objects start inside the frame and fade in, faded rings removed from the DOM, empty look-alike rows on the board's cue, next1 tag pills on «stretch» / «types»); re-run PASS (Part 1 36.5 min, 0 layout findings, longest still 6.1 s borderline in map; Part 2 37.0 min, 0 findings, 4.8 s). Review packs built (pack.sh/quizpack.mjs now take a page list, e.g. "1-3,5-8", because Part 1's pages aren't one range); panel round 1 (five reviewers × two parts) running.
- **Chapter/lab alignment applied:** ch-1-8.js page 7 playbook banner = Lab 25's "Brightwater Veterinary network. Authorized staff only.", page 9 "any unused value would do" (no "North's clinic number"), page 10 the NAT64 example names WebHost (not legacy.example), page 3 "only slower" (4% loss is not "a little"); Lab 23 step 6's example plan gives South 2001:db8:10:120::/64, the prefix Lab 24 uses.
- **Panel round 1 (all ten reviews done):** SME Part 1 261 claims, 0 wrong (MUSTs: the decision point decides before the enforcement point acts, local breakout tied to application awareness, drift = the intended config, the boot-image step in upgrades); SME Part 2 256 claims, 1 wrong (shorten b6 said "six groups of zeros" for five); beginner 30/30 and 18/20 taught (the 2 misses were Part 1 topics). Narration: Part 1 31 changes + 5 splits (164 → 170 beats), Part 2 19 changes + 7 splits (149 → 156); chapter text aligned (page 3 backhauling, page 5 PDP before PEP, page 7 boot-image step). Re-recorded and uploaded: Part 1 38.2 min, Part 2 38.5 min; static PASS. teach.js: class-plan homework `afterRows` (the three labs as dashed tiles under "Next class", Lab 25 brightens on its words, a chain arrow 24 → 25), the pages row lays out by measured width, recap pills sized to their text, the intro progress bar stops short of the "opens …" line (fixes the same two bugs in 1.4 Part 2 and 1.7 Parts 2–3: 20 of 19,310 earlier frames changed, each for the better). Map b2's three tags moved off Part 2's card on phones. Next: the five scene builders apply their round-1 lists, then run.sh, round 2 (motion + phone), ship.
- **Round-1 visual fixes (2026-12-19):** all five builders done (np-1-8a…e; every builder preview frame lint clean, static PASS). Not done, for round 2 to judge: shared-code asks (FeatureTracker slot label without fill + pill width from measured text, ClinicWan phone link labels, np-1-1 hfLayout table top, np-1-5 DockChip bold width), sdn-nav scene tiles and the quarantine label on phones, sd-wan transport labels, three NICE IPv6 items (invalid-address drop-in, phone hex decimal line, empty lower frame).
- **Round 2 (motion + phone, both parts):** all four reviews done. Part 1: phone 15 of 16 round-1 items fixed, motion 19 of 22 MUST parts fixed + 3 partly; new MUSTs (phone feature names missing in five scenes, drift b5 green before the narration flags the two routers, a ✓ turning "CASB" into "CASE", tuesday b8 recap lighting nothing on «breakout» / «policy») fixed by builders a and b with the SHOULDs. Part 2: motion 20 of 24 round-1 MUST parts fixed + 4 partly, phone 15 fixed; new MUSTs (open b3 near-empty while "thirty-two bits" is said, tenants still a text table, which-tool phone answers half a row low, tunnel's IPv4 label on the wrong link) fixed by builders c, d and e. Shared (all videos): subtitles keep a short spoken number ("two point one", ≤ 36 characters) on one wrapped line; a phone map's folded done-part row steps back to its title 3.5 s after its last recap chip. Not done (NICE): homework reading-row highlight per evening, exam pins with digits (owner's rule), full file names in the Part 2 footnote (too wide).
- **Shared changes (all videos):** `keepNumbersTogether` (LessonAnims.js) now keeps a short spoken number (≤ 36 characters, e.g. "two point one") on one subtitle line even across dot/slash/point/colon; longer runs (a full dotted address) may still break there. teach.js part-map: on phones a folded part row that showed a recap chip goes back to the part's title once the last chip has been read (3.5 s), so the closing map ends on "Part 1: … ✓". Class-plan (teach agent): dashed `afterRows` lab tiles under "Next class", the pages row laid out by measured width, recap pills at least text width + 28, the intro progress bar stops short of the "opens …" line, phone 8-row line spacing.
- **Shipped (2026-12-19):** `draft` removed from both 1.8 entries in lessons.js. Final run.sh on one fresh build: Part 1 PASS (38.2 min, 0 findings, longest still 5.7 s), Part 2 PASS (38.5 min, 0 findings, 4.8 s). Regression on the same build: 1.7 Parts 1–3 PASS (0 new; 5.3 / 4.8 / 5.2 s) and 1.6, 1.5, 1.4 Parts 1–2, 1.3, 1.2, 1.1 Parts 1–2 PASS (0 new layout findings; 1.1 Part 2 shows two 6.1 s borderline stills, the usual sampling noise).
- **Left for later (not blocking):** shared-drawing asks from the builders (FeatureTracker slot label without fill + pill width from measured text, ClinicWan phone link labels, np-1-1 hfLayout table top, np-1-5 DockChip bold width); the homework reading row could highlight per evening; minor nat64 hex-label spacing; holdAfter on long recap beats.

### Phase 226 — Chapter 1.7 videos (SHIPPED 2026-12-18, three parts)
- **Plan (stage 1):** THREE videos, as the series plan recommends for the subnetting chapter: Part 1 "Reading an IPv4 address" (pages 1–4; docs/video-plans/network-plus-1-7.md, also holds the shared map, learning path and np-1-7.js specs; DRAFT v1: 21 scenes, 98 beats, 3,859 words ≈ 24 min; cold open = Scenario 2's PC at .70 with a /26 mask), Part 2 "Carving, combining, and special addresses" (pages 5–10 + scenarios 1, 3, 4; network-plus-1-7b.md; 21 scenes, 116 beats, 4,574 words ≈ 28 min; cold open = Dana's 172.16.40.0/24 for the new building), Part 3 "Subnetting workout" (the ten patterns + quick reference; network-plus-1-7c.md; 19 scenes, 135 beats, 4,544 words ≈ 27 min; one scene per pattern, each with a new twin problem and a visible countdown so it works without pauses). Three planners in parallel from one brief; every number checked with Python ipaddress. Reconciled (v1.1): one shared np-1-7.js spec (BitCells, MaskLine, AndLadder, BlockLine, AddrTiles, AddressCard, LanMap, PowRow, MaskLadder, PowLadder, AddrGrid, BitStrip), scene files np-1-7a…g + np-1-7w (workout shell), class-plan doneSummary/laterSummary, part-map wrapItems/recaps, lab short names end at "?", one PATHS block, Part 2 now teaches placing Lab 21's imaging room (.240/28); chapter/lab alignment list A1–A9 in Part 1's file. Plan review (stage 2): all five reviews graded GOOD (beginner 55/55 quiz items TAUGHT; SME 1,021 claims, arithmetic clean, 2 WRONG: "shortest prefix" for /21 (also chapter page 7) and Lab 22's "too-short /23"; teacher 4 MUSTs incl. the new building's block never spoken; motion 34 MUSTs, all layout/mechanics, no pacing risk; phone 16 MUSTs + 13 subtitle rewrites). v2 being written by three editors (Part 1 owns the shared spec and merges the others' requests); Parts 2 and 3 v2 done (Part 2: 21 scenes, 120 beats, 4,806 words; Part 3: 19 scenes, 135 beats, 4,551 words). Part 1 v2 done (21 scenes, 98 beats, 4,003 words ≈ 25 min) with the merged shared spec (BlockLine core + NumberLine / PlanBar / SplitBar wrappers, AndLadder (bits) + DecLadder, AddrGrid absorbs WasteGrid/SlotBox, LookAlikes absorbs PairList, StepList shared, CC9 homework `footNote`). Chapter/lab alignment applied: ch-1-7.js page 1 "the first of those faults, a mask that's too big", page 6 smallest-first wording (a hole in the middle, not "a gap only small subnets can use"), page 7 North grows from one LAN to four and "the longest single prefix… (the smallest single block)", page 9 Loopback0 "stays up unless shut down", page 11 counts the router (13 → /28), page 12 Scenario 2 "as far as the PC can tell" (+ the OS caveat), page 1 area-code wording; practice: QUIZ 21 and the ordering check point at the pages that teach them; Lab 21 imaging room = 12 devices plus the router; Lab 22 description "too-long /23". Confirmation round: beginner APPROVE (55/55 still taught from the narration alone), SME / teacher / motion / phone APPROVE WITH CHANGES (nothing structural: doc quiz numbers, "with neither on, the subnet starts at zero", the workout's 45 minutes is for the two pages, five subtitle rewordings for 360-px phones, coordinate fixes for overlaps the v2 edits made, desktop octet label end-anchored, CC3 labPanel top = max(default, rows bottom + 14), a LanMap mini ghost slot). All three plans APPROVED 2026-12-18 — v3 (Part 1 21 scenes / 98 beats / 3,999 words; Part 2 21 / 120 / 4,833; Part 3 19 / 135 / 4,558; ≈ 25 + 29 + 27 min). Build (stage 3) running: lesson data generated from the plan text (ch-1-7-lesson.js exports CHAPTER_1_7_MAP + LAB_DESC_1_7, ch-1-7b-lesson.js, ch-1-7c-lesson.js; say-diff 0 mismatches; static PASS in draft mode), registered in lessons.js as a three-part draft ARRAY with PATHS['1.7'] (video 1 → pages 1–4 → video 2 → pages 5–10 + 12 → Labs 20–22 → video 3 → pages 11 + 13 → quiz); lessons.js gains `pagesStepLabel`/`pagesStepLast` (a pages step's `also: [n]`) and `labShortName` (a lab's short name also ends at the first "?": Lab 20 = "What Kind of Address Is That?"; every other lab's short name unchanged), used by classPlan and LearningPath.js; every earlier chapter's classPlan output identical. New SPOKEN rules: class/Host A → eh, "A is huge", "A was slash", ANDs/ANDed, RFC1918 → "R F C nineteen eighteen", OSPF → "O S P F". Shared drawings built (np-1-7.js: bitGeo/BitCells, MaskLine, AndLadder, DecLadder, BlockLine core + NumberLine/PlanBar/SplitBar, AddrTiles, AddressCard, LanMap full/mini/center, PowRow, MaskLadder, PowLadder, BitStrip, AddrGrid, LookAlikes, StepList; np-1-7w.js: WorkoutFrame, Countdown, AnswerRows, the `workout-card` shell with registerWorkoutStage; teach.js summary rows (doneSummary/laterSummary), labPanel {d,p} + auto top, part-map wrapItems/recaps/recapGlow, homework footNote, title pLines; Glyph router/mask/printer/cardreader, StoryGlyph pencil/paper; stub scene files np-1-7a…g). Regression: 1.1–1.6 class-plan, part-map and title frames byte-identical before and after. Player: exam pins may start "On the exam," too; lab cards use labShortName. Narration recorded (Heart; Part 1 98 beats 23.6 min, Part 2 120 beats 29.3 min, Part 3 135 beats 28.0 min) and uploaded to the `lessons` bucket at network-plus/1-7, 1-7b and 1-7c (353/353); minutes set to 24 / 29 / 28; static PASS (0 fail). All seven scene builders done (np-1-7a…g; every scene previewed beat by beat on desktop and phone with the real word times, lint clean apart from a few sub-second mid-motion frames). Exam-pin beats hold the previous beat's finished picture. Builders' notes on shared-drawing gaps they worked around locally (BlockLine window clamp + netTag under bcTag leader, LanMap center name/hull, AndLadder row mark past the margin, ThreeNums/DeckDots/MaskLadder/AddrGrid missing options) are in the scratchpad reports for a later fold-in. Part 3 built (np-1-7e: open, toolkit, patterns 1–3; np-1-7f: patterns 4–7; np-1-7g: patterns 8–10, quickref, final; 1,200+ preview frames lint-clean). Workout shell (np-1-7w.js): its twin fade never applied (the work area's opacity was always 1), so each pattern stage fades its own work on the twin cue; the countdown's "⏸" glyph drew as a box in some fonts, so the pause sign is now two drawn bars.
- **Panel round 1:** all fifteen reviews done and graded GOOD (five per part). Part 1: SME 208 claims, 0 wrong; Part 2: SME 306 claims, 0 wrong (loopback b1's "the fault is further out" left out the PC's own settings, North's four networks were drawn under South); Part 3: SME 304 claims, 0 wrong (stale h/b/block values after a new card, CIDR "anywhere" vs the boundary rule, the summary shortcut without its power-of-two condition); beginner quizzes 55/55 / 47/55 / 45/55 TAUGHT. Findings consolidated per part into narration + per-builder fix lists (scratchpad l17/r1). Part 1: 21 narration changes (hosts b4 and tiny b3 split; recorded); Part 2: 35 (boundaries b10 and private b6 added; recording). Shared fixes made: subtitles keep the words of one spoken number on one line (`keepNumbersTogether`, all videos); Txt draws Unicode superscripts as raised ordinary digits (`supSpans`, exported in KIT; only chapter 1.7 uses superscripts); part-map recap chips draw at full strength on a dimmed card and show inside an open phone card; Part 1's plan shows the real ten rows instead of the one-row summary; Part 1's closing map types the three tools as recap chips; Records drawn as a server in np-1-7.js; new SPOKEN rules "A was huge", "A is slash". Chapter text: page 7 CIDR "any prefix length, not just /8, /16 and /24 (each block still starts on a multiple of its own size)", page 6 "(up to a /30)", page 8 "the whole IPv4 space is only about 4.3 billion", page 9 loopback success case + ticket 3 "it has a real address… so getting an address worked", page 12 Scenario 2 "could still reach a neighbor… if there were one"; quiz "Which prefix gives the smallest subnet that still fits them?"; Lab 30's briefing says the imaging room's /28 is still on paper, so ImagingPC borrows a lab /27 address.
- **Round 2 (motion + phone, all three parts, all graded GOOD):** every new MUST fixed by the seven scene builders and the lead (recap chips on the closing maps, the phone chip "N · your turn" on workout twins, MaskLadder outside tile and AddressCard row outline on phones, the Part 2 two-questions/boundaries blank openings, the subnet card shown only once its words arrive); four Part 2 lines re-recorded (private b3/b5, loopback b6, homework b2).
- **Shipped (2026-12-18):** `draft` removed from the three 1.7 entries in lessons.js. Final run.sh on one fresh build: Part 1 PASS (25.0 min, 0 new / 1 accepted, longest still 5.3 s), Part 2 PASS (30.9 min, 0 findings, 5.3 s), Part 3 PASS (29.4 min, 0 findings, 5.3 s). Regression on the same build (the shared subtitle, superscript and part-map changes touch every video): 1.6 PASS, 1.5 PASS, 1.4 Part 1 PASS, 1.4 Part 2 PASS (4.8 s), 1.3 PASS (5.7 s), 1.2 PASS (5.7 s, 0 mark flags), 1.1 Part 1 PASS (5.7 s), 1.1 Part 2 PASS (5.7 s). Process notes in docs/video-review-panel.md. Next: chapter 1.8 (two parts) with the same process.
- **Left for later (not blocking):** fold builder a's PowRowL and builder e's phone powers grid into the shared PowRow; a NumberLine stub-gap option; "256" end ticks on the block lines; a camera push on pattern 9.

### Phase 225 — Chapter 1.6 video (SHIPPED 2026-12-18)
- **Plan (stage 1):** docs/video-plans/network-plus-1-6.md DRAFT v1: one video, 22 scenes, 134 beats, ~4,750 words ≈ 30 min (Saturday SW1 outage cold open; star, hub-and-spoke, point to point, mesh, the HQ/North/South clinics, hybrid, three-tier walk, collapsed core, spine and leaf, loops, fabric maths, north-south vs east-west, microsegmentation). Plan review (stage 2): five reviews done; v2 written (22 scenes, 138 beats, ~5,160 words ≈ 32–33 min); confirmation round: all five APPROVE WITH CHANGES; plan v3 APPROVED 2026-12-13 (22 scenes, 138 beats, ~5,180 words ≈ 32–33 min). Build (stage 3) running: lesson data written (ch-1-6-lesson.js, 22 scenes, 138 beats, 5,176 words, draft; say-diff 0, static PASS in draft mode), narration recorded (Heart, 138 beats, 30.7 min) and uploaded to the `lessons` bucket at network-plus/1-6, minutes set to 31; shared drawings built (np-1-6.js: BrightMap, FourQs, SiteBox, ShapeNet, MeshRing, PartialMesh, WirelessRow, TierStack, Fabric, LoopTri, LeafLoop, FlowView, Ladder, StoryGlyph; 11 new Glyph kinds; Whiteboard `deck`; class-plan `descAppend` lists; regression run.sh PASS with 0 new findings on 1.1 ×2, 1.2, 1.3, 1.4 ×2, 1.5); four scene builders (np-1-6a … d) running (all four done; every builder frame lint-clean); first run.sh FAILED (3: a 10.5 s still in shape b1 whose changes the scan can't see, a 7.9 s still in homework b4 because `rowPulseMore`/`rowPulseAll` were never built (now in teach.js), a hidden TTL label on phone loops b5); fixed (each device drop flashes red with its link greying; shape b1 tab captions + packet chip; loops b5 one TTL chip at a time); run.sh now PASS (30.7 min, 0 findings, longest still 5.3 s). Panel round 1 done (all five graded GOOD; SME 257 claims, 2 WRONG: loops b4 said and drew 6 blocked links where a 2-leaf × 4-spine tree blocks 3, mesh "× 4+" bracket on the ports column; beginner quiz 39/39 TAUGHT). Round-1 narration: 28 lines rewritten + loops b6 split off (re-recorded + uploaded, 139 beats, 31.6 min; microseg b3 also says the Records server now; all four builders fixed every round-1 item; run.sh PASS again (31.6 min, 0 findings, longest still 5.2 s); round 2 (motion + phone) running; phone round 2: all 5 MUSTs fixed, new MUSTs = /31 labels left on the real map, loops b4 pill never answered, homework order (Lab 18 first) contradicting every lab list → homework rebalanced in lab-number order instead (Day 1 all ten pages ≈ 80 min, Day 2 Labs 17 + 18 ≈ 95 min, Day 3 Lab 19 + quiz), 4 homework lines re-recorded; round-2 fixes done by all four builders (cdp port labels and one version pill, star pills off the labels, /31 shown as a what-if only, hybrid label clear of the tunnel, TTL 64→63→62, "effectively 1 of 4", idle links at 35%, chips stop at the core, 6 × 3 = 18 built on its words, +1 spine = +5 cables, microseg cloud example neutral, phone Lab 17 "keep the save"); STP count, SPOF still a SPOF after spare + UPS, star cost question, partial mesh in the recap, simpler /30 /31, north-south by the edge first, microseg on Brightwater's booking server + Records as in the book, homework Day 1 = pages 1–5 + Lab 18, Local Intrfce, no cdp enable spoken); chapter page 3 backup line now "once R1 has a route (2.1)"; re-recording; a done (open, shape, cdp, star, hub-spoke; 446 frames lint-clean), d done (fabric-math, flows, microseg, final; 352 preview frames lint-clean); class-plan intro lab rows: right-hand lines centred on the row height so taller rows (1.6 `heights`) keep them clear of the progress bar. Pronunciation checked in context; new SPOKEN rules: LAN/LANs → lan(s), WANs → wans, 2911 → twenty-nine eleven, "Local intf" → local interface, /30s → slash thirties, SPOF → S P O F, ECMP → E C M P, "Fas 0/5" → fast ethernet zero slash five, "Gig and Fas" → gig and fass, letter A in "A, B, C, and D", "The A to B", "Building A". Chapter page 8: the triangle storm now says frames circle both ways round and every new broadcast adds copies that never die. Chapter 1.6 text fixed from the SME plan review: the Saturday outage also took down the annex (page 2), the spare switch covers a dead switch/PSU and the UPS a short power cut (page 2), AnnexSW is an access switch too (page 7), Spanning Tree blocks links and routed fabrics need no blocking because routers don't flood and pick loop-free paths with TTL as the safety net (page 8 + review), Riverside named (page 8), the data-center fiber is one of the mesh's three links (page 5), a hub repeats out every OTHER port, six PCs, "Gig 0/1" as CDP prints it (page 1).
- **Shipped (2026-12-18):** `draft` removed from 1.6 in lessons.js. Final run.sh PASS (31.5 min, 0 layout findings, 0 mark flags, longest still 5.3 s). Regression on the same build: 1.4 Part 1 PASS (0 new, 5.7 s), 1.4 Part 2 PASS (0 new, 4.8 s), 1.3 PASS (6.1 s borderline in sg-lists, unchanged scene), 1.2 PASS (0 new / 10 accepted, 5.3 s), 1.1 Part 1 PASS (0 new / 24 accepted, 5.7 s), 1.1 Part 2 PASS, 1.5 PASS (0 new / 15 accepted, 4.8 s; one run under load reported a 10.5 s still in the Cat ladder that a re-run didn't reproduce, so it was sampling noise). Process notes are in docs/video-review-panel.md. Next: chapter 1.7 with the same process.
- **Left for later (not blocking):** teacher marks (0 in this video); local helpers in np-1-6a…d that could move to shared drawings (TagPill, CdpTable, AnnChip, FlowArrow, offsetPath, Balance, GlowText, MonoLine); the stillness scan can't see fill-only changes, so a scene that only recolours needs a visible move too.

### Phase 224 — Chapter 1.5 video (SHIPPED 2026-12-13)
- **What:** the chapter 1.5 "Copper, Glass, and Radio" class video: ONE video, 22 scenes, 120 beats, 6,203 words, 38.2 min of narration (Heart), written from the APPROVED plan docs/video-plans/network-plus-1-5.md (v3 + the panel round 1 narration edits in its Review log). Files: `ch-1-5-lesson.js` (exports CHAPTER_1_5_MAP, LAB_DESC_1_5) + `ch-1-5-audio.js` (bucket `lessons` at network-plus/1-5); animations `lessonAnims/np-1-5.js` (shared drawings) and `np-1-5a.js` … `np-1-5d.js` (one builder file per scene group). Homework: pages 1–6, then 7–12 + Lab 14, then Labs 15–16 + the quiz; next class 1.6.
- **Plan stage:** five-agent plan review (all PASS; SME found 3 wrong facts: the letter-A Wi-Fi trick breaks on 802.11ax, GEO one-way vs round trip, a 10/100 pair drawn as the broken one), v2 by an editor, a confirmation round (all APPROVE WITH CHANGES), v3 approved. Chapter text aligned with the video (strand "about as thin as a human hair", "one backhoe is very unlikely to cut both lines", multimode light sources: LEDs on older gear, low-cost lasers today, higher Wi-Fi bands carry more data because they have room for wider channels); Lab 14 now asks for an indoor/outdoor OFNP cable; Lab 16 step 1 explains SW1's desk ports top out at 100 Mbps.
- **Build:** lesson data + shared drawings in parallel, then four scene builders working from preview renders at real word times (per-scene lint before the full run). First run.sh FAILED (21: blank openings, a 7 s still, NaN polylines from `A.since()` returning ±Infinity for another beat's cue, the Earth arc past the frame) → fixed → PASS.
- **Panel round 1 (all five PASS):** SME 284 claims, 0 wrong; MUSTs across the panel included twist b3 still showing "noise left", an indoor/outdoor rating for the annex fiber, the Wi-Fi trick overwriting the speed column, "lanes" meaning two things, no Brightwater Wi-Fi example, Cat 5 told two ways, GEO numbers that disagreed, two scenes that had turned into text slides (fiber-modes b4, dac b4), a 16 s empty box (names b0), the GEO payoff missing on phones. 29 narration lines rewritten (fiber-modes b6 split into two beats), 120 beats re-recorded, all visuals fixed by the four builders.
- **Round 2 (motion + phone):** motion 21 of 30 round-1 items fixed + 6 partly; phone 6 of 7 MUSTs fixed. New MUSTs: the Wi-Fi road's lanes drawn across the road, success-case bars filled red, the plenum "one rule" the smallest thing on screen, names b0 placeholder, fiber reach rulers out of proportion (multimode looked ¾ of single-mode), the Cat 5e ★ with no legend (and a different meaning later), pulses drawn in a slot labelled 0, subtitle splits. All fixed; final run.sh PASS (38.2 min, 0 new findings, 15 accepted = the Earth arc / LEO band in sky and the Wi-Fi room discs clipped by their rooms, plus one quiet twist b1 frame that shows the cable and its title; longest still 4.8 s); regression PASS on 1.1 ×2, 1.2, 1.3, 1.4 ×2.
- **Shared changes (all videos):** `phraseChunks` (LessonAnims.js) — a subtitle chunk no longer ends on a modal verb, pronoun or connective (can, must, she, where, which, if, but…), "it" is weak only as a subject ("and it / can"), a particle stays with its verb ("pick up /", "push it in /", "parking lot /", "comes in, /", "side by side /"), a spoken number keeps its unit ("six point nine gigabits") and a leading "point"/"dot" is not read as part of a number; 38 phrases changed across the earlier videos, each one for the better. np-1-2.js `Glyph` kinds twist, coax, fiber, optic, dish, tower, motor, tablet, star-topo, spine-leaf; `MediaIcon` `mono` (in KIT); np-1-4.js LabStrip `sub`/`subP`; teach.js ClassPlan `rowDesc` (+ phone form), `sub {d,p}`, `subCue`, `descAppend` with a line index, `rowGlyphs`, `subCues`, `lineCues.desc` for non-lab rows. generate.py SPOKEN rules: 802.x names ("eight oh two dot three", letters spelled, a → "eh"), "the A and the A C", "ax starts with an A", "position A", "a for augmented", BASE-ER, AOC, DAC/DACs ("dack"), eSIM, ST, OM1–5, OS1/2, OFNP, SANs, LEO, GEO's, CompTIA, coax ("co-ax"), twinaxial, and "use" read as the verb after optics/points/networks/links/even/never/long/X.
- **Left for later (not blocking):** teacher marks (0 in this video); PairRun has no colour option for EMI strokes (np-1-5a draws amber rays locally); the homework's Lab 14 row doesn't name the file it saves; the video doesn't say whether Packet Tracer can show the fiber polarity swap; builder follow-ups in the shared drawings (PairRun wire order, AnnexMap label push, Dac sideways ends, Section bandLabels, OrbitView van/scale break, FiberRun number tags); `OneWay` helper and dac `grid`/`gridPhone` fields unused.

### Phase 223 — Chapter 1.4 video (SHIPPED, two parts)
- **Plan (stage 1):** docs/video-plans/network-plus-1-4.md, DRAFT v1: 7,747 words ≈ 43–45 min recorded, so TWO parts by the standard (over ~40 min): Part 1 "Doors and everyday services" (pages 1–6, Lab 11, ~23 min), Part 2 "Watching, tunnels, and who gets the packet" (pages 7–13, Labs 12–13 + quiz, ~21 min). Story: a firewall log line DENY TCP 192.168.10.11:51544 → 10.20.1.10:443 and a contractor's wrong "allow source port 443" rule (Part 1); two tickets, phones that ring with no sound (RTP blocked) and a VPN that's up but passes nothing (ESP is protocol 50, no port) (Part 2). All 31 leaf bullets and every quiz item mapped to a scene. 
- **Plan review (stage 2):** five agents reviewed v1 in parallel (all passed grading); an editor wrote v2 from all five reviews, and a confirmation round returned APPROVE WITH CHANGES from every reviewer (SME 1 line: Lab 11 is FrontDesk → Records, not "this exact exchange"; teacher 4 lines incl. "seal" spoken before it's recalled and the 45-word GRE sentence split; beginner 3 lines; motion 17 and phone 18 layout items, mostly new overlaps the v2 fixes created plus stale v1 SHOW text).
- **Plan v3 APPROVED (2026-12-11):** 33 scenes, 176 beats, 8,246 words (Part 1 4,293 ≈ 24–25 min, Part 2 3,953 ≈ 22–23 min); plancheck clean (no missing cue words, no repeated cue keys, no gap over 14 words). Shared component changes it needs: HeaderFields `cols[1].phoneCue` (backward compatible, 1.1 unchanged), DoorBuilding with `y_top`, class-plan per-row heights.
- **Pronunciation (stage 4 prep):** every watch-list word phonemized in its plan sentence; new SPOKEN fixes in generate.py because the voice flipped between readings by context: IANA → eye-anna, IMAP → eye-map, SIP → sip, GRE → G R E, IKE → ike, AH → eh aitch (a bare A reads as "uh"), ESP → E S P, IGMP → I G M P, VoIP → voyp. SQL keeps the existing "S Q L" so every video says it the same way.
- **Lesson data written** from the approved plan (generated from the plan text, so every SAY and cue is transcribed, not retyped): ch-1-4-lesson.js (Part 1: 18 scenes, 93 beats, 4,293 words) and ch-1-4b-lesson.js (Part 2: 16 scenes, 83 beats, 3,953 words); say-diff against the plan 0 mismatches; static check 0 FAIL in draft mode. Registered in lessons.js as a two-part ARRAY, both `draft: true`, with the custom learning path (video 1 → pages 1–6 → Lab 11 → video 2 → pages 7–13 → Labs 12–13 → quiz). Narration recording from it now. Shared component changes (class-plan, part-map, title-icons, HeaderFields phoneCue, RuleRows/Tube/TicketCard moved to shared exports, new Glyphs) are being built and regression-checked against 1.1–1.3 (work in progress on the branch).

- **Shared drawings done + narration recorded (2026-12-11):** component changes 2–10 landed (TicketCard/ticketShot in KIT, PartMap + ClassPlan options with aliases for the lesson data's names, LabPanel, title-icons moved to teach.js, HeaderFields `cols[1].phoneCue`, six new Glyph kinds, shared helpers exported from np-1-3.js) and the new np-1-4.js (EdgeStrip, DoorBuilding, LogLines, MsgLadder, PacketBar, LabStrip). Regression: run.sh PASS with 0 new findings on 1.1 Part 1, 1.1 Part 2, 1.2 and 1.3, and every animation frame is pixel-identical to a capture taken before the change. Narration recorded with Heart (Part 1: 93 beats, 26.8 min; Part 2: 83 beats, 25.3 min), uploaded to the `lessons` bucket (network-plus/1-4 and network-plus/1-4b) and wired into lessons.js; static check PASS on both parts. Still draft: the six scene files np-1-4a … np-1-4f are being built in parallel (WIP commits on the branch only; all six scene files built (every builder preview frame lint clean); part lengths set to the recorded 27 and 25 min; run.sh: Part 2 PASS first time; Part 1 had 3 findings (a blank phone moment in ping-fail b4, an invisible key label widening its box past the phone edge, an 8.7 s still in web-email b0), fixed; run.sh now PASSES on both parts (Part 1: 0 findings, longest still 4.8 s; Part 2: 0 findings, longest still 6.1 s borderline). Panel round 1 done (all five reports graded PASS; SME: 428 claims, 2 WRONG on screen + 11 imprecise; beginner quiz P1 21/22, P2 24/24). Round-1 fixes: 21 narration lines rewritten and re-recorded (SMTP named before SMTPS, why DHCP fixes port 68, multicast/payload/IP addresses glossed, "of these, only TCP and UDP have ports", syslog "exactly" not "to the millisecond", homework says where the labs are and to split Part 2's), Part 1 retitled "Doors and Everyday Services" (Lab 11 keeps "Every Door Has a Number"), map lights Part 2 topics as named (`peekItemCues`), phone lab panel gets its heading, subtitles never break at an in-word hyphen (all videos), ready-check answers moved out of the beginner's transcript; all six fix agents done (remote-access policy drawn on the diagram, SNMPv3 picture fixed, GRE drawn inside IPsec, vet-hospital analogy as pictures, phone TLS legend and stacked tunnel vs transport, RTP lane, syslog rows on their words, SCTP has ports, crossing port swap), every builder frame lint clean; re-recorded audio uploaded; static check PASS on both parts with every line recorded; run.sh PASS on both (Part 1 27.3 min, 0 findings, longest still 5.7 s; Part 2 25.9 min, 0 findings, longest still 4.8 s); round 2 phone review: all 3 round-1 phone MUSTs fixed; its new items fixed in shared code (subtitles split long lists by a character budget so "debugging" is never cut, the phone map opens Part 2 and lights its topics as named (`peekItemCues` + phone swap), homework preview rows no longer sit 15 px right while dim, phone lab panel padded); motion round 2: 33 round-1 items fixed, 5 partly; new MUSTs (ipsec b7 empty opening, anycast "Clinic" label, port-list b7 highlights piling up) + SHOULDs fixed by four agents (every MUST, SHOULD and NICE; all their preview frames lint clean); shared: closing-map done ring moved onto the bullet, Lab 11 panel steps in two columns with the save note as a footer, dim preview rows stay in place).
- **Shipped (2026-12-12):** final run.sh PASS on both parts (Part 1 27.3 min, 0 new findings, 0 mark flags, longest still 5.7 s; Part 2 25.9 min, 0 new findings, longest still 4.8 s) and regression PASS on every earlier video after the shared changes (1.1 Part 1 0 new / 24 accepted, longest 6.1 s borderline; 1.1 Part 2 0 new / 46 accepted, 6.1 s borderline ×2; 1.2 0 new / 10 accepted, 5.7 s; 1.3 0 new, 5.7 s). `draft` removed from both 1.4 entries in lessons.js, so both parts are live. Next: chapter 1.5 with the same process.

### Phase 222 — A process that gets videos right the first time, and the 1.3 video made with it
- **Request (user, 2026-12-10):** "let's help insure that videos are being built with top quality from here on out without spending 3 days to fix issues for 3 videos." Decisions: one video per chapter up to ~40 minutes ("if something needs more time to explain thoroughly, take the time"); chapters in order 1 → 5; the full five-reviewer panel on every video; no user script approval: Claude and its agents approve the script and the animation plan before anything is built; do the recommended process changes plus whatever else makes it efficient and consistent.
- **The process:** docs/video-build-standard.md. Stages: read → plan doc (docs/video-plans/<cert>-<chapter>.md: goals, story, scenes, the exact narration, and a said → shown line per beat with its cue word and phone notes) → plan review by five agents (scripts/lesson-review/plan_briefs.py) → build → pronunciation + record → automated gates (scripts/lesson-qa/run.sh must PASS) → look at the frames → full panel on the built video → fix → verify → ship. One consolidated build-rule checklist (teaching, said → shown, motion, phone-first, marks, cues, homework hand-off). docs/network-plus-video-plan.md now says one video per chapter up to ~40 min.
- **Tooling moved into the repo** (it lived in the scratchpad, which a container reset wipes): scripts/lesson-qa (static.mjs, prep.mjs, lib.mjs, report.mjs, run.sh, loader/register, browser/ capture.js + markaudit.js + stillscan.js + mock.js + session.js, baselines/) and scripts/lesson-review (transcript.mjs, quizpack.mjs, reviewpack.py, pack.sh, plan_briefs.py). run.sh handles the traps from Phase 221 (the next-server process, chapter id as 1.3 or 1-3). lessons.js exports `lessonIndex()`.
- **Bugs the new static check found right away:** three class-plan sound effects pointed at words instead of cue keys, so the pop never played (1.1 Part 1 plan b0, Part 2 plan2 b2, 1.2 plan b0); fixed to the `today` cue.
- **Also:** run.sh now runs eslint on the lesson player + animation files as a gate; the four old errors it found are fixed (ClassPlan's `prevO` reassignment and Chip's `cx` reassignment rewritten without mutation, three apostrophes in np-1-2b.js JSX text). The chapter map (`part-map`) lays a single-part chapter's items out in two columns on desktop, so a one-video chapter's ten topics fit. New SPOKEN pronunciations for 1.3: IaaS → eye-as, PaaS → pass, SaaS → sass, NaaS → nass, NAT → nat, WAN → wan (checked with the tokenizer).
- **First full run on 1.2:** mark audit 0 flags, stillness longest 5.7 s; the layout lint (no baseline yet) listed the intended dimmed map behind the CDN cards and one real phone bug from Phase 221: in QoS b3 the three "📞 EF" chips overlapped in the short phone priority queue and the policing blocks fell over the "Backup" label. Fixed: phone chips read "EF" (44 wide, 50 apart) and blocks fall from the queue's bottom edge.
- **1.3 plan review (stage 2, first run of the process):** five agents reviewed the plan in parallel; all passed grading (every scene covered, quotes real; one claim per reviewer spot-checked against the source). Together they found what would otherwise have surfaced after recording: the security list's "known attackers" range (198.51.100.0/24, copied from chapter page 7) contained the update server 198.51.100.10, so first-match would have dropped the 2 a.m. update replies; the VPN route given only to the private subnet while the final scene sent the web server's lookup through it; a web-server address chip on a packet bound for the load balancer; PaaS narration that had the provider patching the app; NAT, ACL, hypervisor and private vs public addresses never explained; ~35 planned still stretches of 6 s+; cue words that would fire on the wrong occurrence; text shown before it was spoken; no phone layout for the densest scenes; the reused title drawing OSI bars and running off the phone frame. An editor agent is writing plan v2 from all five reviews with these decisions: rule 100 → 198.51.100.128/25 (video + chapter page 7), both subnet route tables get the VPN route (the lookup stays at the web server; connectivity explains Lab 10's access-list tunnel tested Records → booking DB), the gateways packet goes to the web server 10.20.1.10.
- **Shared components changed for it (also improve 1.1/1.2):** title scene (`bars: false`, `art: 'cloud'`, wrapped long titles), part-map (single part: "Today's class", phone card grows, `previewCue`), class-plan (rows carry `file` and `time`; phone homework lab rows = "opens <file>" / "~time · purpose"; intro lab rows say the time).
- **Chapter 1.3 text aligned with the labs and the plan review:** the database is 10.20.2.10 and the web server 10.20.1.10 in the worked examples (they were .15 / .21, Lab 8 uses .10); the security list's "known attackers" rule is 198.51.100.128/25 (the /24 contained the update server, so first-match would have dropped the update replies); page 8 says each subnet that needs the clinic gets the VPN route; the PaaS sentence no longer says the platform patches your application.
- **Draft mode for the checks:** `run.sh … --draft` (and `static.mjs --draft`) checks a lesson BEFORE it's recorded: missing or out-of-date recordings become warnings and every timing is the player's own estimate (2.6 words a second, as `beatSeconds`), so visuals can be captured, linted and fixed before recording (lib.mjs `beatTiming`). run.sh now runs from a private copy of itself, because editing it mid-run broke a running check twice. New drawing pieces for 1.3: DevShape `db` (cylinder), Glyphs `door` (internet gateway), `nat` (many arrows merging), `compress` (WAN optimizer).
- **Plan v2 confirmation (round 2):** all five reviewers returned APPROVE WITH CHANGES and asked for no further round (blind beginner: every round-1 item fixed, all 42 quiz items answerable without guessing; teacher: 4 narration edits incl. the first spoken guess being answered by the line before it; SME: 296 claims checked, none wrong, 6 imprecise one-liners, settled the tunnel-bandwidth wording; motion: no gap over 14 words, Heart voice measured at 170–180 wpm so the video records at ~32–34 min, phone camera pans need a map `shift` because the player ignores non-zoom moves, two cues on the wrong occurrence, coordinates; phone: layout numbers, lab rows purpose-first). The editor is applying them as v3 (APPROVED). Class-plan phone lab rows are now purpose-first in 80-unit rows in both modes. 1.2's full check passes on the new build (0 new layout findings, 0 mark flags, longest still 5.7 s).
- **Plan v3 APPROVED** (docs/video-plans/network-plus-1-3.md): 17 scenes, 119 beats, 5,720 words (~32–34 min at the Heart voice's 170–180 wpm). Lesson data written from it (src/data/guides/network-plus/lessons/ch-1-3-lesson.js, every SAY identical to the plan, 772 cue keys, static check PASS in draft mode) and registered in lessons.js as `draft: true`: drafts are hidden from learners unless the build sets NEXT_PUBLIC_DRAFT_LESSONS=1 (run.sh and register.mjs do), so 1.3 can be built and checked on main without showing a half-built video. Five builder agents are writing the scene components in parallel (np-1-3a.js … np-1-3e.js); narration is recording from the approved script at the same time.
- **Verified before merging to main:** all three existing videos pass the full check on the new build with every shared component change (1.1 Part 1: 0 new layout findings / 24 accepted, 0 mark flags, longest still 5.7 s; 1.1 Part 2: 0 / 46, 0, 5.7 s; 1.2: 0 / 10, 0, 5.7 s).
- **1.3 narration recorded** from the approved script (Kokoro Heart, 119 beats, 34.1 min) and uploaded through the gated window (one insert, no approval prompt, 119/119); the static check now passes in full mode (every beat recorded, hashes match). Map/lesson minutes set to 34.
- **Built:** five builder agents wrote the scene files in parallel from the approved plan (np-1-3a.js open/title/cloud-why/shared, np-1-3b.js service-models/deployment/nfv, np-1-3c.js vpc/gateways, np-1-3d.js sg-lists/connectivity, np-1-3e.js scaling/multitenancy/final; np-1-3.js holds the shared VpcMap etc.), all imported by LessonPlayer.js. First full check failed on 4 near-empty frames and 1 phone overlap, then 4 more still stretches; fixed with pictures on the spoken words (the scaling definition, the elasticity icons, "isolated network / you define it" inside the VPC, five empty answer rows for the exam table).
- **Full panel on the built video (all five passed grading):** SME (208 claims, 0 wrong; the video, chapter and Lab 10 disagreed on which subnet uses the tunnel, the video said customers reach the web server directly while the chapter said the load balancer, 49,152 was rounded to "forty-nine thousand", a wrong panel heading), teacher (terms before definitions in sg-lists, an unspoken "final deny", a dangling forward reference, lab caveats mid-class, no praise of method, no half-time check-in), beginner (42/42 quiz answers from the video; lost in the inside global/local lab detail, the "private address" lab shortcut, the port ranges and provider names), motion (the NAT rewrite happened away from the NAT gateway, unlabelled VPN vs Direct Connect facts, the Lab 10 frame buried under six overlays, unfinished-looking placeholders), phone (blank table cells, spoken addresses split across subtitles, the cloud label cut by its outline, the Lab 10 command card missing on phones). Fixes:
  - **Narration** (20 beats rewritten and re-recorded; unchanged beats reused): Dana introduced as the mentor; "the building part" (labs are homework); praise after each think-moment; a spoken half-time point after NFV; the exact 49,152; the final deny said aloud in sg-lists b3; "One is called a security group, the other a security list"; provider names grouped (incl. Oracle's stateful lists); "covers only the private subnet, a smaller version of the real design" for Lab 10; customers come in through the load balancer; the lab-only router names left to the lab; scaling opens on Dana's spring problem; homework says to do Lab 7 first if its file is missing.
  - **Chapter 1.3:** page 5's plan says the load balancer takes customers and the web servers have public addresses too (their rules only accept the load balancer); page 8 says the subnets that need the clinic use the tunnel.
  - **Visuals** (five fix agents, one per file): the packet chip docks at the NAT gateway and is rewritten there, then drops a line into the table; VPN and Direct Connect facts as two labelled cards; a "Who calls it what" panel; implicit deny row lit; both port-range bars labelled; a half-time card; service models table builds column by column with "You"/"Prov." in every phone cell and a labelled "2:00 a.m. patch" tag; an address ruler across the VPC; ghost database "not found: no public address" instead of "blocked"; tenant C no longer warning yellow; and many phone placements.
  - **Shared (all videos):** subtitles never split a spoken address or port (phraseChunks keeps number runs together; 0 splits across all four videos); the phone cloud fits "198.51.100.10"; class-plan `previewRows` (rows faint from the first frame), `labDesc` (what each lab is for, as the teacher says it), the phone quiz row shows the pass mark, short phone rows show one centred line, and the progress bar runs along the row's bottom edge (a thin side bar was too small to count as motion and opened still stretches in 1.1 and 1.2).
- **Round 2 (motion + phone on the changed scenes):** 52 motion items verified fixed; the fixes had made a few new overlaps (fragments of the dimmed web label around the docked chip, "Dana's choice ✓" reading as Direct Connect on phones, the private subnet peeking behind the fact cards, the Lab 9 bonus pill on a heading), fixed in a short third pass by the same agents.
- **Shipped:** `draft: true` removed from 1.3 in lessons.js. Final checks: 1.3 PASS (35.2 min, 0 new layout findings, 0 mark flags, longest still 5.7 s), 1.1 Part 1 PASS (0 new / 24 accepted, 5.7 s), 1.1 Part 2 PASS (0 / 46, two 6.1 s borderlines in scenes this phase didn't touch), 1.2 PASS (0 / 10, 5.7 s). Static checks pass on every lesson.
- **QA tooling fixes:** the capture now starts from an empty frames folder (frames from an earlier, longer run were being mixed into review sheets); reviewpack.py no longer copies the transcript onto itself.

### Phase 221 — Review round 2 follow-up: pictures for what's said, and the lab hand-off
- **Request (user):** do everything recommended from the round-2 nice-to-haves (show what the narration says, and make the lab hand-off clear); decide separately whether small polish items get fixed now or after everything is built.
- **Built:** TCP header SYN-ACK column: the two ports fly across and a "+1" arrow runs from sequence 1000 to ack 1001 (phone: small "was …" lines; `header-fields` `swap` / `arrow` / `was`); Part 1's closing scene is now the chapter map, ticking off Part 1's topics as they're named and moving "You are here" to Part 2 (`part-map` `doneCues` / `moveCue` / `nextItemCues`); the ARP recap shows the gateway on "router's"; both browser tabs' ports at once; "0.0.0.0/0" written into the routing table on its words; 1.2: a tap on the cable and a real customer blocked by the IPS, the transparent proxy's firewall/gateway drawn on the path, QoS voice packets stamped "EF" and kept amber, policing drops into a bin; homework lab rows show the lab's time and start file; lesson link cards have a visible "Open Lab N ▸" / "Read this page ▸" button; ARP devices named like Lab 2 (Exam room .12, Router R1 .1); narration added and re-recorded: amber link light for the first ~30 s is normal (layer1 b5), Cisco's dotted MAC format (layer2 b2), Lab 5 pointer for TTL (Part 2 layer3 b7), with board notes for the first two.
- **No more approvals for audio uploads (user: "Can we make it so I don't have to approve anything"):** the prompts came from Supabase's own confirmation on destructive SQL (DROP), which can't be turned off from Claude Code. The create-then-drop temporary policy is replaced by a permanent GATED policy `lesson_audio_upload_gated` (insert to anon, bucket `lessons`, AND `public.lesson_upload_open()`, a SECURITY DEFINER function, search_path '', that is true only while `private.lesson_upload_window` has a row with open_until in the future; `private` and the table have no client access, RLS on, CHECK caps a window at 30 minutes). Uploading = one INSERT opening a 10-minute window, then upload.py; it closes by itself. The old `tmp_lesson_audio_upload` (still open since the last upload) was dropped (the last confirmation needed); verified: shut → 403 row-level security, open → reaches 409 already-exists on a real file (no stray upload), only the gated policy remains. `.claude/settings.json` now also allows `apply_migration`.
- **Fixed after the capture checks:** the phone chapter map now swaps cards when "You are here" moves (Part 2 slides up and opens with its topics, Part 1 folds to one line; the next part's topics get a tinted bar and a ring as they're named, so the change is visible and not just a font weight); the TCP "was …" notes sit inside their cells on phone, right-aligned before the ≠, instead of on the cell border; the IPS "real customer" now starts on "guesses" (it began on the last word of the beat, so the beat ended before it was blocked), rides above the device labels, stays blocked into the next line and comes back on "Remember that blocked customer?"; phone homework lab lines drop "Packet Tracer · " (and "opens" for long file names) so they fit; the phone tap notes moved into the empty space beside the tap; a ring on the proxy scene is desktop-only (it cut the new Firewall / gateway label on phone); a board note for the Lab 5 sentence in Part 2's layer 3 (it opened an 8.8 s still); a phone overlap from before this round fixed in CDN b2 (the TTL pill now replaces the Miss pill on phone instead of covering it).
- **Checks (final):** cue check passes; build passes; capture lint: nothing new against Phase 220 except a false positive on the tilted ticket's two text lines (checked by eye); mark audit 0 flags (312 / 426 / 285 samples); stillness: longest still 6.1 s (Part 1, the same arp b6 stretch as Phase 220) / 5.7 s / 5.7 s.
- **Gotcha found:** `pkill -f "next start"` doesn't stop the server (the process is named next-server), so a rebuild can leave the old server serving a mix of builds (static chunks 500). Stop it with `pkill -f next-server` before `next start`.

### Phase 220 — Review panel round 2: motion and phone re-review, mark cleanup, and the fixes
- **Request (user):** "Continue": re-run the motion designer and phone learner on all three videos to confirm the round-1 fixes, then the smaller open items.
- **Panel:** 6 round-2 reviews (motion + phone × 1.1 Part 1, 1.1 Part 2, 1.2). Each brief now ends with a re-review addendum: start with a "Round 1 follow-up" table (every round-1 item → FIXED / PARTLY / STILL WRONG / CAN'T TELL, with the tile that proves it), then list new problems, including ones the fixes caused. All 6 passed grading. Reports are saved in the scratchpad (reviews2/); the round's lessons are in docs/video-review-panel.md.
- **What they found:** most round-1 blockers were fixed. New problems: Part 2's layer-7 HTTP row never appeared (a cue-name collision, below), and the TTL count ran behind "Sixty-one". The biggest remaining issue was teacher marks: 262 of them across the three videos, many striking through text, cutting it, circling empty space, or piling up.
- **Mark cleanup (all three videos):** new scratchpad tools: `marklist.mjs` (every merged mark with the time it draws) and `harness/markaudit.js` (seeks to each mark just after it draws, 3 s later, and at the end of its beat, on desktop and phone, and flags `no-target`, `strike` (an underline crossing other text), `cuts` (a ring edge through text), `note-on` (a note on other text) and `crowd` (more than 3 marks on screen)). `markclean.py` then applied the policy: drop flagged marks (phone-only problems → `p: null`), drop the per-item underlines on list beats (map, seven b0, final b0, hop b3), cap every beat at 3 marks, remove the wrong-target marks the reviewers named, and move colliding notes instead of deleting them. About 100 marks removed in total.
- **Cue collisions:** cue names are shared by the whole scene, so a key used in two beats silently takes the LATER beat's time. Part 2's upper b3 `http` was overridden by b4's `http`, so the HTTP row waited for a word in the next beat and never showed. Fixed (b4 → `http4`), the other two duplicates renamed (layer3 `two`, cdn `one`), and the scratchpad cuecheck-merged.mjs now fails on any duplicate cue key in a scene.
- **1.1 Part 1:** Dana's bubble now has a clear frame (the stack fades fully); the case scene's bottom-up checklist moved to the empty lower left (away from the Router/Internet labels); domains b4 drops the old two-switch picture completely before the rule card and labels the counted outline "1 broadcast domain"; the eth-fields table previews its row slots on "open"; the layer1 icon row steps back on phones for the link-light panel; the frame title reads "Layer 2 frame"; the history protocol note moved off the falling chip's path; arp b5 gains a spoken Lab 2 pointer (re-recorded).
- **1.1 Part 2:** byte rulers compare UDP's 8 bytes with TCP's 20 (`header-fields` `ruler`, one box per byte, same scale); the wrap scene's brackets get Part 1's letter / box / crate / container back on their spoken names; the reply steps DOWN the server's stack gaining TCP, IP and Ethernet on the way (phone: the PDU name changes Data → Segment → Packet → Frame → Bits); the IP header previews 12 slots on "lots of fields" that fall to the ones that matter on "five"; the hop scene answers the opening puzzle on screen (a clean frame: Front desk → Router 1 → Router 2 → Booking site, a new "MAC →" frame per link, one IP bar the whole way ✓); the TTL count is cued to the spoken numbers (b7 now says "Sixty-three, sixty-two, sixty-one", re-recorded); the layer-4 request and socket use port 80 like the rest of the video (the web door shows 80 and 443); the ✕ for the lost segment sits where it was lost; the phone default-gateway pill sits above the router; the hop ARP bubbles moved off the labels; the HTTPS padlock docks at the row end.
- **1.2:** firewall b6's NGFW and WAF moments get their own stage in the empty half of the frame (two TCP 443 packets, "User: dana" riding on the booking one; a WAF in front of the booking site stopping `' OR 1=1 --`); the TTL chip leaves on "hops" and loses one at each router with a pop, turning red only at 0; the VPN label is "SSL/TLS VPN" on "SSL", adds "· TCP 443" on "four" and "= secure web's port (HTTPS)" on "secure" (no more 6 s still), and the dashed "acts as if it's inside" box no longer cuts "Dana at home"; the final "What does it need done?" card dims the map behind it; the phone CDN "Miss" pill sits under the edge globe; the phone final-scene CDN edge moved off "Customer"; phone wireless b3 says the AP type once in the bottom pill instead of stacking a second label under each AP.
- **All three:** homework lab rows say which file each lab opens ("Packet Tracer · opens brightwater-1-1.pkt" / "new empty file"; desktop on the row's right, phone as the first description line, and on the end screen's homework list); the quiz row no longer says 80% twice; subtitles use balanced line wrapping and keep "SYN-ACK" on one line.
- **Stillness after the cleanup:** removing marks reopened 19 still stretches (5 / 8 / 6, up to 17 s on Part 1's map). Each got one or two placed marks on its spoken words (28 in total, from probe positions: scratchpad markplan220.json + genmarks220.mjs + mergemarks220.mjs), and Part 2's recap stack now builds on the spoken layer names (`A.has(key)` lets a shared component use optional cues; RecapMontage uses `l1`–`l7` when a scene defines them). `capvis.mjs` keeps at most 3 marks on screen: in a beat with more, each mark leaves (`out`) when the mark three places after it starts drawing.
- **Second audit pass:** the remaining flags were fixed by hand: three notes moved into empty space (layer1 b5, case b2, eth-fields b2), two rings dropped (arp b0 value, arp b6), the switch b2 ring widened, phone-only copies of two hop b3 rings dropped, the IDS notes leave when the alert card arrives, and the proxy b3 note moved clear of "Nothing set on the computer". The last still stretches got one placed mark each (map b2, layer2 b2's hex note replaced by "4 bits = 16 patterns = 1 hex digit", hop b0's imaging server, proxy b2's "Many load balancers = reverse proxies", cued to the SECOND "reverse" in the line, since a bare cue word takes its first occurrence; genmarks had written the same underline twice there).
- **Checks (final):** cue check passes (now also fails on duplicate cue keys in a scene); build passes; the capture lint has no errors on any of the three videos; the mark audit flags 0 marks (309 / 420 / 294 samples); stillness: longest still 6.1 s / 5.7 s / 5.3 s (Part 1 / Part 2 / 1.2), one stretch at the 6 s line in Part 1 (arp b6) and none in the other two.

### Phase 219 — Review panel round 1, Stage B: the animation rework
- **Request (user):** "Let's get it done" (finish what the motion and phone reviewers asked for on the three existing videos before making new ones).
- **1.1 Part 2:** the opening puzzle is drawn (title scene `visual.puzzle`: the title slides up, a frame "MAC → ?" stops at the router and a "?" sits on the internet link); layer 3 shows the North clinic link with a "To 10.62.x.x" packet, the TTL waits at 64 while it's asked and counts 63 → 62 → 61 with the spoken answer (a "−1" under each router), the loop appears on "loop", and on phones the packet parks below the link instead of on the Switch label; layer 4 b2 shows tab 2's port, both sockets and "one conversation"; hop b1 shows the ARP question and the router's answer; tcp-fields b3 outlines only the swapped ports and the acknowledgment, each filling on its word (header-fields `cols[1].mark`); upper b2 drops a padlock from an HTTPS tag on layer 7 onto layer 6, upper b4 turns the browser's "?" into "a program, not a layer" and flies an HTTP chip into layer 7; decap b5 lights layers 1–2 on "switch" and 1–3 on "router" (firewall + layer 4 in b6), the stray "?" is gone, the ACK is a readable "ACK → front desk" chip; the wrap legend fades when the callback pills arrive.
- **1.2:** firewall b6 is three short scenes that clear in turn (two TCP 443 packets: booking passes, file share is stopped; a `' OR 1=1 --` packet stopped at the WAF; a host firewall that still protects the PC on café Wi-Fi); router-switch b4 merges the router and switch tiles into a layer 3 switch on "layer"; cdn b4 shows a load balancer card next to a CDN card; wireless b3 tags the access points Autonomous → Lightweight and shows two neighbours on Ch 6 taking turns before the controller moves them to 1/6/11; the load balancer's standby pair now wires in at full brightness in its own beat before the exam card (one beat split into two, both recorded and uploaded).
- **1.1 Part 1:** the memory sentence is on screen (each word beside its layer as it's spoken); zooms that cut labels were removed (arp b5, case b1 and the open on phones); layer2 b6/b7 "sent"/"arrived" moved off the frame border and the bin off the Receiver label; Records glows neutral before the fix; misplaced or cluttering marks removed (arp, domains, case).
- **Checks:** cue check passes; the capture lint has no errors (its remaining warnings are the intended dimmed map behind the CDN cards and labels passed by a moving packet for a moment); the stillness gaps the new pictures left (ARP b5/b6, title2, layer3 b7, the new load balancer beat) got board notes and circles.

### Phase 218 — Review panel round 1 on all three videos, and the fixes it found (Stage A)
- **Request (user):** make sure what we have is right first, the video is the class and the book plus Packet Tracer is the homework, and every reviewer reviews every video, made more detailed if they aren't up to standard.
- **Panel:** 15 reviews (5 roles × 1.1 Part 1, 1.1 Part 2, 1.2). All passed grading on the first try (coverage, specificity, accuracy spot-checks, actionability, depth), so the briefs were kept; they now live in `scripts/lesson-review/panel_briefs.py`, and the round's lessons are in docs/video-review-panel.md.
- **Fixed in the narration and frames (all three videos re-recorded where lines changed, marks retargeted, cue checks pass):**
  - **1.1 Part 1:** the teacher-review lines from the pilot (protocol defined, jobs of layers 2–4 and 5–6, hub/repeater/LED, OUI, EtherType in hex, untagged header, switch aging, VLANs, ARP exam pin, homework says where Lab 1 is, that Packet Tracer is free, the file name and the time); the switch scene's old layout no longer ghosts behind the hub-vs-switch comparison; the MAC table reads "MAC A → port 1"; port badges sit on their links; domains: amber collision outlines, the card says "one collision domain per port", the five-collision-domains count is drawn; eth-fields: the ARP column fills field by field on its words, types shown as 0x0800/0x0806; scene titles "The climb" / "Class plan".
  - **1.1 Part 2:** NAT caveat (the "three routers later" column shows the source swapped for a public IP; inside a private network both addresses stay); the hop scene now uses a server one router away inside the clinic (the table said "Server .10" next to an ".50" chip) and answers the opening puzzle out loud; TCP window explained from the receiver's side (flow control); ephemeral port, sockets + protocol, 0.0.0.0/0, most specific match, ICMP time exceeded, Windows starts at TTL 128, ping can be blocked, "bottom-up is the safe default"; the switch to the records server is said; recap card port 80; troubleshoot's last card shows "→ Layer 3 · check the default gateway"; a Lab 3 pin after troubleshoot; homework names each lab's start file and what the quiz adds; ready check Q2/Q4 fixed (Q4 used to contradict the video); page badges hop → p.9, tcp-fields → p.11; phone: the loop's "TTL 0: dropped" and the Today pill no longer clip; the final recap's underlines are desktop-only.
  - **1.2:** Fibre Channel is its own protocol and switches, not its own cabling; "many load balancers also act as reverse proxies" (not "it's a reverse proxy too"); the firewall scene is now the clinic's own firewall and its rule table matches the book (443 → web server, IPsec → VPN gateway, deny any → Records); the VPN locks the whole original packet; EF = value 46; Wi-Fi clients land on the network their SSID is assigned to; autonomous vs lightweight; virtual IP, single point of failure, ICMP, hop limit, DNS TTL lead time; the TTL=118 reply uses 192.0.2.80 (198.51.100.10 is WebHost in Lab 5, which answers with 126; chapter page 12 too); homework tells you the labs run in order and Lab 5 opens your Lab 3 file, plus a Lab 7 pin after the firewall exam tip; the final scene now SHOWS the one question ("What does the scenario need done?" with five job → box rows on their words); IDS alert dims and reads "IDS alone" once the IPS takes over; the Layer 3 switch pill waits for its word; proxy and load-balancer timing; phone overlaps in wireless and CDN; misplaced marks removed.
  - Guide lab set `software` now reads "Cisco Packet Tracer 8.x (free at netacad.com)". New SPOKEN pronunciations: OUI, FIN, IPsec.
  - **Stillness after the rewrite:** the longer narration left 11 / 17 / 6 still stretches (Part 1 / Part 2 / 1.2, up to 17.5 s). They're filled with 60 new teacher marks, many of them the new `note` kind (a short line written on the board: "Packet Tracer: free from Cisco", "Windows PCs start at TTL 128", "NAT: the private source becomes a public IP"…), placed from position probes of each still frame.
- **Permissions (user approved, 2026-12-09):** `.claude/settings.json` (force-added; `.claude/` is otherwise gitignored) allows `mcp__Supabase__execute_sql` without a prompt, so the lesson-audio upload policy steps no longer ask. Migrations (`apply_migration`) still ask.
- **Still open (Stage B, see Future Features):** the bigger animation rework the motion and phone reviewers asked for.

### Phase 217 — The video is the class: plan at the start, homework at the end
- **Request (user):** "Let's make sure we get what we have right first, and also instead of just notes telling us what the plan is for the chapter… let's have the video do that. The video is supposed to be like the class session, the book and packet tracer is like homework… I want to make sure all of the reviewers are reviewing each video… and if they aren't or need to be more detailed reviewers we do that."
- **Built:** `classPlan()` in lessons.js (the learning path as rows, so the spoken plan, the end screen and the chapter checklist share one source); a reusable `class-plan` lesson scene (teach.js: intro + homework modes, rows slide in as they're named, today's video highlighted, a dashed "Next class" row); a `plan` scene after the map in 1.1 Part 1, Part 2 (`plan2`) and after the roadmap in 1.2, and a closing `homework` scene in all three (pages, labs by number and name, quiz, what's next). The narrated lab pins at the end (Part 1 next-1, Part 2 final-4, 1.2 final-3) were replaced by the homework scene; Part 2's and 1.2's old endings also told learners to take the quiz BEFORE the labs, which contradicted the chapter path. The end screen's "From this video" lab cards became a linked "Your homework" list. 18 new lines recorded and uploaded (temporary policy dropped, 0 remaining).
- **Motion in the plan scenes:** the first stillness scan found the new scenes holding still for up to 13 s while the teacher described a lab, so homework rows now type in a one-line description as they're discussed (the lab's subtitle, the first → last page heading, the quiz rule, the next title; `desc` in classPlan rows) and a thin bar runs along the row being talked about until the next row's cue.
- **Next in this phase:** the upgraded review panel (docs/video-review-panel.md: SME, master teacher, motion designer, blind beginner comprehension test, phone learner, each graded before its findings are trusted), piloted on Part 1, then Part 2 and 1.2; fixes; re-verify.

### Phase 216 — Teacher voice for 1.1 Part 2 and 1.2
- **Request (user):** "convert Part 2 and 1.2 to the teacher voice but reminder not to make me do too many interactive things, im really not loving those for smaller things".
- **Narration:** 35 lines in Part 2 and 23 in 1.2 rewritten in the teacher voice: names the parts people mix up ("this is the part people mix up", "here's the part people forget"), says what to memorize and what can wait ("those two numbers, six and seventeen, are worth memorizing", "don't try to memorize every port today"), explains why it matters (UDP for calls: a late piece of voice is useless anyway), and checks in. 1.2's open now promises "the one question that makes it easy", paid off in the final scene. Every animation and mark cue word kept in place (cue context check + merged cue check); every predict's answer is still spoken. Re-recorded only the changed lines (Kokoro, Heart) and uploaded them (temporary policy dropped, verified 0 remaining).
- **No new interaction:** no pauses, questions or end-of-video checks added (1.2 still has no ready check). Spoken guesses are rare and rhetorical, answered in the next line: Part 2 has two ("what does it read?" for TTL, "one I want you to think about" for DNS), 1.2 has one (the implicit deny). The rule is now in the ch-1-1-lesson.js TEACHER VOICE header: about three spoken guesses per video, never pauses or clicks for small points.
- **Stillness after the longer lines:** the new sentences opened 15 quiet stretches in Part 2 (longest 9.6 s) and 4 in 1.2 (7.0 s); 42 more teacher marks (34 + 8) on the new spoken words fill them (generated into the -marks.js files; 7 are desktop-only where the phone layout doesn't show the label). Marks now dim by spoken order (cue time) rather than array order, so a mark added later in the file can't dim a newer one.
- Videos are now ~15.4 min (Part 2) and ~15.6 min (1.2) of narration.
- **Verified:** stillscan 0 stretches of 6 s or more in both videos (longest 5.7 s, was 9.6 s / 7.0 s); markverify 95/95 (Part 2) and 79/79 (1.2) marks on visible targets after delaying the 445 circle 1.2 s so the number has faded in; capture lint: no overlaps.

### Phase 215 — Fixed the still stretches in 1.1 Part 1, 1.1 Part 2 and 1.2
- **Request (user):** "go ahead and fix the flagged spots" (the stillness check from Phase 214).
- **Teacher marks on the quiet stretches:** 188 hand-drawn circles / underlines / boxes, each drawn on the word the narrator is saying (1.1 Part 1: 56, Part 2: 61, 1.2: 71), in generated files `ch-1-1-marks.js`, `ch-1-1b-marks.js`, `ch-1-2-marks.js` merged by `withMarks` in src/data/guides/lessons.js. Positions come from probes of what is actually on screen at that moment, with phone positions (or desktop-only when the thing isn't shown on phones). Older marks dim to 45% when a newer one draws.
- **Bug found while verifying:** cue names are per scene, so generated names that repeated across beats (mk1, mk2…) let a later beat's marks overwrite an earlier beat's timing and those marks never drew. `withMarks` now prefixes every merged cue with its beat. Marks on the last word of a sentence (which would only flash) moved to an earlier word; the traceroute circles now ring R1 / R2 / R3 (the Hop tags appear later); one mark that would have given away a question's answer was dropped.
- **New animation in 1.2's TTL trick:** the usual starting values 64 / 128 / 255 appear as they're spoken, 128 lights up on "probably", and "128 − 118 = about 10 hops" lands on "crossed" (np-1-2b.js; cue words only, no re-recording).
- **Results (stillscan, same settings):** 1.1 Part 1 longest still 21.0 s → 6.1 s, 14 stretches → 2; Part 2 17.5 s → 6.1 s, 16 → 1; 1.2 24.9 s → 6.6 s, 19 → 1. Samples with motion went 38% → 43%, 31% → 38%, 32% → 39%. Every mark verified to draw over a visible target on desktop and phone (harness/markverify.js, 188/188); 1.2 capture lint clean (316 frames, no overlaps or errors).

### Phase 214 — Question pauses off by default + the stillness check
- **Request (user):** "Make them off by default and start the stillness check."
- **Pauses:** in-video "Your turn" questions now only pause when the learner turns on "⚡ Pause for questions" in the ⚙ settings menu (localStorage `lesson_pauses`, off by default). The end-of-part check stays (it has Skip).
- **Every answer is spoken now:** three questions were only answered inside the pause, so their lines were rewritten and re-recorded: 1.1's domain count (five collision domains, one broadcast domain), 1.2's TTL 118 (started at 128, about ten routers, a clue not proof), and 1.2's final box → job match (firewall / IPS / IDS / load balancer / CDN said aloud). Cue words checked; uploaded (temporary policy dropped, verified 0).
- **Stillness check (scratchpad harness/stillscan.js):** plays a whole lesson and reports every stretch of ≥ 6 s (video time) where nothing on the frame changes (rounded box / opacity / text of every SVG element; tiny blinking LEDs and the dot grid ignored; pin cards skipped), plus a stats line (minutes watched, % of samples changing, longest still stretch, count). First results on 1.1 Part 1, 1.1 Part 2 and 1.2 are being read; fixes follow.

### Phase 213 — Teacher-style pilot on 1.1 Part 1 (chapter map, learning path, ready check, teacher marks)
- **Request (user):** "make it feel like an actual teacher trying to teach you, not just a video explaining it", plus the support ideas from the previous turn (chapter map, learning path, name the hard parts, end-of-part checks, big chapters in parts). Piloted on 1.1 Part 1 for the user to judge before it goes everywhere.
- **Teacher voice (Part 1, ~45 lines re-recorded):** first person to one learner ("watch closely, this is the part people mix up", "let's lock that in before we climb higher"); asks for a guess before showing the answer; names the common wrong instinct (the switch learns the SOURCE, not the destination; Ethernet throws damaged frames away and never resends); study advice (a memory aid for the layer order, "layers five and six ride along quietly, don't spend your energy there yet", "fourteen is worth memorising"); normalises struggle ("nobody gets it all in one sitting", "if you didn't guess the cable, that's fine, the method found it"). Every cue word was kept, so the animations still line up (cuecheck + a new cue-context diff against the old script). The rules are in the ch-1-1-lesson.js header for every later lesson. Part 1 is now ~15 min (13.3 min of narration plus pauses).
- **Chapter map:** new `part-map` scene (src/components/guide/lessonAnims/teach.js, reusable by every chapter): both parts of 1.1 with their minutes and topic lists, "You are here" on the current part, this part's topics appearing as they're named. In Part 1 after the title (three beats, incl. the honest "this is a big chapter" line) and in Part 2 after its title (two beats). Shared data `CHAPTER_1_1_MAP` lives in ch-1-1-lesson.js.
- **Teacher marks:** a beat can carry `marks` (circle / underline / box / arrow) that draw themselves in by hand on a cue word, in scene coordinates inside the camera group (LessonAnims.js `Marks`), with phone overrides and an optional fade-out cue. First marks: the destination MAC value in the Ethernet header ("destination always comes first"), the switch's first table row, and the "who made it" / "this one card" halves of a MAC address.
- **Ready check:** `lesson.readyCheck` (5 questions per part, each with `rewatch: sceneId`) shows in a card under the player when the video ends: "Ready for Part 2?", nothing saved, Skip allowed; misses get "▶ Rewatch: <scene>" buttons that jump to that scene, play it and scroll back to the video. Part 2 has its own five (TTL, what changes at a router, UDP for a live call, IP works but names fail, the router's TCP/IP layer). Finishing a part sets `lesson_done:<cert>:<chapter>:p<N>`.
- **Learning path:** chapter page 1's Watch cards became "Your path through this chapter" (LearningPath.js): for 1.1, Part 1 → pages 1–8 → Labs 1–2 → Part 2 → pages 9–16 → Labs 3–4 → quiz (lessons.js `PATHS`; other chapters get videos → pages → labs → quiz). Each step shows done / in progress / up next from the video flags, the furthest page read (`guide_maxpage`), lab progress and the quiz result; a big chapter gets an honest "about N hours, nobody gets it all in one sitting" intro.
- **Fixes found while checking:** the ready check first rendered inside the fixed video frame and was clipped on phones, so it moved under the player; the end screen inside the frame now top-aligns when it overflows instead of cutting off its top; opening page 1 no longer marks the reading step as started.
- **Checks:** build passes; cue words all spoken in both parts; 75 + 77 narration files uploaded (temporary upload policy dropped, verified 0); capture lint on both parts (312 + 325 frames, no page errors, no phone overflow): no flags in the new map scenes or from the marks, only the older flags already listed in Future Features; blank-frame scan: Part 1 has none, Part 2 only its title fade-in (known); browser checks of the learning path (desktop + phone) and the ready check (scored 2 of 5 on purpose → three Rewatch buttons → the right scene plays).

### Phase 212 — 1.1 video split into two parts, with headers up close
- **Request (user):** split 1.1 into two videos, teach each idea more deeply with more than one example (e.g. what's actually inside each header), pause less, more varied animation.
- **Multi-part lessons:** a chapter's registry entry can be an array of lessons (`getLesson(cert, chapter, part)`, `getLessonParts`). The lesson page reads `?part=N` (Suspense) and shows a Part 1 / Part 2 link row; the player keys resume per part (`lesson_pos:…:p2`) and its end screen leads with "▶ Next: Part 2"; chapter page 1 shows one Watch card per part.
- **Part 1 (~13 min, 4 stops):** layers 1–2 on the local network, ending with Dana's ticket solved (the fault is a layer 1 cable, so the cold open pays off in the same part). New: the Ethernet frame field by field (sizes, destination first, type 0800 vs an ARP broadcast's FF…FF + 0806 side by side), collision vs broadcast domains (hub / switch / router + a count-them predict), bits vs bytes, the two meanings of "port", ARP only works locally.
- **Part 2 (~16 min, 5 stops):** layers 3–7. New: a second routing lookup (North route vs default route), the IP header field by field (version, TTL, protocol 6/17, addresses; second column three routers later), ARP for the default gateway and the router's own MAC as the new source, two tabs = two temporary ports + sockets, what SYN / SYN-ACK / ACK each say, the TCP header field by field (second column = the SYN-ACK, ports swapped, ack = seq + 1), UDP's 8-byte header, segment vs datagram, PDU defined, the letter/box/crate/container analogy mapped back, concrete layer 5 and 6 examples (incl. HTTPS's encryption as a layer 6 job), a worked local-works-remote-fails case.
- **Pauses: 19 predicts + 7 questions + 1 try-it → 9 predicts total** (the ones testers called useful); each removed predict's answer is now spoken.
- **New reusable animation `header-fields`** (lessonAnims/np-1-1.js, data-driven from scene.visual) for any header walkthrough in later chapters, and `domains`. The wrap scene's try-it badge became a letter/box/crate/container = data/segment/packet/frame callback; layer 3 highlights the North route on its word; TCP/IP rings the internet layer on its word; the final recap draws its three empty panels from the first frame (it used to open on an empty frame once the pause question before it was gone).
- **Checks:** build passes; cue words all spoken in both parts; 45 new/changed lines recorded (Part 2's module started as a copy of the old one so unchanged lines were reused) and uploaded (72 + 75 files); capture lint on both parts: the new scenes' only flags (≠ marks inside the right margin, phone title over the byte count, oversized phone bubbles) were fixed; remaining flags are in scenes this phase didn't change (ticket card text spacing, switch chips over "PC A" on phones, the layer 3 chip over "Switch", bits streaming off the wire edge) and are listed in Future Features; empty-frame scan: Part 1 none, Part 2 only the opening title fade; part navigation, chapter cards and the 1.2 page checked in a browser with no errors.
- **Upload policy:** the temporary storage upload policy was dropped once the user approved it (verified 0 remaining).

### Phase 211 — 1.2 video: deeper where the testers got lost, and far fewer pauses
- **Why:** the blind comprehension test (Phase 210) and the user's direction change: teach in more depth with more than one example, and stop pausing the video every minute.
- **Pauses: 18 → 4.** Kept the four predicts the testers called the best: the implicit deny (port 3389), the server-two crash, TTL 118 → about 10 hops, and the final box → job match. Removed the other 10 predicts and all 4 practice questions (the chapter quiz follows the video); each removed predict's answer is now said in the narration.
- **Deeper (re-recorded 23 lines, ~1 extra minute, now ~17 min):** the firewall reads rules one and three aloud (rule two is shown as no match); a worked stateful vs stateless example (the front desk's reply is let in vs dropped); NGFW (allow the booking app, block file sharing on the same port), WAF (SQL injection named), host-based (protects the PC on any network); the exam's "without affecting traffic" = IDS; false positive vs false negative; the booking site's load balancer is a reverse proxy; where a transparent proxy sits; file vs block level with an everyday example and who uses a SAN (databases, VM hosts); what a channel is and lightweight APs; CDN TTL forward reference; IPsec vs SSL/TLS VPNs; DSCP EF; shaping queues vs policing drops; the layer 3 switch.
- **Visuals for the new lines:** rule rows scanned on their spoken words, a request on "asks", a "WAF: blocks SQL injection" tag, a "Without affecting traffic = IDS" tag, false negative/positive notes on the two detection cards, "(the load balancer)" under the reverse proxy, "Mark: DSCP EF for voice", "The extra waits in a queue / Policing would drop the extra", a layer 3 switch tag, and the physical/virtual tags resolve while the narrator answers.
- **Pronunciation:** EF, SQL, SSL, TLS are spelled out for the voice (generate.py SPOKEN).
- **Checks:** build passes; cue words all spoken; capture lint 0 flagged of 370 frames; 23 new mp3s uploaded (temporary upload policy dropped, verified 0).
- **Research for the next step (user: "research which chapters have a lot going on and pre-plan two videos"):** a read-only pass measured every chapter (words, pages, objective bullets, major ideas, mechanisms) and planned the splits; the full plan is in docs/network-plus-video-plan.md. At the full five-step pattern for EVERY idea it estimates 21 two-part chapters (47 videos, ~12 h). The user hasn't chosen yet between that and full depth for mechanisms only (fewer splits); see Future Features.

### Phase 210 — 1.2 video: one blank beat fixed, flash scan results
- **Flash scan (1.2, full length at 1.5×):** the scene-cut dips are gone. One real blank remained: in the home-router beat the network diagram faded out at the start of the line but the "Home router" box only arrived on the word "home", leaving ~2 s of empty frame. The network now fades out on that same word, so the two cross over. The other flagged moments were scene openings that start sparse (title, appliances, storage, Wi-Fi, CDN) and build up; screenshots confirmed something is on screen, so they were left alone. A flag after the firewall practice question did not reproduce (the question screen replaces the video, then IDS dissolves in from the firewall's last frame).
- **1.1, scene by scene (`blankscan.js`: seeks to each scene's first line, plays at 1.5×, lists every stretch ≥ 200 ms with an empty frame and the subtitle at the time):** three blanks, same cause. Layer 1's hub faded out at the start of "The same goes for cables…" while the first gear waited for "cables"; ARP's MAC card waited for the word "MAC" at the start of the scene (~1.3 s empty); ARP's mini-recap faded the network out at "Quick check…" while the first card waited for "Layer one" (~1.4 s). Each fade now happens on the cue that brings the next picture in (the MAC card fades in from the first frame). A final 1.2 scan found one more: the IDS scene's network faded out at "How do they recognise an attack?" while the Signatures card waited for "signatures" (~1.1 s); the fade now waits for that word too. Rescan after the fixes: 1.1 has no empty frames at all.
- **Rule:** a beat that fades its picture out must bring the next picture in on the same cue.
- **Comprehension test (blind, user-approved):** a beginner and a help-desk learner each "watched" 1.1 and 1.2 (timed transcript, once, no rewinding), took the chapter quiz from memory and explained each idea back. Scores: 1.1 beginner 18/21, 1.1 help-desk 21/21 (7 by guessing or outside knowledge), 1.2 both 21/21 (3 each by guessing). Findings and the rework plan are in Future Features under "Direction change".

### Phase 209 — Lesson videos: no more black flash between scenes
- **Report (user):** "a quarter second black screen every now and then, between screens".
- **Cause, measured:** a script recorded how much of the frame is visible on every animation frame across scene cuts. With the old fade-through (old scene out over 0–0.3 s, new in over 0.15–0.45 s, both eased) the frame fell to 5–12% for ~0.15 s, about 0.25–0.35 s after every cut. Separately, three 1.2 scenes drew nothing until a cue word: router-switch stayed empty for over half a second (its whole network waited for "switch"), appliances waited for "one network job", storage started nearly empty.
- **Fix:** AnimScreen now dissolves: new opacity = smoothstep(t / 0.4), old = 1 − new, so the frame never dips (a brief, faint double exposure replaces the black). Router-switch, appliances and storage draw their picture from the first frame; only the details still arrive on their words.
- **Checks:** syntax check of the changed files; a full-length flash scan of both videos (`dipscan.js` in the scratchpad) is running and its findings go in the next phase.
- **Pace (user: "are the chapters going a little fast?"):** measured 171 wpm (1.1) and 167 wpm (1.2) with almost no pause between lines; narrated teaching is usually ~130–150. Options are in Future Features until the user picks one.

### Phase 208 — 1.2 video: fixes from the first review
- **Review:** motion designer, career-changer learner and hands-on phone learner (the agreed team) reviewed the Phase 207 frames and script.
- **Script (20 lines re-recorded):** a guess-now drag-to-match in the cold open so the first task comes at ~0:30, not 1:38; title and roadmap no longer repeat the tagline (roadmap 4 beats → 2); load balancer "so they're deployed in pairs" logic fixed (the load balancer itself becomes the single point of failure) and the crash outcome made consistent (a few requests may fail before the next check); terms explained where they're used: port mirroring and taps, what "bridges" means, what a modem does, Fibre Channel vs iSCSI, formatting, shaping, channel planning, the WAF (database commands typed into the booking form), what traceroute's reply contains; home-router option "Load balancing" (not taught yet) → "Hosting websites"; giveaway two-option tasks replaced: proxy → four-way match after explicit/transparent, VPN → a second clinic (site-to-site), QoS yes/no → a classify/mark/queue/shape match, NAS/SAN 2-item match → 4 terms; final match uses IPS and IDS instead of splitting the load balancer from the reverse proxy; the CDN is introduced in the final as "one box you didn't see".
- **Visuals:** firewall rows scanned with an outline (only a match fills; "no match" on 3389), packets stop clear of the firewall icon, NGFW/WAF/host-based drawn on the map instead of text cards; CDN ocean between origin and visitor; Wi-Fi controller drawn as a rack appliance, SSID below the rooms, room names clear of the roaming link; VPN packet stops in the tunnel under a person icon, one public-internet region for both tunnels; QoS phone-icon packets and a wired priority queue; TTL chain centred then sliding up, traceroute replies drawn; load balancer pair wired in on standby; proxy cloud named; many phone overlap/margin fixes. Player: lab card headers show only the short lab name and keep clear of Skip; top/bottom pins dim the rest of the frame.
- **Checks:** build passes; cue words all spoken; capture lint 0 of 341 frames; all 14 predicts right on desktop and phone with no console errors; 1.1 playback test passes; new mp3s return 206 (upload policy dropped, verified 0).
- **Not done (nice-to-haves from the review):** replaying the cold-open guesses in the final scene (like 1.1's case HUD); a second staff PC receiving the cached download in the proxy scene; a hit/miss predict in the CDN scene; using the empty lower part of some phone frames for bigger icons.

### Phase 207 — Chapter 1.2 video lesson
- **Request:** "start next" after the 1.1 video: the next chapter video in the agreed order (user: "finish our book, then the videos"; one longer video per chapter, v2 template).
- **Built:** `ch-1-2-lesson.js` (16 scenes, 80 beats, ~1,800 words ≈ 11 min of narration, ~14 min with pauses): a customer's tap on Brightwater's new booking site passes through boxes shown only as "?" in the cold open, each scene stops at one appliance by the JOB it does, and the final scene names every box as it is spoken. 13 predicts (incl. a multi-pick on what's inside a home router, NAS/SAN drag-to-match and a final box → job drag-to-match), 4 practice questions (implicit deny, health checks, QoS for VoIP, DNS TTL before a move), 4 exam pins, narrated lab pins for Labs 5, 6 and 7. Narration recorded with the Heart voice and uploaded to the `lessons` bucket (network-plus/1-2/…); the temporary upload policy was dropped straight after (verified 0).
- **Engine:** chapter animation files. `LessonAnims.js` now exports `KIT` (the shared drawings) and `registerAnims()`; 1.2's 15 scenes live in `src/components/guide/lessonAnims/np-1-2.js` + `np-1-2b.js`, imported once by LessonPlayer. New reusable pieces: `Appl` box with job glyphs, `Pkt`, `Lbl`, `hopPos`. Pronunciation rules for IDS, IPS and QoS added to generate.py.
- **Checks:** build passes; every cue word is spoken in its beat; capture lint went from 80 flagged frames to 0 of 334 (desktop + phone) after fixing clipped labels, packets covering labels, three empty frames and crowded phone layouts; all 13 predicts answered right on desktop and phone with no console errors; the 1.1 playback test still passes; the new mp3s return 206 from Supabase Storage.
- **Review:** motion designer, career-changer learner and hands-on phone learner; their fixes are Phase 208.

### Phase 206 — 1.1 video: X-ray cut to three beats
- **Request:** the last open item from the round-9 review: both test learners found the frame X-ray's hex dump the least useful part of the video. User: "Yes, trim the X-ray and I'll watch it."
- **Changed:** the X-ray scene went from six beats to three: (1) freeze the frame and the tap-the-destination-MAC-bytes pause (unchanged), (2) one beat for the whole Ethernet header (destination MAC = the records server's card for this link, source = the front desk PC, two bytes say IPv4), (3) one beat for the packet (.11 → .10) and the TCP segment to port 80. The animation's beat checks were renumbered to match (Ethernet fields on beat 1; IP and TCP on beat 2, TCP highlighted on "segment"). The scene is about 25 seconds shorter.
- **Audio:** the two new beats were recorded with the Heart voice (all other beats reused) and uploaded to the `lessons` bucket; the temporary upload policy was dropped straight after (verified 0 policies).
- **Checks:** build passes, every cue word is spoken in its beat, clean capture lint on desktop and phone frames, playback/pin/try-it test, drag-to-match and byte-tap tests, and the new mp3s return 206 from Supabase Storage.

### Phase 205 — Full 1.1 video: drag-to-match and tap-the-bytes
- **Request:** "Go ahead and add the drag-to-match and X-ray taps" (asked for by the phone learner in the round-9 review).
- **Built (LessonPlayer):** two new predict kinds. `match`: drag each chip onto its target, or tap the chip and then the target (works with a mouse, a finger, or the keyboard); Check when all are placed, then ✓ / ✕ with the right answer shown. `bytes`: a grid of the frame's bytes to tap, with a picked counter and the missed bytes outlined after Check.
- **In the video:** layer 4 now ends with "match each port to the service behind its door" (25 / 443 / 53 / 80 / 445 → plain web, secure web, email, file sharing, DNS) right after the TCP vs UDP columns; the X-ray opens with "tap the six bytes that make up the destination MAC address" on the real 14 header bytes (the reveal points out both MACs start 00:0C:85, the same maker). 18 predicts in the video. No narration changed, so nothing was re-recorded.
- **Bugs found and fixed while testing:** a fast mouse drag could drop before React had re-rendered, so the drop now reads the drag from a ref; a mouse drag selected text across the page, now blocked on the task and its chips. The phone match card was compacted (it still scrolls a little inside the frame after Check).
- **Checks:** build passes, spoken text identical to the recorded audio; browser tests: real mouse drags on desktop (three drags, then a deliberately swapped pair shows "Not quite" and the correct ports), tap-then-tap on a phone (Right!), the byte grid on both (14 buttons, counter, Right!), the eight other second-half predicts, and the playback smoke test.

### Phase 204 — Full 1.1 video: second-half review (round 9) and fixes
- **Reviews:** motion designer ("ship after these fixes"), career-changer learner ("better than most free videos… top 3: keep the records server in one place, fix the port 80/443 and browser contradictions, explain ping"), hands-on phone learner ("turn passive lists into taps, fix phone readability, rewrite the giveaway predicts").
- **Script (re-recorded, 17 lines):** the hop scene now uses the booking site on another network, so Records never seems to move; port 80 named ("web pages use door eighty, or four forty-three when they're secure") and DNS's port 53; wrap says HTTP writes the request (not "the browser at layer seven") and the case scene ends "up to the app"; SYN/ACK spelled out, ping explained ("a quick are-you-there test at layer three"), the North clinic row named, firewall defined in the exam card; bottom-up vs top-down say when to use each and the final line is "when you have no idea where a fault is, start at the bottom"; two exam cards that repeated the narration now add something (layer 3 PDU = packet; fix the lowest broken layer first). Pronunciation rules SYN → "sin", ACK → "ack".
- **Predicts:** UDP and browser options balanced in length; the guess-only "which numbering" predict replaced by "a router works at OSI layer three: which TCP/IP layer?"; two new taps: "what changes at the router?" in hop and "works by IP but not by name: what's broken?" in troubleshooting. 16 predicts in the video now.
- **Visuals:** unwrapping rebuilt (dimmed inactive rows, ✓ trail per layer, labelled chips, web-service tag, visible reply, firewall that reads ports, pin at the top); UDP redrawn on the TCP ladder with a gap that never fills; door 80 + 443 on the website; one layer-tag position; TTL chain fades in after the map is gone and keeps the booking site as a cloud; troubleshooting search orders leave a trail line, the quiz card no longer overlaps symptom cards; browser and quiz cards no longer use layer colours; recap panels inside the safe margin with a port row; X-ray values start typing just before their word; final climb finishes before the lab card; exam/lab pins at the top so they don't cover the payoff; Skip button moved into the card corner.
- **Checks:** build passes, cues OK, capture + lint over all 11 changed scenes (231 frames) clean apart from a chip passing the Switch label and the known false positives; all 8 second-half predicts pass on desktop + phone; playback smoke test and Supabase audio (206) pass. Upload policy dropped straight after (0 left).
- **Not done (logged in Future Features):** interactive drags the phone learner asked for (match ports to services, tap the MAC bytes in the X-ray) and trimming the X-ray to three beats.

### Phase 203 — Full 1.1 video, second half (the video is now complete, ~25 min)
- **Request:** "Go ahead and start the second half."
- **Built:** seven new scenes and animations after ARP: layer 3 (`ip-route`), layer 4 (`ports-tcp`), layers 5–7 (`upper-three`), unwrapping at the server (`decap-server`), troubleshooting by layer (`layer-detective`), OSI vs TCP/IP (`osi-tcpip`), and a final recap (`final-recap`) ending on a narrated Lab 1 card. The hop scene moved to right after layer 3; the case scene's recap moved to the final scene. Each new scene maps to its chapter page (l3, l4, upper, decap, troubleshoot, tcpip). Details in CLAUDE.md.
- **Things to do:** six new predict beats (TTL after three routers, TCP or UDP for a live call, which layer is a browser, how far a switch unwraps, which layer to check when only other networks fail, which numbering "layer three" means) and three new pause questions (ports, troubleshooting approach, TCP/IP network access). The whole video now has 14 predicts and 7 pause questions, so there's something to do every one to two minutes.
- **Narration fixes from the Future Features list:** X-ray now says "the frame we just built"; wrap and X-ray no longer re-explain MAC addresses and the frame check sequence.
- **Recording:** 47 new lines recorded, 77 reused (Heart voice); pronunciations checked first (SYN = "sin", SYN-ACK, ACK, JPEG, sixty-one). Uploaded to the `lessons` bucket with the temporary policy, dropped straight after (verified 0 left). Narration is 16.8 minutes; with pauses the video runs about 25 minutes (`minutes: 25`).
- **Checks:** build passes; every cue word is spoken in its beat (cue keys are unique per scene: the unwrapping scene's "me"/"up" were renamed per layer). Frame capture + lint (153 frames desktop + phone) over three rounds fixed: the dimmed map still showing behind the TTL chain, "Device: the house" running off its card, the packet chip covering the "Default gateway" tag and the booking label, phone chips under 12 px, the request chip sitting on the building header (it now vanishes into its door), the TCP diagram ghosting behind UDP, the phone routing table running into the cloud (its title now becomes "Last line = the default route"), the troubleshooting quiz card overlapping a symptom card, and titles inside the safe margin. Left: a chip briefly crossing the Switch label while it travels, plus the known false positives. Browser tests: all six new predicts on desktop + phone, playback/settings/pins/try-it, and narration served from Supabase (206).
- **Next:** reviewer pass (motion designer + two learners) on the second half, then fixes.

### Phase 202 — Full 1.1 video, first half (layer 1, layer 2, switch learning, ARP)
- **Request:** after approving the full-video outline, the user said "do what you think is best… for the best opportunity to learn and pass", and suggested adding a second learner to the review team "knowing some people learn differently". The review team for the full video is now: motion designer + first-time career-changer learner + a second, hands-on learner (22, watches on a phone, loses focus in long explanations, learns by doing).
- **Built (first half of the outline):** an ordering pause question after the seven-layer scene, then four new scenes with new animations in LessonAnims.js: `layer-one`, `frame-anatomy`, `switch-learn`, `arp-ask` (details in CLAUDE.md). Device type `hub`; shared `Chip` and `MiniStack`. Two narrated exam cards (layer 1 gear; switch learning/flooding) and the narrated page-5 card moved from the X-ray scene to the layer 2 scene. ARP ends with a three-card mini-recap and a pause question (what the PC sends first: an ARP broadcast). The lesson is now 13 scenes, ~10 minutes; `minutes` 12.
- **Recording:** generate.py now reuses unchanged lines (49 reused, 23 recorded); ARP pronunciation fixed ("arp"). The 23 new mp3s uploaded to the `lessons` bucket through the temporary upload policy, dropped straight after (verified 0 left).
- **Checks:** build passes; every cue word is spoken in its beat. Frame capture + lint and the three-reviewer pass on this half are running next; fixes follow in the next commit.
- **First capture of the half (247 desktop + 49 phone frames) flagged, now fixed:** the ARP thought bubble read a cue name that doesn't exist ("IP: .10 ✓" never appeared); layer 1's moving bits overlapped when they wrapped (now 12 evenly spaced); the hub caption sat on the "Hub" label; layer 2 opened on an empty frame (the frame's dashed outline is now its set); the damage mark covered "Data"; switch port badges sat where frames pass (now beside the link); on phones the ARP message started on top of "Front desk .11". The BLANK lint now needs fewer than 2 visible things (a title card with a kicker and a title isn't blank). Second capture: two leftovers fixed (switch port badges moved 50 units off the link and the first-frame peek chip moved above the switch; layer 2's dashed outline now carries a "Layer 2 · Data link" label so the opening isn't blank). Three-reviewer pass on the first half running.
- **Round 8 review (motion designer + career-changer learner + hands-on phone learner) and the rework:** the learners wanted to *do* something every minute or two and to see why each idea matters before the detail; the designer wanted each new scene to share one layout and to stop explaining with text what the picture could show. Changes: (1) PREDICT beats in the player — eight quick "what happens next?" taps (ticket guess, which layer is a cable, who gets a hub's data, who reads a broadcast, what happens to a damaged frame, who gets a flooded frame, who gets the learned reply, who answers ARP), with a reveal and Continue; the opening guess comes back in the case scene ("Your guess: the cable · ✓ You called it"). (2) One star layout shared by the hub, switch-learning and ARP scenes so they read as the same place. (3) Layer 1 rebuilt around one row of bits riding copper / fiber / radio lanes, a hub fanning out with rings, and the link light with the stack dimming above it. (4) Layer 2: the MAC address unfolds out of the To field byte by byte, maker half / card half, all F's fans out to five PCs, and the damaged frame now visibly travels, gets hit and fails its fingerprint before it's binned. (5) Switch learning: rows fly from the switch into the table, flooding shows "not for me" rings, and a hub-vs-switch split screen at the end. (6) ARP opens on why a PC has two addresses (MAC id card vs IP street address, with a cloud for "works across networks"), then the question bubble, the broadcast fan-out, a reply that only Records sends, the cache card (camera push) and a three-panel recap. Pins got a Skip button; phones get short scene titles. Recording: 22 new lines, 57 reused; "A to F" now read "eh to F". Uploaded to the `lessons` bucket with the temporary policy, dropped straight after (verified 0 left).
- **Checks after the rework:** build passes, every cue word is spoken. Capture + lint (176 frames) found, now fixed: ARP's right-hand labels ran off the desktop frame (new `starLayout(P, wide)`), the ARP card text sat in the bottom safe margin, the cache zoom sliced the right column, the phone thought bubble covered "Front desk .11", the "Layer 2 · Data link" label hid behind the Data block, the switch chips were under 12 px on phones, and the wrap scene's phone "Your turn" button covered the Bits label (now in the detail area, which fades). Left as is: passing motion (a chip crossing a port badge, bytes overlapping mid-unfold), camera pull-backs, and the known false positives (bit digits, tilted ticket text). Browser tests: predict overlay on desktop + phone (opinion, single-choice, multi with Check, Continue), guess HUD in the case scene, playback/settings/pins/try-it smoke test, and audio served from Supabase (206).

### Phase 201 — Video lessons v2: animation engine + rebuilt 1.1 preview (after two reviewer passes)
- **Round 6 reviews (after the polish pass):** learner: "the first version where I never had to rewind… I'd watch 25–30 minutes if it's broken into chunks with things for me to do". Motion designer: "the engine and template are ready for the full video, once four systemic problems are fixed" (they repeat per scene, so they'd multiply across ~35 scenes). Fixed in the engine:
  1. Empty scene openings: fade-through now overlaps (0.45 s total); history draws its timeline from the first frame; title appears at once; the seven scene keeps the stack at 25% behind Dana's bubble. New lint: BLANK frame.
  2. seven → wrap was a jump cut (icons/highlights vanished): now a match cut and wrap's slide waits for it.
  3. Match-cut "camera pump" + early label loss: the frame keeps labels until it's small, lands frozen at 1.45 s (no travelling loop), then one 1 s camera push; freeze sound moved to the landing.
  4. Objects sliced / words hidden: `data-obj` on devices and islands + new lints for sliced objects, hidden words (elementsFromPoint) and the 24-unit safe margin; fixes: history zoom removed (islands were sliced), hop push re-aimed so the Records server stays in shot (learner: it vanished on "addressed to the server"), case link-light push no longer slices Records, phone opening push no longer slices Records, ticket/checklist/phone labels moved inside the margin, map dims to 10% under the CLOSED shot.
  Also: pin cards can sit top/bottom (`pin.at`) and the subtitle keeps the narration during pins; X-ray type row "IPv4 (0x0800)"; recap captions two lines, wider hop table, roomier envelope brackets; "OSI protocols" chip off the timeline tick; desktop subtitles max 9 words.
  Final capture: 167 desktop + 33 phone + 19 transition frames, 0 flagged; real-browser audio + narrated cards re-tested.
- **Engine polish pass (user: "go ahead with the engine polish pass and run the reviewers, then expand to 25 minutes"):**
  - MATCH CUT entry (`visual.enter: 'match'`): wrap → xray opens on wrap's finished frame where it ended, the old scene fades off over it (0.45 s), then the frame shrinks onto the cable and becomes the frame the X-ray freezes.
  - Parallax: dot grid moved inside the SVG and follows the camera at 30%.
  - Recap montage replaces the three text cards (mini stack, nested brackets with gaps so no outline crosses a label, hop ≠/= table).
  - Payoff sounds: `chime` + optional delay on sfx entries (✓ at "never notices", browser ✓ 3.75 s after "through"); NEW tag gets a pop.
  - Phone: magnifier r 62 → 78 and content ×1.25 at (400, 572); X-ray byte bar fits the frame (x 33, 474 wide).
  - Bug caught by the capture run: after a match cut finished, the old scene was still rendered with no animation state and crashed the player; fixed (render it only while fading).
  - Capture: 167 desktop + 33 phone frames + 19 transition frames, 0 flagged. Reviewer pair round 6 running.
- **User feedback after watching (2026-12-07):** "already looks much better". Two asks:
  - **Narrate the cards.** The silent lab card after the encapsulation try-it was gone before they could finish reading it, and the page card ("page 5, chapter 1.1") wasn't read either. EVERY pin is now narrated and the card shows exactly the spoken line: the lab pin says "You'll do this for real in Lab four, Under the Hood…", the page pin "MAC addresses up close is on page five of this chapter…". `pinCard` now takes the text from `say` for every pin type, the end screen's "From this video" list uses it too, and the template header says pins are always narrated.
  - **Drop Michael.** Re-recorded 1.1 with Heart only; Michael's entries removed from the 2.2 timing module (Heart's recording is unchanged); Michael's mp3s deleted (public/lessons 12 MB → about 5.6 MB). The narrator picker already hides itself with one voice.
  - **Audio to Supabase (user: "can I give you permission to put it on supabase?"):** the approval card couldn't show on the user's phone, so the user added the project's Supabase host to the environment's allowed domains themselves. Then:
    - migration `lesson_audio_bucket`: public bucket `lessons` (audio/mpeg only, 2 MB per file), no client write policy;
    - uploaded all 109 Heart mp3s (1.1 + 2.2) through a TEMPORARY anon insert policy on that bucket only, dropped straight after (verified: an anon upload now gets 400, public reads 200);
    - file names carry the beat's text hash (`<sceneId>-<beatIdx>-<hash>.mp3`) so a re-recorded line never comes from a stale cache; the audio modules have `base` = bucket URL + `hashed: true`, and LessonPlayer adds the hash;
    - new scripts/lesson-audio/upload.py (skips files already in the bucket, rewrites the module);
    - public/lessons removed from the repo (12 MB → 0);
    - verified in a real browser: narration streams from Supabase (206), and both new narrated cards play with their card text matching the narration.
- **Round 5 (camera + continuity, user said yes, 2026-12-07; they asked whether this engine work helps future videos: yes, the camera, dissolves, bursts, shared drawings, cue timing, subtitle chunker, voice pipeline and lints carry over to every chapter and the later Packet Tracer lab videos):**
  - `camera(A, P, moves)` + per-scene `Comp.cam`, applied by `CamScene` in AnimScreen with clamping (frame always filled) and `data-zoom`; moves in 1.1: open (nest push, suspects push), title (7% Ken Burns), history (IBM–DEC gap), wrap (frame at "envelope", desktop only), xray (cable at "freeze"), hop (router during the header swap), case (link light + checklist, cable magnifier on desktop, ticket at CLOSED).
  - Scene dissolves (0.7 s from the previous scene's last frame; player passes `prev`), `visual.enter: 'cut'` opt-out.
  - `Burst` payoffs on the layer-1 swap ✓, the hop NEW tag (upward rays only), the case ✓ and the CLOSED stamp.
  - Own frame check fixed four crops (ticket sliver, empty stack-row slivers, half a Router, checklist cut off) before review. Capture lint skips out-of-frame/edge checks on zoomed frames and overlap checks mid-dissolve; 198 frames + 16 transition frames: only the known false positives. Playback smoke test passes (two stale checks in it updated).
  - **Round 5 reviews:** motion designer: "a real step up… about two passes from top-channel quality"; learner: "the first round where I'd keep watching because I want to". Fixed:
    - hop push cut words → zoom 1.33 framed between the zone labels, the hop table fades out while in close, no phone push;
    - open unwrap too small → push on Records (1.7×) from "container" to the ticket beat; the in-between "suspects" crop dropped (desktop + phone);
    - case CLOSED framed a corner → no camera: the ticket slides to the centre and grows, the map dims, the stamp lands across its bottom edge (text readable), thud shake instead of rays;
    - case link light → 2.3× on the port, framed between the PC and router labels;
    - history push 1.35 → 1.2 so both vendor clusters stay whole;
    - dissolves were double exposures ("AApplication") → 0.6 s fade-through (out, then in) + `enter: 'cut'` for seven → wrap;
    - bursts shorter/quicker (0.45 s), smaller ✓ burst (was clipped by the top edge), NEW tag pops 1.08×;
    - camera moves start 0.2 s before their cue;
    - recap clears the scene fully;
    - phone subtitles max 8 words (one was ellipsized).
  - New lint: `cut` = text partly inside/partly outside a zoomed frame. Final capture (198 frames + 16 transition frames): 0 flagged frames (the CLOSED overlap false positive is gone too). Playback smoke test passes.
  - Not done yet (in Future Features): match cuts wrap → xray → hop, parallax, phone xray layout that fills the frame, phone pushes for wrap/case, visual recap montage.
- **Request:** the user liked the direction of the 1.1 preview but found it "a little confusing because there can be a lot pop up on the screen all at one time". They asked for a reviewer to watch it and recommend animation changes: where a topic needs a specific, more detailed animation "rather than just the notes", so it looks good, entertains and makes sense. The user said yes to all the recommendations, asked for the reviewers to check again after each round ("we can keep checking as we go"), and said more reviewers are fine if we talk about it first.
- **Review round 1:** two reviewers looked at 66 frames with the exact narration:
  - an explainer-video motion designer;
  - a 38-year-old first-time learner.
  - They agreed on four causes:
    1. Three text channels change at once (stage labels + card + a 2–4 line caption), and the cards mostly repeat the narration.
    2. Cards sat in the page flow, so the player jumped between 659 and 901 px tall.
    3. Visuals appeared before they were spoken (✕ on the link before "something broke", all vendor links crossed out at "rewind").
    4. The key ideas were notes, not motion: the nesting metaphor, vendor lock-in, swapping layer 1, encapsulation, and MAC-changes-per-hop.
- **Built:**
  - `src/components/guide/LessonAnims.js`: a time-based animation engine.
    - Frames are a pure function of (beat, seconds into it) driven by the playback clock.
    - Word cues come from the recorded word timings.
    - Landscape and portrait layouts.
    - Shared drawings.
    - 8 scene animations.
  - LessonPlayer `version: 2` mode:
    - fixed 16:9 / 4:5 frame;
    - one-phrase subtitles with a CC toggle;
    - silent end-of-scene pins for exam/page/lab cards;
    - lower-third scene titles;
    - cue-timed sound effects (new click, thud, freeze, tick);
    - ⚙ settings menu;
    - correct frame and subtitle when paused after a seek.
  - The Study bottom nav is hidden on lesson pages, and so is the chat bubble on phones.
  - Seek-bar pointer capture is guarded.
  - The generator skips silent beats and says DEC as "Deck".
- **1.1 preview rewritten:** 8 scenes, about 6 minutes, re-recorded in both voices.
  - The roadmap is cut to a ~12 s ladder.
  - History has 2 dates, no unspoken labels, and no longer suggests OSI connected the vendors.
  - New narration:
    - "layers five and six mostly ride along";
    - "encapsulation" is said before it's shown;
    - a new hop scene shows the frame re-addressed at the router.
- **Review round 2** (same two reviewers, 126 frames taken right after each cue word). Verdict: "clearly better". Text pile-ups and the height jumps were fixed, and the wrapping scene and the Hop 1 ≠ Hop 2 table were rated the best moments. Still wrong:
  - pin cards were see-through, and the holds added up to ~32 s of silence;
  - the nesting replaced each parcel instead of showing one inside another;
  - the layer-1 swap happened in a 60 px slot;
  - failures were visible for only ~0.6 s;
  - overlaps: ticket, Dana bubble, lower-thirds and glow rings;
  - unspoken on-screen words (HTTP, layer names, page numbers);
  - green meant both "layer 4" and "new/success";
  - the hop frame was three tiny unlabelled blocks;
  - the ticket was never paid off.
- **User decisions (2026-12-07):** solve Ticket 1042 inside the preview and end with a recap; narrate the exam tips.
- **Round 3 build:**
  - narrated exam pins plus short silent page/lab pins on a solid scrim, with the links repeated on the end screen;
  - captions on the title;
  - no lower-thirds;
  - one-line phone header;
  - see-through nested parcels that light up on "job / address / rules";
  - failures that persist with a red ✕;
  - the seven names narrated and built one by one;
  - a big-panel layer-1 swap with a ✓;
  - parcels flying onto their matching headers before the bits;
  - a clipped bit stream;
  - rows 6/5 light as the data passes;
  - "Your turn ▶" on the try-it line;
  - the IP group kept open and "GET /records" instead of HTTP;
  - a close-up frame in the hop scene, with the old MAC + FCS peeling off and NEW ones going on;
  - zones that end before the router;
  - the new case-closed scene: bottom-up, dark link light, a magnifier on the half-out cable, plug in, CLOSED stamp, three recap cards.
  - New layout rules: one clinic layout (`clinic(P)`), Device labels on one baseline, glows as soft fills, layer colours only for layers.
- **Static-stretch pass:** the harness flagged 27 spots with more than 4 s between cues. The busiest got small motions on words already in the narration, so nothing had to be re-recorded:
  - the letter pulses;
  - a "Brightwater Veterinary Clinic" banner appears;
  - the "?" marks pulse on "look";
  - the islands outline on "fine";
  - the late-1970s band and the blueprint glow;
  - a cloud appears at 1983;
  - the stack rows pulse on "one job";
  - the FCS pulses on "damage";
  - the link lights up on "link";
  - a crossed-out "MAC → Server" appears on "can't";
  - the Records glow;
  - the layer-1 check pulses on "physical".
  - Lint-driven fixes: the Switch label sits above the icon (the link to Records ran through it); the CLOSED stamp sits under the ticket text; the NEW tag is bigger on phones.
- **Review round 3.**
  - Motion designer: "solid course-platform quality, not yet top YouTube channel".
  - First-time viewer: "clearly better… close", and would watch a 25–30 min chapter built this way.
  - MUSTs:
    - the hop exam card said more than the narration;
    - "on this link" lit the wrong cable;
    - the PDU name lagged the narration.
  - Also asked for:
    - red only for faults;
    - no spoiler ✕ in the cold open;
    - bigger case-scene payoffs (bottom-up ticks for frame/packet/segment, a browser opening, a big stamp);
    - the hop wire frame clear of the router icon;
    - the destination IP shown on its word;
    - a fuller X-ray scene;
    - a safe area;
    - callback icons not covering text;
    - phone text ≥12 px and three phone overlaps fixed;
    - a labelled Wi-Fi/copper/fiber swap;
    - an "internet" label in history;
    - recap cards with mini visuals.
  - Bigger ideas for "YouTube level": camera pushes/pans, objects carried across scenes, scaled payoffs.
- **User decision (2026-12-07):** do all the fixes now, re-review, then put it live so the user can watch it themselves. Decide on the camera/continuity upgrade after that.
- **Round 4 build:**
  - Narration and cue fixes:
    - exam cards derived from the narration;
    - the PC–switch link lights at "this link";
    - PDU names that dim with "…" while a header is added and change on "Now it's a…";
    - X-ray rows that appear on "IP addresses" / "inside", with values typed on their word.
  - Cold open and scene payoffs:
    - no fault marking in the cold open;
    - parcel names under the nest;
    - nested coloured brackets for "envelope inside envelope";
    - a ✓ for layers 2–4 on "frame, packet, segment";
    - the front desk browser opens with a ✓;
    - a 2:00 stopwatch;
    - a 1.4× CLOSED stamp;
    - recap cards with a mini stack, mini PDU, and ≠/= icons;
    - Wi-Fi/Copper/Fiber labels on the swap;
    - an "internet" label in history.
  - Colour, layout and phone:
    - "changes" is amber, not red, in the hop table;
    - the dead LED sits on the switch port the Records cable uses;
    - the hop wire frame stops clear of the router;
    - "20 bytes" readable on highlighted chips;
    - a freeze ring before the X-ray zoom;
    - hex strip kept (dimmed);
    - a 19-unit phone font floor;
    - taller phone stack rows;
    - phone hop devices moved off the zone labels;
    - phone magnifier moved off the router label;
    - the letter rides on the line, not over the Switch label.
  - Lint: 0 flagged frames (desktop + phone).
- **Review round 4:** first-time viewer: "Yes, with small fixes… what's left is timing and polish, not structure." Fixed:
  - copper/fiber each held ≥1 s;
  - X-ray Type/port values on "Here"/"destination";
  - the phone's colour-coded legend added on desktop;
  - "GET /records" padding;
  - Dana bubble background dimmed further;
  - phone "Encapsulation" moved up;
  - case checklist bottom margin;
  - wider phone MAC chip.
- **Review round 4, motion designer:** "Yes, with small fixes". Fixed:
  - the case checklist clipped at the bottom;
  - the SUBTITLE CHUNKER (template code): long sentences now split evenly, colons are soft breaks, a chunk never ends on a weak word (the/of/its/…) and never leaves a 1–3 word orphan; a scratchpad chunk check flags orphans;
  - bracket tab icons fade after drawing, and the stack is narrowed so the outer bracket clears it;
  - the CLOSED stamp lands on the ticket, padded, ~1.25×;
  - the stopwatch has a crown;
  - Wi-Fi shows as soon as the swap panel opens, and each medium is held ≥1.2 s;
  - the browser bar stays full and pulses at "never notices";
  - glows stop above labels;
  - the recap scene fades to 5%;
  - the history morph label hides as the morph starts;
  - the title subtitle fades in on "Almost";
  - the network flickers on "something broke";
  - the ticket fades out at "Let's go".
  - The harness lint now also fails on shapes (incl. stroke) within 2 px of the frame edge. Final run: 0 flagged frames (desktop + phone). Real-playback smoke test passes.
- **Shipped to main for the user to watch (2026-12-07).** Next decision (user): whether to build the camera pushes/pans + carrying objects between scenes before the full 1.1 lesson.
- **Capture harness** (scratchpad `harness/capture11v2.js` + `sched11.mjs`):
  - seeks the paused player to exact moments, ~0.75 s after every cue word and at the end of every beat;
  - writes `lints.json` per frame: text overlapping text, text outside the frame, text rendered under 12.5 px, and the visible words, so on-screen words that were never spoken can be checked;
  - flags any stretch over 4 s with no cue.
- 

### Phase 200 — Video lesson player upgrade + chapter 1.1 preview
- **Request:** start the chapter videos from 1.1. They should be detailed, consistent, entertaining and conversational ("not company training"), with history and detail, references back to the chapter pages and Packet Tracer labs, and YouTube-style seeking. The user chose: one longer video per chapter, sound effects with a mute toggle, light humour, the audio move to Supabase Storage, and no second voice; the narrator sets up questions on screen instead. Try-it pauses: yes. A 3–4 minute sample first for approval.
- **Player:**
  - YouTube-style navigation:
    - one seekable timeline across the whole lesson, with click/drag, ±10 s buttons, keyboard shortcuts and scene markers;
    - elapsed/total time;
    - a chapter list with timestamps;
    - a clickable transcript;
    - resume where you left off.
  - Teaching cards:
    - 📖 page badge in the top bar, and page cards that link into the chapter;
    - 🧪 lab cards that link to the lab;
    - 🎯 exam cards, ❓ question set-ups, 🔤 term cards, 📜 history cards.
  - Try-it pauses that embed the chapter's interactive diagram.
  - New icons: router, server, cloud, AP, firewall.
  - New visuals: title, roadmap, OSI stack with header-by-header wrapping, Wireshark-style frame X-ray with zoom-in, terminal.
  - Synthesized sound effects (whoosh, pop, buzz) with a remembered toggle.
  - The stage is capped at 400 px tall outside full screen.
  - Components are in `src/components/guide/LessonVisuals.js`.
- **1.1 preview** (`ch-1-1-lesson.js`, about 5 min, 7 scenes, 30 beats, recorded in both voices):
  - cold open with Ticket 1042;
  - title and roadmap;
  - the 1970s vendor islands and OSI's history;
  - seven layers with a Dana question set-up;
  - encapsulation with a try-it pause (encap-stepper);
  - an X-ray of a real front-desk frame;
  - a gateway-MAC pause question.
  - The generator got pronunciation fixes: OSI, TCP/IP, IPv4/IPv6, MAC.
- **Not done yet:** moving lesson audio to Supabase Storage. Uploading needs a Storage key in this environment; set one up when the remaining lessons are recorded. The audio is ~3 MB per 5 minutes, so public/ is fine for a few lessons. Also not done: the 2.2 retrofit to the new template, and the rest of 1.1.
- **Verified:**
  - Playwright on desktop and phone: play; scene jumps; a click at 50% lands at 2:21 of 4:42; −10 s works; the try-it pause appears at the end of the beat and Continue moves to the next scene; no page errors; no horizontal overflow.
  - Element screenshots of every scene were reviewed. X-ray rows now wrap on phones.
  - eslint and production build pass.
- **To test:** open Chapter 1.1 → ▶ Watch the lesson. Try the seek bar, ±10, J/L/arrow keys, the effects toggle and the try-it pause. Leave and come back to see "Resume at…". Then judge the tone, pacing and animations before the full script is written.

### Phase 199 — Paginate question_templates reads (the bank passed 1,000 rows)
- **Problem:** after the Phase 198 sync, the user's Templates screenshot showed Network+ 1.0 at 350 when the database holds 429 active questions there. PostgREST caps every response at 1,000 rows, and `question_templates` now has about 1,700, so any read covering the whole table or a whole cert came back cut short. The worst case was the Network+ **easy** pool in `generate-questions`, about 1,100 rows: tests could only ever draw from the first 1,000.
- **Fix:** new `src/lib/fetchAll.js` keeps requesting 1,000-row pages, ordered by id, until a short page comes back. It's now used by:
  - the Templates page coverage counts;
  - the premade-templates browse page;
  - the `generate-questions` pool;
  - the `generate-templates` existing-template dedup;
  - the `flag-question` replacement pool.
- **Generator prompt:** the "existing templates to avoid" hint is now capped at 120 stems (same difficulty first), because one domain can hold 400+ imported guide questions. Server-side Jaccard dedup still checks every existing template.
- **Sync result (as run by the user):** Network+ active by domain, guide + generated:
  - 1.0: 395 + 34
  - 2.0: 202 + 33
  - 3.0: 236 + 32
  - 4.0: 142 + 31
  - 5.0: 256 + 34
  - Medium is now 190 from the guide + 35 generated. Hard is still thin (14 guide + 49 generated), especially in domains 1–4.
- **Not changed:** `premade-templates/page.js` has 3 older react-hooks lint errors (load/checkOwner used before they're declared, setState in an effect). Left as they were; worth a cleanup.
- **To test:** reload Templates. Network+ 1.0 should read about 429 (2.0 about 235, 3.0 about 268, 4.0 about 173, 5.0 about 290). Run a Network+ Easy practice test a few times; questions should come from every chapter.

### Phase 198 — Network+ study-guide questions in Take a Test, sorted by difficulty
- **Request:** "do we add those questions to easy mode? and make sure medium is still on exam difficulty?" then "yes go ahead with that sorting".
- **Grading:** all 1,252 guide questions were extracted. Six graders checked every item stood on its own without the chapter, and graded each chapter-quiz item against the generator's own rubric (`generate-templates` DIFFICULTY_GUIDE: medium = THE real exam level; hard = medium + a distractor that's correct in another context). Pretests and page checks stay easy. Result: 1,041 easy, 191 medium, 14 hard. 23 stems were rewritten so they don't lean on the chapter ("this page", Lab names), and 6 items were dropped (they only make sense inside the chapter). The grades live in `src/data/guides/network-plus/bank.js` (`BANK[ref] = { d: 'M'|'H', stem?, drop? }`; anything not listed is easy).
- **Import:** `src/lib/guideBank.js` `buildGuideBank()` turns every guide question into a `question_templates` row:
  - domain = the guide's domain key, `sub_objective` = chapter id;
  - mc/multi options become `"A. …"`, matching/ordering use `type_payload` + `rationale`;
  - fenced exhibits stay in the stem (QuestionText renders them);
  - `source_ref` = `np-guide:<chapter>:<sha1(q + options/items/terms)[:12]>`;
  - near-duplicates inside the guide keep the harder copy (10 removed).
- **Sync route:** owner-only `POST /api/owner/sync-guide-bank`, rate-limited 5/hr, using the admin client.
  - It reads all Network+ templates (paged past 1,000).
  - It skips guide items that are near-duplicates (Jaccard ≥ 0.55 on stem + options) of a generated template.
  - It inserts new rows and updates matching ones by id. It never changes `is_retired` on an existing row, so a manual retire sticks.
  - It retires (never deletes) guide rows whose question no longer exists.
  - It returns counts by difficulty.
  - Button: Templates page → "📖 Network+ study guide questions" → **Sync study-guide questions** (owner only).
- **Real Exam mode** still draws only medium + hard, so the easy recall items never reach it, and the medium pool goes from 35 to about 225.
- **Migration:** `question_templates_source_ref` adds `source_ref TEXT` with a partial unique index. A second migration to make it a full UNIQUE constraint was proposed but timed out waiting for approval; it isn't needed, because updates match by id.
- **Also:** fixed a pre-existing lint error on the Templates page (unescaped quotes).
- **Verified:** dry run of `buildGuideBank()` (1,246 kept after drops; 1,236 after dedupe: 1,032 easy, 190 medium, 14 hard); eslint; production build.
- **To test:**
  - After the deploy, open Templates (as the owner) and press **Sync study-guide questions**. The message should report about 1,200 added, with easy/medium/hard counts.
  - The Network+ coverage bars should jump.
  - Take a Network+ Medium practice test: questions should be short scenarios (some with command output).
  - Take an Easy test: recall and page-check style.
  - Press Sync again: everything should be "updated", nothing added.
- **Keep in sync:** when a chapter's practice questions change, grade any new quiz items in `bank.js` (a changed question gets a new hash and imports as easy until graded), then press Sync again.

### Phase 197 — Network+ guide audit: Phase A (automated) + Phase B (reviewers and fixes)
- **Request:** "can we have some readers go through everything written, report all the things that are factually incorrect, everything that is confusing, everything that needs more detail … maybe any of the graphs? maybe … subnetting" and then "go ahead with phase A then B … make sure everything that a user will be tested on is in the book … trying our very best to make sure a user will pass their exam".
- **Phase A (automated):**
  - Every interactive diagram's calculator was unit-tested against Python (ipaddress, plus hand-worked cases): subnet calculator, IPv6, route lookup, STP election, channel overlap, uptime, power load, SNMP utilisation, baselines, RPO/RTO, MTBF, DHCP lease, DDoS load, ACL, port security, host config, bottleneck, call quality, OSI approach. All were correct.
  - A screenshot/contrast sweep of all 53 diagram uses across 4 themes found white text on light accents (Sunshine/Acid/Bubblegum) and dark-red/purple text that was unreadable on dark themes. Three new CSS vars fix it in `globals.css`: `--on-accent` (text on accent fills), `--error-text`, `--purple-text`; every theme block sets `--purple-text`. All guide components (GuideDiagram, GuideBlocks, GuidePractice, LessonPlayer, QuestionRunner, guide landing) now use them. The re-sweep (318 diagram × theme × viewport checks) went from 260 issues to 6, all the same decorative aria-hidden "→" in `ttl-trace` that is dimmed on purpose for hops not yet reached (decorative, so exempt from contrast rules). No overflow or overlapping-text issues remain. `GuideDiagram`'s default export wraps each diagram in `<div data-diagram={name} style={{display:'contents'}}>` so tests can find it.
  - Acronym audit against the official N10-009 acronym list (198 entries): 20 were never used in the guide and 29 were never spelled out. New `src/data/guides/network-plus/acronyms.js` (all 198, CompTIA expansion plus an original plain meaning) and page `/study-hub/guide/network-plus/acronyms`: search, "where it's taught" links, and a flip-card quiz with a remembered "known" set. Linked from the guide landing and the Study sidebar. Every missing acronym except APU is now explained in a chapter where it fits (UTM, WAP, PPTP, SCTP, VNC, IIS, FQDN, IS-IS, VRF, WPS, EAPoL, PSU, AUP, EULA, MOU, NDA, RFID).
  - Objective coverage: every official leaf bullet was already mapped; the glossary check found no duplicate keys. The glossary has 527 terms (new: `wireless-mesh`, `vtp`).
- **Phase B (12 reviewers + 2 lab continuity walks):** two blind SMEs, two complete-beginner readers, one glossary reviewer, five domain auditors, and lab walks over Labs 1–30 and 31–76. No answer key was wrong; the reports are kept in the session scratchpad. Fixes applied:
  - **Wrong or conflicting facts:**
    - 4.3 `established` explanations were swapped; 1.2 Brightwater VPN rule now includes ESP.
    - 1.3 stateless list rows now let the NAT-gateway update replies back in.
    - QSFP28/QSFP+ and 25GBASE-CR are correct; UPC is described as 0°, slightly domed (1.5, 5.2); plenum vs conduit is explained.
    - BPDU guard wording fixed in 2.2; CDP/LLDP timers are 30–60 s.
    - The North clinic vs main clinic naming is consistent (2.4, 3.1, 3.2, 3.5); classic STP failover is 30–50 s.
    - 5.1 now gives a realistic reason a lease was reused and treats VLAN 20 as static; DHCP clients only fail at lease expiry (5.3).
    - SR/LR mismatch reads "no link, or an unreliable one"; ICMP net vs host unreachable is distinguished; IPsec is policy-based vs route-based; 1.6 segmentation now points to 4.1 and 4.3.
  - **New depth:**
    - 1.7 has a new page, `patterns` (Subnetting workout: 10 worked patterns, 4 page checks and 6 quiz items, all checked with Python ipaddress), plus /17–/21 rows, dotted-mask → prefix, all-255/0 masks, octet-2 blocks, the summarization shortcut, and router-counts-as-host.
    - 1.8 IPv6 gained a hex → bits table, expansion and invalid-address examples, /64 counts, an anycast row and EUI-64 step by step, with 6 new items.
    - 1.4 gained IMAP/POP3, tunnel vs transport mode, the syslog memory aid, and multicast 224–239.
    - 1.5 gained Cat 3, 25/40GBASE-T, OM1–OM4 reach, and A-to-B polarity.
    - 2.2 gained VTP and a tagged/untagged table; 2.3 gained rogue AP vs evil twin and WPS.
    - 2.4 gained extinguisher classes; 3.x gained the SLA/MOU/NDA/AUP/EULA table, `logging trap`, and a maintenance-window SLA item.
    - Domain 5 gained about 20 output-exhibit questions (```fenced``` ping, tracert, nslookup, netstat, nmap, ipconfig, show interfaces / spanning-tree / power inline / ip route) and replaced weak distractors with plausible ones.
  - **Labs:**
    - Added `enable` wherever a hint starts at the `>` prompt (about 15 steps).
    - Lab 21's address block now comes from the private plan; Lab 22's /23 is "too long".
    - Lab 50 step 1 verify was fixed; Lab 57 renews Floor2PC; Lab 75 notes the unsaved Lab 71/73 changes.
    - RADIUS 1645 vs 1812 is explained (Labs 34, 53); the Fa0/11 story is consistent (Labs 42, 56, 76).
    - Lab 69 restores the start IP; plus the remaining nits.
  - A blind SME then answered all 69 newly added questions without the key: every key matched. Fixed from that pass: an impossible `show power inline` budget (now a 48-port access switch), a trick link-local option (fe90::1 → fe80::…), a 1.1 ARP item whose option gave the answer away, BPDU guard as a defensible distractor for root protection (now loop guard), "subnet zero allowed", "mask too long", "which TCP ports", and a 30-day-month note.
- **Verified:** guide validator OK (all 25 chapters, glossary 527, no unused terms); lab validator OK; tell scan (new items are never the unique longest option); eslint; production build; diagram contrast re-sweep.
- **Not done (Future Features):** importing the guide's ~1,250 questions into Take a Test, random-problem trainers (subnetting first), the white-on-accent contrast fix outside the guide, and the remaining beginner-review nits (a few 1.1 terms used before they're defined, "where the analogy breaks" for four 1.1 analogies).
- **To test:**
  - Read 1.7's new "Subnetting workout" page and 1.8's IPv6 page.
  - Open the Acronym list (Study → Reading, or the guide landing): search, follow a "taught in" link, run the quiz.
  - Try a domain 5 chapter quiz with exhibits on a phone.
  - Switch to the Sunshine and Acid themes and open a few diagrams (buttons and pills must be readable).

### Phase 196 — Network+ chapter 5.5 Troubleshooting Tools and Protocols + Labs 74–76 (Network+ guide complete)
- **Request:** "Continue" — the next and last chapter (5.5). With it, every chapter of the Network+ guide is written (domains 1.0–5.0).
- **Chapter (`ch-5-5.js`, 12 pages + review, ~6.3k words, 100 min):** pick the tool by the question (four groups, tools follow the layers); ping and traceroute (options on Windows vs Linux/macOS, reading every failure message, stars, loops, pathping and mtr); ipconfig / ip / ifconfig and arp; nslookup and dig (asking a specific server, a sample dig reply, cached TTLs); netstat and ss (options, TCP states incl. closing); protocol analyzers and tcpdump (filters, what a capture proves, capture points, passive vs active taps); Nmap (scans, open/closed/filtered, permission); CDP vs LLDP and speed testers (sample neighbour table, iPerf); toner and cable tester (wire-map faults, TDR, tester vs qualifier vs certifier); VFL, power meter, OTDR, taps, Wi-Fi vs spectrum analyzer; switch and router show commands mapped from the objective's generic names, with the ARP → MAC table → CDP walk to find any device; situation → tool table + look-alikes + 2 drills. All 24 official leaf bullets mapped. 11 new glossary terms (525 total, no duplicate keys).
- **Diagrams:** `tool-picker` (pick one of 16 questions and see the tool, the command, where to run it, the layer, and why) and `output-decoder` (ten real-looking outputs from ping, tracert, nslookup, netstat, and Nmap, each with what it means and the next step).
- **Practice (`ch-5-5-practice.js`):** pretest 5, page checks 24, quiz 22 (mc, multi, matching, ordering). The correct answer is never the unique longest option, and every distractor command is a real command.
- **Labs 74–76 (15 steps):** The Help Desk Toolkit (baseline, a hand-typed DNS typo found with ping and nslookup, ARP cache, tracert, reading dig / ss / netstat output); Find It From the Switches (IP → ARP → MAC table → CDP → port, port health, routes, running vs startup config, LLDP, PoE); Capture, Scan, and the Technician's Bag (Simulation mode as an analyzer, SPAN to a Sniffer, an approved Nmap scan of the DMZ that finds the default FTP service, six field problems matched to hardware tools, the clinic's troubleshooting toolkit page) → the guide is complete.
- **Reviews:** blind answer key matched every question; it flagged invented command syntax in two distractor sets (replaced with real commands), a "which command" stem answered by a comparison, a stem that gave its answer away, parenthetical hedges that marked the right options, and an ordering step that assumed the gateway is a switch. SME review (all keys correct): two tcpdump explanations described the wrong option, an Nmap explanation relied on an unstated fact, "non-authoritative" corrected, Nmap's other states (open|filtered), the TIME_WAIT side, dig availability, TDR only on testers with a length feature, the toner step no longer assumes you know the switch port, the closet example's ports, glossary examples (gigabit iPerf, channel 3 overlapping 1 and 6, a filtered 8080), macOS ping6, arp -d *. Beginner review: MTU maths, traceroute's three probes and how Linux traceroute knows it arrived, a pathping sample line, .internal vs .example, a sample dig reply, FIN and the closing states, PID, full netstat lines, RST and eth0 defined, Nmap's SYN-ACK and "administratively prohibited", sample CDP output, iPerf direction and parallel streams, reversed vs crossed pairs, split pair reworded, qualification testers, MAC address formats and a sample MAC table line, two MACs behind a phone. Packet Tracer review: Lab 75 pinged a same-VLAN server (now the gateway, so CoreSW has an ARP entry), the SPAN destination port had been shut since Lab 42 (brought up first), the cleanup now matches the Lab 56 standard (nonegotiate), LLDP stays empty until both ends run it, "several" not "dozens" MACs on the uplink, the full route list, older descriptions already in the startup config, PoE hedge for LAPs with adapters, the health-check pings listed, ECMP hedge.
- **Verified:** guide validator OK (all chapters, glossary 525, no unused terms, no duplicate keys), lab validator OK (5.5: 3 labs, 15 steps), tell scans clean; lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, the tool picker and output decoder, quiz 22/22 saved, lab checkpoint); no phone overflow on any page or Lab 75.
- **To test:** read 5.5, try every question in the tool picker and every output in the decoder, take the quiz; in Packet Tracer, run Labs 74–76 from brightwater-5-4-voice.pkt.
- **Next (agreed order):** narrated video lessons for the chapters, then the Packet Tracer run-through of every lab on the user's computer, then lab walkthrough videos.

### Phase 195 — Network+ chapter 5.4 Performance Issues + Labs 71–73
- **Request:** "Continue" — the next chapter (5.4).
- **Chapter (`ch-5-4.js`, 11 pages + review, ~5k words, 95 min):** why "it's slow" needs numbers; bandwidth vs throughput; congestion, contention, and bottlenecks (queues, oversubscription, shaping vs policing); latency (propagation, serialization, processing, queuing; round trip vs one way; bufferbloat); packet loss and jitter (voice targets, jitter buffers, QoS markings and priority queues); channel overlap; signal degradation (noise floor, SNR, absorption, rate shifting); insufficient coverage (heat maps, capacity vs coverage); client disassociation (reason codes, deauthentication, PMF); roaming and its misconfigurations (sticky clients, 802.11k/v/r, 802.1X roam time); symptom → cause table + 2 drills. All 11 official leaf bullets mapped. 13 new glossary terms (514 total, no duplicate keys).
- **Diagrams:** `bottleneck-path` (set the speed of five steps on a laptop-to-internet path and a demand; see which step limits throughput, its utilisation and queue, and ties where several steps must all be upgraded) and `call-quality` (presets and sliders for latency, jitter, and loss, graded against voice targets); reused `channel-overlap`.
- **Practice (`ch-5-4-practice.js`):** pretest 5, page checks 19, quiz 22 (mc, multi, matching, ordering). The correct answer is never the unique longest option.
- **Labs 71–73 (15 steps):** Where Is the Bottleneck? (map the backup path, read link speeds, prove congestion from counters and ping times, plan fixes, baseline); Wi-Fi Walkabout (place the APs, walk until the laptop disassociates, roam between two LAPs, a trainer's AP with the staff SSID but PSK security, channel and coverage plan); Making Calls Sound Good (latency, jitter, and loss from ten pings, the voice VLAN, QoS trust and a CoS-to-DSCP map, a priority queue on EdgeR's WAN link and the congested CoreSW port, a latency budget) → previews 5.5.
- **Reviews:** blind answer key matched every question. SME review: a pretest item had two valid channel sets (distractors replaced), the roaming example contradicted itself on roam time (now tens of milliseconds without 802.11r), plus round trip vs one way, serialization math, bufferbloat wording, congestion vs contention, shaping vs policing, and the bottleneck diagram now reports tied steps. Beginner review: TCP window, iPerf, queues, DSCP/CoS/trust/priority queue defined before use, noise floor and SNR worked, heat-map legend, reason codes, PMF, 802.11k/r client support. Packet Tracer review: a 3560 maps CoS 5 to DSCP 40 by default (the lab adds the cos-dscp map so EdgeR's `match dscp ef` matches), trust only keeps markings (priority needs `priority-queue out` or a policy), the congested port is CoreSW Fa0/9 so the priority queue goes there as well as EdgeR G0/1, uplinks trusted so voice from North/Wi-Fi/floor 2 keeps its marking, roaming checked via the link line or Site Information (stays on the first AP until it must move; cable-pull fallback), Physical workspace hints, TrainAP shown as PSK vs the laptop's 802.1X profile and Fa0/4 returned to VLAN 999 and shut, TrainAP drawn as an AP, login hints, realistic switch-port queuing delay (20–45 ms, with bufferbloat explained), latency budget figures.
- **Verified:** guide validator OK (all chapters, glossary 514, no unused terms, no duplicate keys), lab validator OK (5.4: 3 labs, 15 steps), tell scans clean; `pathThroughput` and `callQuality` unit-checked; lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, the bottleneck moving from step 3 to step 1, satellite and wired call grades, quiz 22/22 saved, lab checkpoint); no phone overflow on any page or Lab 72.
- **To test:** read 5.4, move the bottleneck around and try every call preset, take the quiz; in Packet Tracer, run Labs 71–73 from brightwater-5-3-routes.pkt.

### Phase 194 — Network+ chapter 5.3 Network Service Issues + Labs 68–70
- **Request:** "Continue" — the next chapter (5.3).
- **Chapter (`ch-5-3.js`, 11 pages + review, ~5.7k words, 95 min):** link up but still broken (scope table, command set); STP loops; root bridge selection (bridge ID, extended system ID, accidental root vs takeover, root guard); port roles and states (election rules, 802.1D timers vs RSTP, PortFast for APIPA-after-boot); incorrect VLAN assignment (what still works through the router, inactive and auto-created VLANs, two-sided trunk checks); ACL mistakes and counter-based troubleshooting; the routing table (longest prefix → AD → metric, missing/return routes, loops, floating statics); default routes and the host default gateway; wrong, duplicate, and mis-masked addresses (ARP, gratuitous ARP, proxy ARP); DHCP pool exhaustion vs an unreachable server; symptom → cause table + 2 drills. All 12 official leaf bullets mapped. 8 new glossary terms (501 total, no duplicate keys).
- **Diagrams:** new `host-config-check` (type or pick an IP, mask, and gateway for a VLAN 10 PC and see which of four destinations work, fail, or are unreliable, and why); reused `stp-election` (with a path-cost lead-in) and `route-lookup`.
- **Practice (`ch-5-3-practice.js`):** pretest 5, page checks 19, quiz 22 (mc, multi, matching, ordering). The correct answer is never the unique longest option.
- **Labs 68–70 (15 steps):** Layer 2 Gremlins (find the accidental root, make CoreSW the root, root guard refuses a takeover, a hub loop handled by spanning tree then BPDU guard, a port in a VLAN the trunk doesn't carry and then one that doesn't exist); Addresses Gone Wrong (wrong gateway, a /16 mask with proxy ARP off, a duplicate IP, an exhausted pool, a help-desk pattern guide); Routes and Rules (read the routing table, add a default route with a floating backup for a new cloud service, a routing loop from one /25, an ACL on the wrong VLAN, backups and a runbook) → previews 5.4.
- **Reviews:** blind answer key matched every question; tightened four stems (storm control limits rather than prevents loops, the ACL that must stay in place, root priority assumptions, proxy ARP off). SME review: a static route stays while its exit interface is up (the router doesn't test the next hop) — chapter text and a quiz key corrected; PortFast, not RSTP, fixes host ports; ECMP with per-path stateful firewalls; BPDU filtering instead of "STP disabled on a port"; the chapter reference for BPDU guard; proxy ARP is on by default; the host checker now flags the host's own address and Floor2PC duplicates; trunk heading wording; glossary examples. Beginner review: three families (not four), extended system ID and 4096 steps, why old switches win, a path-cost lead-in to the simulator, role election rules, 30 vs 50 s, MAC ageing after topology changes, broadcast domain, a wrong-VLAN PC still reaches other VLANs through the router (symptoms and the exam-room example rewritten; VLAN 20 is static), wildcards, in vs out, sequence-number insertion, why same-VLAN traffic bypasses the SVI ACL, longest-prefix and TTL examples, the /0 and FHRP glosses, worked mask and duplicate examples, exhaustion vs an unreachable server corrected (existing clients also survive until renewal), randomised MACs. Self-caught: IOS auto-creates a missing access VLAN, so Lab 68's VLAN step now shows the trunk gap first and `no vlan 30` for "(Inactive)". Packet Tracer review: a switch can't be cabled to itself in PT (LoopHub instead), BPDU guard err-disables only the receiving port, CoreSW's older IOS shows no L routes, root-guard verify wording and where to look, tracert to an address EdgeR owns, loop hop addresses hedged, the local fallback password (Dana-Admin-2026), duplicate-IP evidence via two ARP replies in Simulation and an ARP cleanup step.
- **Verified:** guide validator OK (all chapters, glossary 501, no unused terms, no duplicate keys), lab validator OK (5.3: 3 labs, 15 steps), tell scans clean; `hostConfigCheck` unit-checked for every preset and edge cases; lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, the host checker's wrong-gateway and /16 cases, quiz 22/22 saved, lab checkpoint); no phone overflow on any page or Lab 69.
- **To test:** read 5.3, try every preset in the host checker and the STP simulator, take the quiz; in Packet Tracer, run Labs 68–70 from brightwater-5-2-power.pkt.

### Phase 193 — Network+ chapter 5.2 Cabling and Physical Interface Issues + Labs 65–67
- **Request:** "Continue" — the next chapter (5.2).
- **Chapter (`ch-5-2.js`, 11 pages + review, ~5.8k words, 90 min):** where physical problems show up; incorrect cable (single-mode vs multimode, Cat 5–8, shielded vs unshielded, straight-through vs crossover and auto-MDIX); signal degradation (crosstalk, interference, attenuation); improper termination (untwisting, T568A/B, split pairs, poor contact, APC/UPC); TX/RX transposed; increasing counters (CRC explained, runts, giants, drops, the duplex mismatch signature); port status (administratively down, err-disabled, suspended); PoE (standards with classes, budget exceeded, incorrect standard); transceivers (mismatch, dBm vs dB, loss budget, weak and overloaded signals, DOM); a PoE camera walkthrough through the seven steps; symptom → cause table + 2 drills. All 19 official leaf bullets mapped. 19 new glossary terms (493 total, no duplicate keys).
- **Diagrams:** `counter-reader` (two readings five minutes apart for five scenarios; the rising counters point to the cause and the next step) and `poe-budget` (pick an 802.3af, PoE+, or 802.3bt switch and plug in phones, cameras, APs, and a PTZ camera on 24 ports; see what is powered, underpowered by the wrong standard, or denied when the budget runs out).
- **Practice (`ch-5-2-practice.js`):** pretest 5, page checks 19, quiz 22 (mc, multi, matching, ordering). The correct answer is never the unique longest option.
- **Labs 65–67 (15 steps):** Cabling the Training Room (unlock a port with its old desk settings removed, wrong cable then crossover, DHCP through a new switch, a duplex mismatch created and fixed, six failed cable runs diagnosed); Why Is That Port Dark? (every port state, BPDU guard err-disable and proper recovery, an LACP bundle and a member that drops out, three sites read from their counters); Power and Light (PoE budget and standards for the kennel wing, an AP with no power looks like a dead cable, a 10 Gbps fiber loss budget, three optical faults, a physical-layer runbook) → previews 5.3.
- **Reviews:** blind answer key matched every question; fixed an unclear split-pair stem and two weak distractor sets. SME review (no wrong keys): the compare drill's half-duplex NIC couldn't produce a mismatch (now: the switch hard-set to full, the NIC on auto), the walkthrough port (Fa0/18), a hub can't trip BPDU guard, giants allow 1,522 bytes with a VLAN tag, which direction each counter points to, all four pairs used at 1 Gbps, the switch-side pinout, downshift wording, 802.3bt four pairs above 30 W, typical vs worst-case optic figures, the sample output's line order, errdisable recovery off by default, stand-alone (I) members, bias current in DOM, the PoE diagram now allocates the port maximum to underpowered devices. Beginner review: the three families introduced in the text, column headings for the status line, optics defined before use, a MHz column, the PC/switch pin explanation, NEXT, certifiers, T568A described, the split pair worked in colours, VFL use without looking into the fiber, CRC/FCS explained, the sample output read twice, collision fragments, MTU and the 1,518 maths, queues, late collisions defined, the status table's two commands, keepalives, unidirectional links, PoE classes, a power-strip analogy, SFP/SFP+/QSFP, nm, dBm vs dB with the arithmetic shown, receiver maximums. Packet Tracer review: IDF2SW Fa0/23–24 still had PortFast, voice VLAN, and BPDU guard from Labs 35 and 40 (the TrainSW uplink would have err-disabled at once; both labs now remove them), Po1 configured as a trunk, the split-pair run description, the North optic switched to 10GBASE-LR (the figures were 10G figures), port counts in the PoE plan, fallbacks for clear counters and power inline never, TrainSW's root priority and VLAN 999, topology placement.
- **Verified:** guide validator OK (all chapters, glossary 493, no unused terms, no duplicate keys), lab validator OK (5.2: 3 labs, 15 steps), tell scans clean; lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, both diagrams incl. the duplex and congestion scenarios, an underpowered AP and a budget denial, quiz 22/22 saved, lab checkpoint), no phone overflow on any page or Lab 66.
- **To test:** read 5.2, try every counter scenario and fill each PoE switch, take the quiz; in Packet Tracer, run Labs 65–67 from brightwater-5-1-north.pkt.

### Phase 192 — Network+ chapter 5.1 The Troubleshooting Methodology + Labs 62–64 (domain 5.0 started)
- **Request:** "Continue" — the next chapter (5.1), the first of domain 5.0 "Network Troubleshooting" (24% of the exam). Domain 5.0 added to the guide index with 5.2–5.5 as placeholders.
- **Chapter (`ch-5-1.js`, 11 pages + review, ~5.5k words, 85 min):** why a method; the seven steps and their loops; step 1 (gather information, question users, symptoms and scope, what changed, duplicate the problem, one problem at a time); step 2 (question the obvious, top-to-bottom, bottom-to-top, divide and conquer, quick tests by layer, known-good); step 3 (testing without changing, confirmed vs not confirmed, when and how to escalate); step 4 (plan, change types, potential effects, timing); step 5 (implement safely or escalate); step 6 (full verification from the user's side, preventive measures vs fixes); step 7 (document throughout: findings, actions, outcomes, lessons learned); one fault through all seven steps; "what comes NEXT/FIRST" exam patterns + 3 drills. All 15 official leaf bullets mapped. 15 new glossary terms (474 total, no duplicate keys).
- **Diagrams:** `troubleshoot-flow` (step-through of the seven steps with what each asks, does, produces, and where it loops) and `osi-approach` (pick a hidden fault and an approach; the tests run in order until the faulty layer is found, so learners see which approach is fastest for which fault).
- **Practice (`ch-5-1-practice.js`):** pretest 5, page checks 21, quiz 22 (mc, multi, matching, ordering). The correct answer is never the unique longest option.
- **Labs 62–64 (15 steps):** Ticket #2001 Floor 2 Can't Print (baseline, break the printer's VLAN, split off an unrelated ticket, scope with two PCs, syslog for what changed, bottom-to-top theory, confirm, plan with effects, fix, verify, prevent, ticket note); Ticket #2003 The New Booking Site Won't Load (a removed ACL line found by divide and conquer, confirmed with counters and syslog, re-inserted with a sequence number, verified both permits and blocks); Ticket #2004 North Can't Reach Anything (play the ISP, prove HQ is fine, down/down vs administratively down, escalate with a proper package, verify North end to end, add an IP SLA probe) → previews 5.2.
- **Reviews:** blind answer key matched every question; tightened "the BEST reason to escalate", reworked absolute-word and throwaway options. SME review (no wrong keys): ping-by-IP stem, "the internet is down" is a vague symptom (not a theory), the worked example's first theory now fits every symptom, save-only-after-verify + `reload cancel`, the two loops explained (failed fix → step 2, new/remaining problem → step 1), explicit deny vs implicit deny for appended ACL lines, duplex mismatch under layer 1, a port test that tolerates certificate warnings, the scan-to-folder example now explains the reused lease, DHCP reservation as prevention, TAC is Cisco's name, SLA vs escalation policy, BPDU guard wording, `tracert`. Beginner review: doctor analogy covers what changed/duplicate, %SYS-5-CONFIG_I shown in full, `ping -t` explained with an intermittent-fault example, a ranked list of theories, layers 5–6 note, PoE, priority-1, the change types, sequence numbers explained, `reload in 10` explained, a worked example for step 5, "what FIRST" and "what next after confirming" rows, an "escalate vs check" drill, the Jess case reworked (a DHCP scope DNS typo) so it no longer repeats the walkthrough's cause. Packet Tracer review: the printer's address is 10.61.70.101 (Lab 47's pool), no VLAN 20 pool so the printer shows APIPA or 0.0.0.0, the MAC table may list the sticky MAC as STATIC, QM_IDLE can stay after the peer dies (no dead peer detection), tunnel recovery fallback, IP SLA failures aren't syslogged by default, `show ip sla statistics` fallback, EdgeR's login and enable secret, tracert and unreachable wording, truncated descriptions.
- **Verified:** guide validator OK (all chapters, glossary 474, no unused terms, no duplicate keys), lab validator OK (5.1: 3 labs, 15 steps), tell scans clean; `osiApproach` unit-checked for all 15 fault × approach combinations; lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, both diagrams, quiz 22/22 saved, lab checkpoint), no phone overflow on any page or Lab 62.
- **To test:** read 5.1, step through the flow diagram, try every fault with each approach in the OSI simulator, take the quiz; in Packet Tracer, run Labs 62–64 from brightwater-4-3-keys.pkt.

### Phase 191 — Network+ chapter 4.3 Network Security Features, Defense Techniques, and Solutions + Labs 59–61 (domain 4.0 complete)
- **Request:** "Continue" — the next chapter (4.3), the last of domain 4.0 "Network Security".
- **Chapter (`ch-4-3.js`, 10 pages + review, ~4.5k words, 95 min):** defence in depth; device hardening (default credentials, unused services, UPnP, unused ports, patching, logging, and its limits); port security (MAC flooding, maximum, sticky, protect/restrict/shutdown, err-disabled recovery); 802.1X (three roles, EAP, VLAN assignment, MAB, NAC with posture); MAC filtering and why it's weak; key management (lifecycle, HSM/KMS/TPM, shared keys vs certificates, key lengths); ACLs (standard vs extended, first match, implicit deny, placement, `established` and its limits, stateless vs stateful); URL vs content filtering (categories, reputation, DNS sinkhole, secure web gateway, what HTTPS hides, TLS inspection and its costs); trusted/untrusted zones and the screened subnet; control → threat table + 2 drills. All 11 official leaf bullets mapped. 16 new glossary terms (459 total, no duplicate keys). Domain 4.0 now has no placeholders.
- **Diagrams:** `port-security` (maximum, violation mode, and plugging in devices: allowed/blocked chips, port state, violation counter, alerting) and `acl-eval` (five packets walked top-down through a five-line ACL, with a rule-order toggle showing a spoofed packet slipping through when the anti-spoof line moves down).
- **Practice (`ch-4-3-practice.js`):** pretest 5, page checks 17, quiz 22 (mc, multi, matching, ordering). The correct answer is never the unique longest option.
- **Labs 59–61 (14 steps):** Doors Nobody Uses (harden IDF2SW, port security on Floor2PC's port, a hub trips a shutdown port, a stranger's MAC raises the restrict counter while a copied MAC gets in, desk/printer port standard, golden backup v2, 802.1X plan); A Room for the Public (BookingDMZ on EdgeR G0/2, TO-DMZ and FROM-DMZ, rule-order lesson, zone map); Keys and Filters (secret inventory, RADIUS secret rotation on both ends, 2048-bit SSH keys, DNS sinkhole, filtering policy) → previews 5.1.
- **Reviews:** blind answer key matched every question; fixed the key-lifecycle ordering items, weak distractors, and options that gave the answer away. SME review (no wrong keys): `established` is only a rough stand-in for state (forged ACKs pass, no UDP/ICMP); HTTPS filters usually see only the name (DNS + SNI), and ECH/DoH can hide even that; "most" firewall rule bases are first-match (security groups aren't); the home-router example under port security replaced (a NAT router shows one MAC); the restrict counter rises per frame; standard-ACL placement and the trunk-port distractor; `no ip http secure-server`; traffic within a zone is often allowed; VLAN 1 wording; the `established` quiz stem now names an inbound ACL. Beginner review: the double meaning of "port", UPnP, MAC flooding mechanics, saving sticky MACs, the MAB caveat, posture agents, WPA2 MAC visibility, HSM/KMS/TPM, 2048 vs the labs' 1024, a concrete implicit-deny example, why standard ACLs sit near the destination, `established` defined, deny counters, the five-tuple, DMZ vs guest network. Packet Tracer review: Lab 59's copied-MAC step now lowers the maximum to 1 so the stranger is refused and only the copied MAC gets in; voice VLAN removed from the printer port (and a hedge for Fa0/2); printer MAC learning; Fa0/13 added to the unused-port lock; `no ip http server` rejection hedge; err-disabled wording and console messages; EdgeR2 route to the DMZ; Destination host unreachable accepted for blocked pings; `crypto key generate rsa general-keys modulus 2048` with the replace prompt; the Lab 53 EdgeR2 RADIUS fallback and the AuthServer edit hedge; why the SSH test proves the secret matches.
- **Verified:** guide validator OK (all chapters, glossary 459, no unused terms, no duplicate keys), lab validator OK (4.3: 3 labs, 14 steps), tell scans clean; lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, both diagrams incl. err-disabled, rising counter, spoof denied, rule-order trap, quiz 22/22 saved, lab checkpoint); no phone overflow on any page or Lab 59.
- **To test:** read 4.3, try both diagrams (port security modes; the ACL order toggle), take the quiz; in Packet Tracer, run Labs 59–61 from brightwater-4-2-air.pkt.

### Phase 190 — Network+ chapter 4.2 Types of Attacks and Their Impact + Labs 56–58
- **Request:** "Continue" — the next chapter (4.2), after the user set the long-term order: finish the chapters, then chapter videos, then a computer-use Packet Tracer test of every lab, then lab walkthrough videos (recorded in Future Features).
- **Chapter (`ch-4-2.js`, 12 pages + review, ~5.8k words, 90 min):** why attacks work (abused trust) with a CIA impact table; DoS/DDoS (botnets, three families, SYN flood steps, amplification explained, scrubbing, SYN cookies, ingress/egress filtering and BCP 38); MAC flooding; VLAN hopping (switch spoofing, double tagging); ARP spoofing vs poisoning and DAI; DNS spoofing vs poisoning; rogue DHCP (accidental vs malicious, starvation) and DHCP snooping; rogue APs; evil twins (management frames, deauthentication, PMF); on-path attacks (why encryption needs authentication, SSL stripping, HSTS); social engineering (phishing variants, dumpster diving, shoulder surfing, tailgating vs piggybacking); malware types and their network signs; symptom → attack → defence table + 2 drills. All 16 official leaf bullets mapped. 25 new glossary terms (443 total, no duplicate keys).
- **Diagrams:** `ddos-amplify` (bots × Mbps × amplification against a link size, with presets) and `arp-poison` (both ARP caches and the traffic path: normal, after spoofing, with DAI on).
- **Practice (`ch-4-2-practice.js`):** pretest 5, page checks 21, quiz 22 (mc, multi, matching, ordering). The correct answer is never the unique longest option.
- **Labs 56–58 (15 steps):** A Port Left Open (unused port at dynamic auto, a rogue switch negotiates a trunk and reaches the management VLAN, access-class still blocks SSH, unused ports locked to access/nonegotiate/VLAN 999/shutdown, backbone native VLAN moved to 999); Who Hands Out the Addresses? (a home router's DHCP takes over floor 2, DHCP snooping with a trusted uplink fixes it, the binding table DAI would use, what a malicious DHCP server would hand out); In the Air and at the Door (an open AP on a desk port puts visitors on the staff VLAN, found by two MACs on one port and shut, evil twin plan, social engineering walk, first-hour runbooks for DDoS, worm, ransomware) → previews 4.3.
- **Reviews:** blind answer key matched all 48 questions; it flagged weak or self-explaining distractors (replaced with plausible ones). SME review (no wrong keys): firewall vs saturated link wording, BCP 38 instead of victim-side spoof filtering, the courier example is piggybacking, evil twins "usually" unwired (some sources call them rogue APs), PMF only where negotiated, the NTP distractor explanation, ARP spoofing/poisoning used interchangeably by many sources, plus SYN flood sources, dynamic auto, double-tagging conditions, MAC table sizes, proxy ARP, resolver hardening, HSTS preload, WPA3-Personal, DHCP starvation, DAI wording, and an amber "close to full" state in the diagram. Beginner review: protocol-family meaning, amplification mechanics, how traffic reaches a scrubber, SYN cookie mechanics, wired 802.1X, restrict mode, double tagging split into two steps and why it's one-way, StaffPC2's address, DHCP snooping defined on the ARP page, the DNS transaction-ID race, impact scope, the warning-click order, how WIPS tells wired APs apart, management/deauthentication frames, why shared passphrases fail, a 4-step "encryption without authentication" walk-through, SSL stripping, a café example, EDR spelled out. Packet Tracer review: the rogue AP itself sends no traffic in PT, so Lab 58 now adds VisitorPhone to show two MACs; trunk output wording (n-802.1q, 1-1005); Fa0/4 in the audit; crossover hedge for the WRT300N; binding table fallback; STP wait and root-bridge note; saves after each change; the out-of-date golden backup.
- **Verified:** guide validator OK (all chapters, glossary 443, no unused terms, no duplicate keys), lab validator OK (4.2: 3 labs, 15 steps); lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, both diagrams, quiz 22/22 saved, lab checkpoint), no phone overflow on any page or Lab 58.
- **To test:** read 4.2, try both diagrams, take the quiz; in Packet Tracer, run Labs 56–58 from brightwater-4-1-fences.pkt.

### Phase 189 — Network+ chapter 4.1 Basic Network Security Concepts + Labs 53–55, and a glossary key fix
- **Request:** "Continue" — the next chapter of the book (4.1, the first chapter of domain 4.0 "Network Security"; domain 4.0 added to the guide index with 4.2 and 4.3 as placeholders).
- **Chapter (`ch-4-1.js`, 12 pages + review, ~7k words, 95 min):** CIA triad and the four risk words with a likelihood × impact rating and the four risk responses; encryption (symmetric vs asymmetric, how a key pair locks and signs, in transit vs at rest, hashing for integrity, Cisco type 7 vs 5 vs 8/9); certificates and PKI (chain of trust, CRL/OCSP, public vs internal CA vs self-signed, passport analogy); AAA, factors, MFA (incl. MFA fatigue and phishing-resistant MFA), time-based authentication (TOTP and time-of-day rules); RADIUS vs TACACS+ vs LDAP; SSO and SAML; least privilege and RBAC; geofencing; locks and cameras; honeypots and honeynets; PCI DSS, GDPR, and data locality; segmentation enforcement for IoT/IIoT, SCADA/ICS/OT, guest, and BYOD; scenario table + 2 drills. All 30 official leaf bullets mapped. 29 new glossary terms.
- **Diagrams:** `cert-check` (six certificates — public, internal CA, self-signed, expired, wrong name, revoked — run through the browser's four checks) and `segment-rules` (pick two zones to see allowed / limited / denied and why, plus everything a zone may start a connection to).
- **Practice (`ch-4-1-practice.js`):** pretest 5, page checks 21, quiz 22 (mc, multi, matching, ordering). The correct answer is the unique longest option only in two one-word questions.
- **Labs 53–55 (17 steps):** One Account, Every Device (AuthServer as RADIUS for CoreSW and TACACS+ for EdgeR with the same dana account as the Wi-Fi, local fallback when the server is down, the two protocols compared in Simulation, MFA/roles plan); Locks on the Data (HTTP vs HTTPS in Simulation, how devices store secrets, the TFTP backups as data in transit and at rest, a certificate plan); Fences and Decoys (a camera on the staff VLAN, VLAN 40 + IOT-IN, guest and BYOD zones, an isolated decoy in VLAN 66 with a counting ACL, card terminal / physical / compliance plan) → previews 4.2.
- **Glossary bug fixed (pre-existing):** glossary keys `ldap`, `radius`, and `pdu` were each defined twice; in a JavaScript object the later one silently wins. For `ldap` and `radius` the old and new entries were merged into one. For `pdu` the power distribution unit entry (chapter 2.4) had been overriding the protocol data unit entry, so chapter 1.1's "PDU" links showed the power-strip definition; the power entry is now `power-pdu` and chapter 2.4 links to it. CLAUDE.md now warns that glossary keys must be unique.
- **Reviews:** blind answer key matched every question except an ordering item with more than one valid order (rewritten as the HTTPS session start; the segmentation ordering was tightened too) and flagged weak or padded distractors (replaced). SME review: TLS key exchange wording (the server signs the key exchange), RADIUS in 802.1X carries EAP and the secret authenticates messages, TOTP validity window and code reuse, real-time phishing relay and phishing-resistant MFA, SSO sessions end on timeout or single logout, GDPR's territorial scope, data locality vs residency vs sovereignty, type 5 crackable / prefer 8 or 9, LDAPS or StartTLS, TACACS+ encrypts the body not the header, certificate lifetimes (~200 days), PCI DSS scope includes connected systems, a revoked certificate in the diagram, servers → staff "limited". Beginner review: control defined, risk rating and all four responses on one example, how a key pair works, hashing for integrity, CRL/OCSP and on-path explained, the guard-checks-the-photo row, push MFA, TOTP seed via QR code, Active Directory introduced, why TACACS+'s separation enables per-command control, the fallback command read out, SSO session cookie, XML defined, the vet renamed patel@ (Dana is the admin), privilege 15, conditional access, a login-from-abroad example, false positives, a GDPR/PCI/locality example, why a layer 3 switch makes rules necessary, buffer zone. Packet Tracer review: consoles ask for a username after Lab 53 (hint added to every later CoreSW step), RADIUS shows as 1645 in PT (checkpoint now asks for the standard), `include key` replaces a regex that PT can't do, a hedged reject-is-final, EdgeR2 fallback if the 3560 refuses AAA, cable types, BPDU guard on Fa0/16, saves after each change, a fallback if `ip access-group … out` is rejected.
- **Verified:** guide validator OK (all chapters, glossary 418, no unused terms, no duplicate keys), lab validator OK (4.1: 3 labs, 17 steps); lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, both diagrams, quiz 22/22 saved, lab checkpoint), no phone overflow on any page or Lab 55.
- **To test:** read 4.1, try both diagrams, take the quiz; open chapter 1.1 and tap "PDU" (should now say protocol data unit) and chapter 2.4's PDU (power distribution unit); in Packet Tracer, run Labs 53–55 from brightwater-3-5-oob.pkt.

### Phase 188 — Network+ chapter 3.5 Network Access and Management Methods + Labs 50–52 — Domain 3 complete
- **Request:** "Continue" — the next chapter of the book (3.5, the last chapter of domain 3.0).
- **Chapter (`ch-3-5.js`, 10 pages + review, ~4.3k words, 80 min):** access vs management and what a tunnel is; site-to-site VPN (step by step North → headquarters, IPsec IKE/ESP, keys vs certificates, policy-based vs route-based, non-overlapping ranges, pneumatic-tube analogy mapped); client-to-site (MFA sign-in, headend, VPN pool, the laptop's two addresses, IPsec vs SSL/TLS, clientful vs clientless with the portal-as-middleman steps); split vs full tunnel (pushed routes, trade-offs incl. the dual-homed risk, DNS, exclude lists, slow-video example); SSH (device key vs the admin's key) and console (serial, rollover/USB, 9600 8N1 explained); GUI and API (REST verbs table, tokens, 40-switch example); jump box (home → VPN → jump box → device, access-class + ip http access-class + SNMP, phishing example); in-band vs out-of-band (management VLAN is still in-band, console servers, cellular, main-road/back-road analogy, 2 a.m. SVI mistake, reload in with its two catches); hardening checklist; scenario table + look-alikes + 2 drills. Domain 3.0's `ready:false` placeholder is gone. All 9 official leaf bullets mapped. 11 new glossary terms (390 total).
- **Diagrams:** `split-tunnel` (Full/Split buttons; four destinations show their hop chain and whether the clinic's security tools see them) and `mgmt-paths` (Normal day / Bad change: SSH and GUI fail, the cellular console server and the console cable still work).
- **Practice (`ch-3-5-practice.js`):** pretest 5, page checks 15, quiz 20 (mc, multi, matching, ordering). The correct answer is never the unique longest option.
- **Labs 50–52 (18 steps):** A Tunnel to North (North on 10.62.0.0/16, NorthR + NorthPC on CloudSW, securityk9 on EdgeR/NorthR, IKE policy + key to EdgeR's real address, mirrored ACL 120, transform set, crypto map, routes on EdgeR/NorthR/CoreSW, ping + nslookup across the tunnel, QM_IDLE, ESP only in Simulation, the tunnel depends on EdgeR alone); One Door for Management (the CLI tab is the console, VLAN 80 + JumpHost, enable secret + SSH with a local user on CoreSW and EdgeR, access-class 15 so only the jump box gets a prompt, no ip http server, GUI/API rules); When SSH Can't Help (console cable at 9600 8N1, shut the management SVI over SSH, recover from the console, save + reload in habit, out-of-band design with a cellular console server, remote access policy for staff/vendor/North) → previews domain 4 / chapter 4.1.
- **Reviews:** blind answer key matched all 40 questions; padded distractors, a hedged answer, and stem echoes it flagged were reworded and lengths rebalanced. SME review fixed two errors — a vty access-class doesn't filter the GUI or API (the 2 a.m. example now breaks the management SVI, and the jump-box page adds ip http access-class and SNMP), and the unboxed-router quiz question no longer has a defensible "default address" GUI option — plus "always available" tunnels, NAT as the overlap workaround, SSL is obsolete (TLS), "many organisations", console on almost every managed device, ZTP, 2048-bit keys, "many APIs" use tokens, MGMT ports, and reload in's outage and save-first catches. Beginner review added what a tunnel is, the two-address laptop, the clientless portal steps, the dual-homed risk, the SASE wording, device vs admin SSH keys with the challenge, serial/rollover/8N1 explained, the REST verbs table with token definition, a 40-switch API example, the home → jump box chain, and the back-road analogy on the page. Packet Tracer review: Lab 51 now sets `enable secret` (without it, enable over SSH says "% No password set" and Lab 52's drill was impossible), NorthR routes 10.61/16 straight to EdgeR's real address, the IPSec filter fallback and correct SA src/dst, the clear crypto hint after no shutdown, the real default vty lines, the vty 0 4 / 5 15 split, and the EdgeR reload verify text.
- **Verified:** guide validator OK (all chapters), lab validator OK (3.5: 3 labs, 18 steps), no checkpoint tells; lint and production build; chapter flow test on the mock harness (pretest, page check, explain/report, both diagrams, full quiz 20/20 saved, lab checkpoint), no phone overflow on any page or the lab.
- **To test:** read 3.5, try both diagrams, take the quiz; in Packet Tracer, run Labs 50–52 from brightwater-3-4-time.pkt.

### Phase 187 — Network+ chapter 3.4 IPv4 and IPv6 Network Services + Labs 47–49 — Complete
- **Request:** "heard other words its looking good, lets finish our book, then we can concern ourselves with the rest of the video's just keep the info saved." Video work is parked (Future Features entry updated with the decision); the book continues with 3.4.
- **Chapter (`ch-3-4.js`, 12 pages + review, ~6.7k words, 95 min):** three questions every device asks; DHCP scopes, exclusions, and reservations (with IOS lines and the client-identifier note); lease timers and options; relay/ip helper with the giaddr; SLAAC, RA flags, DHCPv6, RDNSS; how a DNS lookup travels (recursive vs authoritative, caching/TTL, authoritative vs non-authoritative); record types; forward/reverse zones and primary/secondary; DNSSEC vs DoT vs DoH; the hosts file; NTP, NTS, and PTP; scenario table + 2 drills. All 25 official leaf bullets mapped. 27 new glossary terms (379 total).
- **Diagrams:** `dhcp-lease` (lease timer calculator: renew 50%, rebind 87.5%, expiry, presets) and `dns-lookup` (8-step stepper through root, TLD, and authoritative servers, plus the 2-step cached repeat).
- **Practice (`ch-3-4-practice.js`):** pretest 5, page checks 20, quiz 22 (mc, multi, matching, ordering). Option lengths rebalanced so the correct answer is the unique longest in 1 of 39 single-answer questions.
- **Labs 47–49 (18 steps):** One Server for Every Address (audit CoreSW's pools, build CoreServices, move the staff scope with a non-overlapping range, repoint WLC1's staff DHCP server, PRINTERS through ip helper-address, guest lease, reservation and option 43 on paper, DHCP outage → APIPA); Names, Not Numbers (A records, nslookup/browser, static PC needs DNS typed in, CNAME, DNS on UDP 53 in Simulation, switch name lookups and ip host, public and reverse zones on paper); Everyone Agrees on the Time (asterisked clocks with IDF2SW set wrong on purpose, NTP from CoreServices to all four network devices, NTP authentication, comparing device timestamps in syslog, NTP vs NTS vs PTP).
- **Reviews:** blind answer key matched all 47 questions (two wordings tightened); SME review fixed one real error — a DHCP server with no scope matching the giaddr ignores the request (the client gets APIPA), it doesn't hand out a wrong-subnet address — plus the client-identifier note, Android's RDNSS-only behaviour, DoH blocking wording, NTP/PTP accuracy wording, and nits; beginner review added the public/private names note, "Cisco calls it a pool", the two range styles, the final root dot, an early definition of zone, a text walk-through of the lookup, why a fresh resolver answer is still non-authoritative, SPF/CNAME/delegation/SOA explanations, the trust anchor, and one-command-per-line code; Packet Tracer review fixed the WLC staff DHCP server (would have broken StaffLaptop), dropped the guest DNS option (GUEST-IN blocks 10/8), the reservation wording, hedged `lease`, Printer-PT's failure display, PT's "non-authoritative" nslookup label, show hosts, NTP default/UTC/fast-forward/switch support, and the syslog timestamp comparison.
- **Verified:** guide validator OK (all chapters), lab validator OK (3.4: 3 labs, 18 steps), no checkpoint tells; lint and production build; chapter flow test (pretest, page check, explain/report, both diagrams, full quiz saved, lab checkpoint) on the mock harness.
- **To test:** read 3.4, try both diagrams, take the quiz; in Packet Tracer, run Labs 47–49 from brightwater-3-3-ha.pkt.

### Phase 186 — Lesson polish: letter names, "lives"/"use" pronunciation, bullets timed to the narration — Complete
- **Requests:** "when it says 'pc A' it says pcya"; "careful of harsh transitions, it starts with the first checkmark, then adds the other 4 before mentioning them"; "it also says lives as 'LI-ves'".
- **Pronunciation (audio only, captions unchanged):** the voice model reads a bare capital A as the article "uh", so letter names now go through SPOKEN rules → "eh" (PC A, A lives / sends / replies, to / where A, A and B, and the A in spelled "L A C P"); every article "A" ("A copy goes out", "A VLAN…") is untouched — all 17 occurrences in the lesson were checked one by one in context. "lives" (verb) → "livs" (the model chose the noun "lyves" after a name); verb "use" → "yooz" ("use them", "phones use"). A full pass over every capitalised and hyphenated word found nothing else wrong. Both voices re-recorded.
- **Bullets:** text-slide bullets used to appear all at once at the start of a part. Each new bullet now slides in when the narrator reaches it (`bulletCues`: the first caption word matching one of its keywords that no earlier bullet in that part claims, e.g. "VLANs and trunks" on "VLANs", "The native VLAN trap" on "trap", "Spanning tree" on "spanning"; fallback spreads them evenly). Works with the recorded voices, timed captions and device speech, since it follows the same word position as the caption highlight. Pause keeps what was revealed; a new part starts hidden instead of flashing everything.
- **To test:** play scene 1 and watch the four ticks arrive as they're named; listen for "PC A", "A lives on port one", "A VLAN lives in the switch", "L A C P" in scene 11, and "use them" in scene 9.

### Phase 185 — Lesson narration recorded with free natural voices (Heart + Michael), captions in sync — Complete
- **Request:** "i do hate the voices, and i do wish the captions actually highlighted with the voice itself it feels like the captions get cut off before the highlighting of the words actually finish … is there nothing we can do about voices without spending money?" After hearing five free samples: "heart and michael … we can swap them up every now and then too, but heart is better than michael".
- **Cause of the cut-off captions:** the player used the device's built-in speech voices; many (Chrome's Google voices among them) never report word boundaries, so the highlight was a word-count guess and the beat advanced when speech ended, before the guess caught up.
- **Fix:** narration is now recorded ahead of time with the free, open-source Kokoro-82M model (Apache-2.0, runs on CPU, no account or API key). `scripts/lesson-audio/generate.py` records every beat in both voices (sentence by sentence, loudness-matched, 40 kbps mono mp3) and writes `ch-2-2-audio.js` with each caption word's start time. The player plays the clip, highlights from the audio's own clock, and only moves on when the clip ends. Voice select (Heart default, Michael), remembered per browser; Pause resumes mid-sentence; Speed uses `playbackRate` (pitch preserved); the next clip preloads. Pronunciation fixes for the audio only: VLAN(s) → "vee-lan(s)", BPDUs → "B P D U's". A beat whose caption text changes without re-recording falls back to timed captions rather than playing the wrong words.
- **Size:** Heart 3.6 MB (11.9 min), Michael 4.0 MB (13.1 min), timings 27 KB. Model weights came from npm (`kokoro-q8-shards`, sha256 matches the published Hugging Face file) because Hugging Face is blocked in this environment.
- **Verified:** lint, production build; headless Chromium with the gesture autoplay policy: audio plays after Play, caption highlight equals the word expected from the timings at the audio's current time (checked at several points, including across a beat change), beats advance on clip end, Pause/Resume keeps the position, Speed 1.3× applies mid-beat, switching to Michael restarts the beat in his voice and is remembered after reload; full lesson flow (phone + desktop) and full-screen tests pass with no errors.
- **To test:** open Network+ 2.2 → "▶ Watch the lesson first", press Play with sound on, watch the highlight follow the voice, try Pause/Resume, Speed, and Voice → Michael, on your phone too.

### Phase 184 — Lesson player: looks like a video, more animation, clearer diagrams — Complete
- **Request:** the user's feedback on the 2.2 pilot (with screenshots): "right now its the same grey screen as the rest i didn't even realize there was a video playing, have it more detailed with animation … also careful with some of the animation some of this looks a little confusing." The screenshot showed the packet and its "to C" label sitting on the Switch label and port labels crowding the links.
- **Video frame (`LessonPlayer.js`):** top bar with a blinking PLAYING pill, scene number and title; gradient screen with a slowly drifting dot grid; a big numbered intro card at the start of every scene; captions moved inside the screen with the spoken word highlighted; progress bar split per scene (pause-question scenes in a different colour); ⛶ Full screen (Fullscreen API, fixed-overlay fallback for iOS, Escape exits, role=dialog). On a landscape phone the caption sits beside the diagram so the stage stays large.
- **More going on:** frames are envelopes with label pills that travel, stop at the edge of the device and fade, with an arrival ring; links pulse while traffic uses them; devices flash when they act; speech-bubble callouts say what each device is thinking ("Learned: A is on port 1", "C? Not in my table. Flood it!", "No tag? My native is 999. Into 999!", "Lowest ID: I'm root", "Not root, not designated: block"); switch LEDs blink; PC screens tint with their VLAN; new MAC-table rows slide in and highlight; card scenes get an icon tile and the newest bullet slides in.
- **Less confusing:** the forwarding scene's switch is now a wide switch with four numbered port sockets (no labels on the links); packets are drawn under devices and fade on arrival; the viewBox is cropped to the diagram so phones get a bigger picture; port pills can be flipped to the other side of a link (`flip`) — used for SW2's end of the trunk (native 1 / native 999 / allowed lists no longer overlap) and for the SW1–SW2 link in the spanning-tree triangle (DP/RP on the outside); the triangle's PC hangs straight under SW2 with SW2's bridge ID to the right (`subSide: 'below-right'`); `padLeft` on the triangle stage makes room for left-side bubbles, which were shortened to two lines.
- **Data (`ch-2-2-lesson.js`):** callouts + flash on most beats, card icons, the new SWITCH_LAN / TWO_SWITCHES / TRIANGLE layouts. Script text unchanged (12 scenes, 59 beats, ≈14 min).
- **Verified:** lint clean, lessoncheck OK, production build; timed screenshots of the forwarding, trunk, native VLAN, loop and election scenes on desktop and phone, full screen on an 844×390 landscape phone and a 1440×900 desktop (Escape closes it, no overflow, no page errors); the full lesson flow test passes on phone and desktop (question, done screen, transcript, no overflow).
- **To test:** open Network+ 2.2 → "▶ Watch the lesson first", press Play with sound on, try ⛶ Full screen with the phone turned sideways, and watch scenes 2, 6 and 9 for anything that still overlaps or confuses.

### Phase 183 — Narrated video lesson pilot (Network+ chapter 2.2) — Complete (pilot)
- **Request:** "make the pilot video for chapter 2.2" after discussing AI video options; the user wanted something different from reading the book, not the text read aloud.
- **Approach:** an in-app narrated lesson (no paid voice service or hosting needed): an original script written for listening, step-by-step SVG animations, browser text-to-speech with captions, and pause-and-answer questions. The same script could later be rendered to MP4 with a cloud voice (see Future Features).
- **Script (`src/data/guides/network-plus/lessons/ch-2-2-lesson.js`):** 12 scenes, 59 beats, ~2.1k words (≈14 min): intro; how a switch learns and forwards (MAC table fills, flooding, the reply); pause question; VLANs (broadcast stays in its VLAN, access ports, routing between VLANs, deleted VLAN = dark ports); trunks and 802.1Q tags (frame tagged on the trunk, stripped at the far end, VLAN range, allowed lists, no negotiation); the native VLAN trap (mismatch merges VLANs; double-tagging VLAN hopping step by step; the fix); pause question on stopping the hop; why loops are deadly (storm animation, no TTL); spanning tree in four steps (BPDUs, bridge ID, root, root ports, designated ports, block; the broadcast stopping at the blocked port; failover with correct new roles; choosing the root); pause question on a slower link; six more settings, each with a reason (voice VLAN, SVI, LACP, duplex, PortFast/BPDU guard, jumbo MTU); wrap-up pointing to the chapter, quiz, and Labs 29–31.
- **Player (`src/components/guide/LessonPlayer.js`) + route (`/study-hub/guide/[cert]/[chapter]/lesson`) + registry (`src/data/guides/lessons.js`):** animated stage or bullet card per scene, MAC table panel, legend line, captions for every beat, Web Speech narration with voice and speed choices and a captions-only mode (automatic fallback with timed auto-advance when the browser can't speak), questions with Skip, scene list, progress bar, link to the matching chapter page, done screen (read / quiz / Lab 29), full transcript, reduced-motion support. Chapter page 1 shows a "▶ Watch the lesson first" card when a lesson exists.
- **Reviews (blind, all fixes applied):**
  - SME: the port roles after the SW1–SW2 failure were swapped (now SW2's port toward SW3 = root port, SW3's formerly blocked port = designated); "a port in a missing VLAN goes dark" corrected (Cisco auto-creates the VLAN; deleting a VLAN is what darkens ports), which also fixed the same claim in **chapter 2.2's VLAN page note and recap**; Cisco-specific priority/terms qualified; classic cost table named; VLAN range explained; native mismatch may also be blocked by PVST+; Labs 29–31 instead of "Lab 29 covers all of this"; PortFast/MTU wording; flooding wording; SVI up conditions; dropped frame stops at the blocked port.
  - Beginner listener: no colours named (themes change them); "switch one" instead of "SW1" and "eight oh two dot one Q" spoken; each pause question read aloud; DP/RP/BPDU/bridge/access port/VLAN explained before they appear (plus an on-screen legend); overloaded beats split; rapid-fire items each given a reason; a new question 2 (stopping VLAN hopping) instead of one that repeated the narration; slower links cost more said before question 3; numbers spoken naturally.
- **Verified:** data checker (every packet path follows real links, port labels sit on real link ends, page ids exist, no spoken "SW1"/"802.1Q"/colour words), lint, `next build`, Playwright on phone and desktop: entry card → lesson, captions fallback in headless Chromium, scene jumps, MAC table, question answered correctly then the lesson continues, election legend, done screen with 3 links, transcript (62 paragraphs), no horizontal overflow, 0 errors; timed screenshots of the forwarding, VLAN, trunk, native, and election scenes checked by eye (label collisions fixed: VLAN numbers moved under PC names, triangle costs moved to the legend, short RP/DP labels on the failover step).
- **Not done:** voice quality on real devices not checked (headless has no voices); lessons for other chapters; MP4 export (see Future Features).

### Phase 182 — Network+ chapter 3.3 (Disaster Recovery Concepts) + 3 story labs — Complete
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Guide structure:** 3.3 registered in the Network+ index (`withPractice(ch_3_3, practice_3_3)`); 3.4–3.5 remain "coming soon".
- **Reading (`ch-3-3.js`):** 10 pages + generated review, ~5.9k words, 85 min. What a disaster is (four kinds, ransomware defined), DR vs business continuity vs backups vs HA vs the DR plan, a two-clinic ransomware example; RPO vs RTO (BIA, MTD, the records-server example with actual vs worst-case loss, the RTO clock including detection, essay analogy mapped) with the interactive `rpo-rto-check`; MTBF and MTTR (stages of repair, availability formula explained and worked, the 8,760-hour year, spare-on-the-shelf example, parallel availability step by step) with the interactive `mtbf-availability`; backups (full/incremental/differential with GB growth, snapshots, synchronous vs asynchronous replication, 3-2-1 + immutable at Brightwater, what to keep for network gear incl. vlan.dat); cold/warm/hot sites (timeframes, cost, choosing from RTO/RPO, location, cloud DR, DNS TTL/VPN readiness); high availability by layer, failover times, failback, N+1, a SPOF hunt; active-active vs active-passive (heartbeats, hold time, state sync, sticky sessions, the capacity trap, split brain, cashier analogy mapped); running a recovery (declaring, dependency order with a timed example, communication, runbooks, failback); testing (tabletop with injects, walkthrough, validation test ladder, a restore-test example, after-action reports); requirement → concept table, look-alikes, 2 drills.
- **Practice (`ch-3-3-practice.js`):** pretest 5, checks 20 (every page; incl. a recovery-order ordering item and a metrics matching item), quiz 24 (incl. a 3-2-1 multi, a site-speed ordering item, and a test-type matching item). Correct letters 12/10/12/10; only near-ties left in option length.
- **Glossary:** +19 terms (352 total): disaster-recovery, business-continuity, bia, rpo, rto, mtbf, mttr, incremental-backup, replication, cold-site, warm-site, hot-site, high-availability, failover, failback, active-active, active-passive, tabletop-exercise, validation-test. **Diagrams:** `rpo-rto-check` and `mtbf-availability` (interactive; exported `drCheck`, `availabilityCalc`).
- **Labs (`network-plus-guide.js`):** Lab 44 What Can We Afford to Lose? (6 steps, continues brightwater-3-2-watch.pkt: RPO/RTO from BIA answers, a TFTP backup audit + fresh CoreSW/EdgeR backups, MTBF/MTTR and a spare switch, DR site choices, a flooded-closet tabletop with injects, the IDF2SW restore runbook), Lab 45 The Restore Drill (6 steps: record state, delete IDF2SW, bootstrap a spare, `copy tftp: running-config`, find the vlan.dat and stale-backup gaps, after-action report with the measured RTO), Lab 46 Two Doors to the Cloud (6 steps: CloudSW + EdgeR2, HSRP active-passive, ECMP active-active, a timed failover, failback and the 50% rule, off-site config copies to CloudBackup and the remaining SPOFs). Checkpoint answers balanced (5/5/4/4), no clear length tells.
- **Reviews (blind, all fixes applied):**
  - SME: a page check asked for two decimal places where 99.996% rounds to 100.00% (now three decimals); HSRP failover time corrected to ~10 s to match chapter 2.1; the parallel calculator no longer shows 100.0000% or "0 seconds" (capped at >99.9999% / under 1 second); calculator presets aligned with the chapter (hourly replication, booking RPO 15 min); worst case vs actual data loss explained; preemption is off by default; STP row in the HA table; cloud DR cost wording; incremental-chain wording; vlan.dat qualified "in the default VTP mode"; Clinic A explanation; mirror site; hot-site explanation; capacity-rule wording; firewall-pair generalisation; MTTF/MTTR expansions; split brain in clusters; walkthrough added.
  - Beginner: ransomware, replicate, standby, snapshot, sticky sessions, directory, phone trees defined where used; the RTO clock including detection; availability formula and parallel formula explained step by step and moved before the calculator, with a second example; 8,760 hours explained; backup table columns, differential growth in GB, synchronous replication distance, 3-2-1 at Brightwater; DR-site timing wording, DNS TTL link; new worked examples (SPOF hunt, timed recovery order, restore test); capacity-trap arithmetic plus a safe example; NTP/DNS/DHCP pointed back to chapter 1.4; drill wording ("every 2 hours", exact 18 h).
  - Answer keys: 49/49 answered as keyed except the two-decimal item (fixed); giveaway distractors replaced in five items.
  - Packet Tracer: VLAN 10 renamed after the restore; CloudSW gets PortFast so failback doesn't stall 30 s; enable/setup-dialog steps for EdgeR/EdgeR2; separate interface commands instead of `interface range` on the 2911; TFTP list shows names only; EdgeR added to the MDF list; restored access VLAN 70 is auto-created (VLAN0070), so Printer2 normally works; separate `| include` lines; password lockout safety hint; CloudApp ARP-cache hint; HSRP resign vs hold time; `show running-config interface` fallback.
- **Verified:** validators, lab checker, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 24/24 saved to test_sessions/question_answers/topic_performance/guide_progress/guide_feedback, Lab 44 checkpoint), rpo-rto-check (three presets, zero-interval message, typed values) and mtbf-availability (three presets, parallel, typed values) in the browser, guide landing shows 3.3 linked, screenshots at 400px and 1440px with no overflow, 0 page errors. Harness fix: ordering answers are now clicked inside the question box (the coverage map repeats "Hot site").
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 181 — Network+ chapter 3.2 (Network Monitoring Technologies) + 3 story labs — Complete
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Guide structure:** 3.2 registered in the Network+ index (`withPractice(ch_3_2, practice_3_2)`); 3.3–3.5 remain "coming soon".
- **Reading (`ch-3-2.js`):** 12 pages + generated review, ~6.1k words, 95 min. Why monitor (pull vs push, NMS naming, a 7:40 outage with and without monitoring); SNMP (manager/agent/MIB, the OID tree as an address with where the analogy breaks, instances, request types, utilisation from two counter readings per direction, averages hide bursts, 32-bit wrap derived from 2³², HC counters) with the interactive `snmp-utilization`; traps/informs, community strings, v1/v2c/v3, auth vs priv with HMAC explained, security levels, v2c ACL and v3 group/user examples; flow data (one-way flows, key fields, export timers, NetFlow v5/v9/IPFIX/sFlow, a backup example with the arithmetic and a compromised-printer example); packet capture (capture vs display filters, a step-by-step capture, the unanswered-SYN example); port mirroring vs taps (SPAN/RSPAN/ERSPAN, oversubscription math, errored frames, breakout vs aggregating taps, the X-ray upload example); baselines (standard deviation explained, heart-rate analogy mapped, a worked 3-SD example, static vs dynamic thresholds) with the interactive `baseline-alert`; alerting and alert fatigue; log aggregation (syslog collector, one-timeline example, SIEM steps and a correlation example); API integration (webhooks, automation, keys/OAuth); discovery (methods, ad hoc vs scheduled, OUI mystery device); the four monitoring solutions with synthetic tests and performance terms; need → tool table, look-alikes, 2 drills.
- **Practice (`ch-3-2-practice.js`):** pretest 5, checks 24 (every page; incl. a solutions matching item), quiz 22 (incl. a community-string multi and a flow-pipeline ordering item). Correct letters 11/13/12/12; no longest-option tells left.
- **Glossary:** +13 terms (333 total): mib, community-string, snmpv3, flow-data, packet-capture, network-tap, baseline, anomaly-alert, syslog-collector, siem, webhook, network-discovery, synthetic-monitoring. **Diagrams:** `snmp-utilization` and `baseline-alert` (interactive; exported `snmpUtilization`, `baselineAlerts`, `BASELINE_DATA`).
- **Labs (`network-plus-guide.js`):** Lab 41 Asking the Switches (6 steps, continues brightwater-3-1-golden.pkt: read-only community locked by ACL 10 on CoreSW, MIB Browser Gets, utilisation from two counter readings, a refused host and a wrong community, the poll on UDP 161 in Simulation, a trap and SNMPv3 plan), Lab 42 Following the Conversations (6 steps: EdgeR on a routed CoreSW port + CloudApp, NetFlow export to MonitorServer and `show ip cache flow`, top talkers but no contents, SPAN to a Sniffer, capture vs display filters, remove the session + SPAN-or-tap choices), Lab 43 Before the Users Notice (6 steps: IP SLA to the cloud server, baseline thresholds worked out, an outage seen in SLA failures and syslog, an undocumented PC found through MAC/DHCP/ARP tables and its port shut, %SYS-5-CONFIG_I for configuration monitoring, a one-page monitoring plan). Checkpoint answers balanced, no length tells.
- **Reviews (blind, all fixes applied):**
  - SME: "600 MB" corrected to 75 MB (600 megabits); the "private" drill explanation (renaming doesn't change rights); counter-wrap understatement; per-direction utilisation; flows are one-way; export timers and the sFlow port; BPF capture-filter wording and `tcp port 80`; mirroring hides errored frames, not their effects; breakout vs aggregating taps (chapter, table, quiz explanation); the correlation example's wording; 40% → 35% on the compare page to match the baseline data; a page-check explanation; Cisco-specific mirroring behaviour labelled; the 64-bit wrap figure in the widget is now exact.
  - Beginner: NMS naming tied to chapter 1.4; a with/without example on the first page; OID instances and a mapped address analogy; GetNext/GetBulk moved out of the steps; Gi0/2 as a 1 Gbps port and inbound-only; averages hiding bursts; wrap derived step by step; auth/priv and HMAC defined before the table; `RO 10` and the v3 group explained (with the ACL); DSCP and TCP flags tied to earlier chapters; a backup example whose numbers add up; a second flow example; pcap/BPF expanded; capture steps + worked example; mirroring config context, oversubscription math, and a worked example; standard deviation explained with a worked 3-SD example; the static-threshold weakness logic; analogy moved next to the definition; baselines for changes and capacity; syslog transports; a syslog timeline example; webhook/OAuth/instance explained; the API example's 3-minute rule; OUI in the discovery example; synthetic and performance paragraphs moved above the table, discards defined; the four-views example reworked (jitter target, update downloads, timeline logic).
  - Answer keys: 47/47 answered correctly blind; throwaway distractors replaced in four items, a stem/answer word echo removed, the baseline-length item reworded, a vague "its port" fixed, one pretest answer moved off D.
  - Packet Tracer: router-to-server link needs a crossover; `enable` added before CoreSW configuration in Labs 42 and 43; which device each Lab 43 step-4 command runs on; ifTable read via GetBulk and ifDescr (and the CLI counter is a separate count); `show access-lists 10` added; MIB tree's router_std_MIBs node; wrong-community wording; NetFlow collector port and protocol-total hedges; Sniffer cable and service; Simulation filter wording; the Sniffer removed and Fa0/11 shut at the end of Lab 42; MAC table fallback; the "changed state to up" message names.
- **Verified:** validators, lab checker, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 22/22 saved to test_sessions/question_answers/topic_performance/guide_progress/guide_feedback, Lab 41 checkpoint), snmp-utilization (both examples, 64-bit wrap text, a typed reading) and baseline-alert (static 70 and 30, dynamic 3 and 1) in the browser, guide landing shows 3.2 linked, screenshots at 400px and 1440px with no overflow, 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 180 — Network+ chapter 3.1 (Organizational Processes and Procedures) + 3 story labs — Complete (domain 3.0 started)
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Guide structure:** domain "3.0 Network Operations" added to the Network+ guide index (name matches examVersions), with 3.1 built and 3.2 Network Monitoring Technologies, 3.3 Disaster Recovery Concepts, 3.4 IPv4 and IPv6 Network Services, 3.5 Network Access and Management Methods as "coming soon" placeholders.
- **Reading (`ch-3-1.js`):** 12 pages + generated review, ~6k words, 90 min. Why documentation matters (a 2 a.m. outage with and without it); physical vs logical diagrams, rack diagrams, cable maps (one fault traced through four documents); layer 1/2/3 diagrams (what each shows and omits, the commands that reveal each, discovery tools) with the interactive `layer-views`; asset inventory (hardware, software, licensing models, warranty/support, RMA, CMDB relationships, a vulnerability lookup, a lapsed subscription); IPAM (DDI, discovery, utilisation, history, a duplicate-address example); SLAs (contents, uptime table with the arithmetic, why two independent links beat one, pizza analogy mapped) with the interactive `uptime-calc`; wireless surveys (predictive/passive/active, heat maps, RSSI and dBm explained, −67 dBm for voice, an SNR example, when to re-survey); EOL vs EOS and decommissioning (NIST SP 800-88 clear/purge/destroy, every record to update); software management (patches/OS/firmware, release notes and advisories, CVSS, hash check before lab testing, staged rollout, rollback image); change management (request tracking stages, backout plan, CAB, maintenance window, standard/normal/emergency changes, a service request example, the allowed-vlan-replaces-the-list trap and the `add` fix); configuration management (production/backup/golden, drift, running vs startup, recipe analogy mapped); quick reference, look-alikes, two drills. All 23 official leaf bullets mapped.
- **Practice (`ch-3-1-practice.js`):** pretest 5, checks 24 (every page; incl. a software-update ordering item and a need→record matching item), quiz 22 (incl. an inventory multi, a change-process ordering item, and a document→purpose matching item). Correct letters 13/11/10/12; remaining longest-option tells are near-ties.
- **Glossary:** +17 terms (320 total): physical-diagram, logical-diagram, rack-diagram, cable-map, asset-inventory, ipam, sla, site-survey, heat-map, eol, eos, firmware, decommissioning, change-management, backout-plan, config-management, golden-config. **Diagrams:** `layer-views` and `uptime-calc` (interactive; exported `LAYER_VIEWS`, `uptimeDowntime`, `fmtDuration`).
- **Labs (`network-plus-guide.js`):** Lab 38 Draw It Three Ways (6 steps, continues brightwater-2-4-healthy.pkt: L1/L2/L3 diagrams from CDP, interface status, VLANs/trunks, SVIs/routes; asset inventory from show version; IPAM sheet from DHCP bindings; one PC traced through every document), Lab 39 The Change Window (6 steps: CR-1042 with test and backout plans, TFTP backups first, VLAN 70 on the core, the trunk-allowed-list mistake caught by the test plan, backout and the correct `add`, save + after-backups + close with the incident), Lab 40 The Golden Standard and a Retired Switch (6 steps: running vs startup finds an unsaved change, golden checklist audit finds missing BPDU guard fixed as a standard change, software record + upgrade plan, OldSW erased with write erase + delete vlan.dat + reload, every record updated) → previews 3.2. Checkpoint answers spread 3/5/6/4, no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: the retired-switch example now leaks VLANs, addresses, and reversible passwords (the VPN key was on R1, not a switch); the vulnerability example names one model (3560) and one switch; a cable-map port mismatch (Fa0/7); the update order now verifies the hash before lab testing (chapter, recap, ordering item, Lab 40); the layer 3 view explains why IDF2SW drops out and that the voice subnet is omitted; CDP/LLDP named as layer 2 protocols used for layer 1 facts; a drill explanation; a page-check explanation; the uptime calculator now treats an empty box as "enter a percentage."
  - Beginner: `allowed vlan add` shown as the safe command; maintenance window, rollback vs backout, image, release notes, advisories, hash mechanics, CVSS bands, RSSI and why dBm is negative, an SNR worked number, rogue AP, DDI, CMDB relationships, asset tag, seats, version comparison, managed service provider, escalation, certificate revocation, purge methods, cable certification, and the SLA arithmetic all explained; two mapped analogies (SLA as a pizza promise, configuration management as recipes) and second examples (a standard change via a service request, a lapsed subscription); recaps now match their pages.
  - Answer keys: 51/51 answered correctly blind; fixes for a debatable ordering item, EOL wording, the Q4 stem's location, a decommissioning option (mark retired, don't delete history), emergency-change review afterwards, a synonym pair (Golden/Baseline → Startup), and about twenty throwaway distractors replaced with believable near-misses.
  - Packet Tracer: IDF2SW is password-protected since Lab 37, so every IDF2SW step now has a login hint and starts with enable; the 3560's older IOS shows no L routes; OldSW needs enable before and after the reload; delete asks two questions and the setup dialog is hedged; the 2960 model string; Vlan70's state now shown with show ip interface brief (plus no shutdown on the SVI); a spanning-tree wait after the backout; where to set the printer's DHCP; CDP neighbors hedged for the APs/WLC; the filtered spanning-tree and logging lines; a missing show command; a phones wording fix.
- **Verified:** validators, lab checker, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 22/22 saved to test_sessions/question_answers/topic_performance/guide_progress, Lab 38 checkpoint), layer-views (all three layers, aria-pressed, after a layout pass so no label is clipped on phones) and uptime-calc (four presets, a typed value, the empty-box message) in the browser, guide landing shows domain 3.0 with 3.1 and the placeholders, screenshots at 400px and 1440px, 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 179 — Network+ chapter 2.4 (Physical Installations) + 3 story labs — Complete (domain 2.0 finished)
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Reading (`ch-2-4.js`):** 11 pages + generated review, ~6.5k words, 85 min. A desk-to-core walk through structured cabling; MDF vs IDF (demarc, the 90 m in-wall limit as the reason for IDFs, why the backbone is fiber incl. ground differences and single-mode for future speed, the North clinic second-floor example, post-office analogy mapped); racks (19 in front panel with ears, 17.75 in opening, 1U = 1.75 in, 42U, 2-post/4-post/cabinet/wall-mount, depth, five-step sizing, 7U → 12U example); airflow (every watt becomes heat, hot/cold aisle, blanking panels, port-side intake vs exhaust with the interactive `airflow-check`, ToR worked example, small-IDF note); patch panels (110 IDC punch-down, solid vs stranded, label scheme) and fiber distribution panels (fusion splice to pigtails or MPO cassettes, splice trays, bend radius, cleaning); lockable (how console password recovery works, layered physical security, perforated doors, storeroom IDF example); UPS (blackout, sag vs brownout, surge, noise; standby/line-interactive/online with AC, DC, and the inverter explained and why transfer time rarely matters; VA vs watts and power factor; runtime and why it falls faster than load rises; generator bridge; battery life; IDF-2 sizing example); PDUs (basic/metered/monitored/switched), circuits and breakers, A/B feeds, power load (amps = W ÷ V, the 80% continuous rule and why, 120/208/230 V and auto-ranging supplies, a 2,400 W worked example incl. why splitting circuits isn't A/B redundancy, BTU/h) with the interactive `power-load` calculator; temperature (ASHRAE 18–27 °C at the intake) and humidity (ESD vs condensation, ~40–60% RH, sensors and alerts); fire (triangle and how each agent works, detection incl. aspirating, EPO, wet/dry/pre-action/deluge, clean agents, halon, CO₂, Class C); quick reference, look-alikes, two drills. All 14 official leaf bullets mapped.
- **Practice (`ch-2-4-practice.js`):** pretest 5, checks 22 (every page; incl. a desk-to-switch ordering item and a UPS/PDU/panel matching item), quiz 22 (incl. a physical-security multi and a situation→fix matching item). Correct letters 10/13/12/10; remaining longest-option tells are near-ties.
- **Glossary:** +16 terms (303 total): structured-cabling, mdf, idf, demarc, rack-unit, patch-panel, fiber-panel, hot-cold-aisle, port-side-airflow, ups, pdu, power-load, esd, pre-action, clean-agent, epo. **Diagrams:** `airflow-check` and `power-load` (interactive; exported `airflowCheck`, `powerLoad`).
- **Labs (`network-plus-guide.js`):** Lab 35 Two Closets and a Backbone (6 steps, continues brightwater-2-3-secure.pkt: Physical workspace MDF, IDF2SW on a backbone trunk, VLANs + voice desk ports, DHCP across the trunk, IDF-2 closet, cable schedule, patch panel map), Lab 36 Power, Air, and the Rack (5 steps: show power inline, rack elevation 10U → 24U, 930 W power plan with UPS and PDU, save + reload the core to see an unprotected power blink, port-side exhaust choice), Lab 37 Keeping the Closets Healthy (5 steps: syslog from both switches to MonitorServer, cut the backbone and read the core's messages, environmental alert plan, fire plan, console lock-down backing the locked cabinet) → previews domain 3 / chapter 3.1. Checkpoint answers spread 4/5/4/3, no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: the 19-inch figure is the front panel width (rails ~17.75 in apart); pre-action still uses water (compare table split into clean agent vs pre-action rows); how chemical clean agents work (mainly heat absorption); a half-endorsed distractor explanation; sag vs brownout; voltage regulation boosts/trims rather than handling spikes; 2-post rails described correctly; UPS runtime figure (10–15 min); ASHRAE humidity note; demarc wording (glossary too); minor wording on rack airflow, blanking panels, and 110 contacts.
  - Beginner: a logic error (splitting a load across two circuits isn't A/B redundancy) fixed; AC/DC/inverter, circuits and breakers, continuous load and the 80% reason, VA vs watts, why runtime falls faster than load, why transfer time rarely matters, single-mode choice and electrical ground, fusion splicing/pigtails/MPO cassettes, which end is the fan side, rack ears, how password recovery works, BTU, raised floors, and the UPS recap now matching the page.
  - Answer keys: 49/49 answered correctly blind; fixes for the password stem and a partly-true option, a rack question that now tests the growth step, the clean-agent stem, throwaway options replaced with near-misses (airflow, storeroom, MDF multi, pretest dry pipe), a repeated phrase between two questions, a Cat 6A near-miss for the distance question, and a generic UPS definition in the matching item.
  - Packet Tracer: no wrong answers or numbers; the reload and PoE verify texts no longer promise PoE loss PT may not model (power adapters from Labs 31/33 keep devices lit), a hint for a backbone that turns red after moving IDF2SW, the trunk forming before IDF2SW is configured (dynamic auto), IDF2SW's VLAN list (10, 20, 50 only), IDF2SW's syslog commands written out with mode changes, clearer syslog and PortFast hints, IDF2SW's own "up" messages lost during spanning tree listening/learning, a checkpoint option's grammar, and less cluttered diagram placement.
- **Verified:** validators, lab checker, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 22/22 saved to test_sessions/question_answers/topic_performance/guide_progress, Lab 35 checkpoint), airflow-check (all four combinations, aria-pressed) and power-load (four examples + a typed 930 W) in the browser, guide landing shows 2.4 built, screenshots at 400px and 1440px, 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features). Packet Tracer can't model heat, humidity, UPSs, PDUs, or fire systems, so those steps are planning work in the learner's notes.

### Phase 178 — Network+ chapter 2.3 (Wireless Devices and Technologies) + 3 story labs — Complete
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Reading (`ch-2-3.js`):** 12 pages + generated review, ~6.6k words, 95 min. Wi-Fi basics (shared air, half duplex, airtime, MHz vs GHz, the decisions table); the three bands (2.4/5/6 GHz trade-offs, why slow devices cost everyone airtime, 6 GHz = Wi-Fi 6E/7 + WPA3) and band steering step by step (delayed 2.4 GHz probe replies, 802.11v suggestions, same SSID on both bands); channels (5 MHz spacing vs ~20 MHz signals with the arithmetic, 1/6/11, co-channel vs adjacent-channel, channel width and bonding with the 5 GHz channel counts, why 5 GHz numbers jump by four, motorway analogy mapped) with the interactive `channel-overlap` planner; regulatory domains and 802.11h (DFS: 60 s check, 10 min on EU weather-radar channels, leave on radar, 30 min avoidance; TPC; U.S. DFS channels; airport worked example); SSID, BSS/BSSID, ESS/ESSID, IBSS, one BSSID per SSID per radio, reading a scan, hidden SSIDs; infrastructure, ad hoc (and Wi-Fi Direct), point to point/multipoint, mesh with a kennel-yard example; antennas (dB/dBi explained, omni vs patch/Yagi/dish, polarization, legal limits); WPA2 (AES-CCMP, keys, 4-way handshake, offline guessing explained) and WPA3 (SAE before the 4-way handshake, forward secrecy, PMF, 192-bit, OWE, transition mode); PSK vs Enterprise (directory, EAP, certificates/TLS, PEAP vs EAP-TLS, how the AP gets the key, roles table, leaver example); guest networks (SSID + VLAN + ACL + client isolation) and the captive-portal sequence with its HTTPS limit; autonomous vs lightweight (split MAC, discovery incl. DHCP option 43, CAPWAP 5246/5247, local mode vs FlexConnect, cloud-managed, chain-store analogy mapped); quick reference, look-alikes, two drills. All 19 official leaf bullets mapped.
- **Practice (`ch-2-3-practice.js`):** pretest 5, checks 25 (every page; incl. an 802.1X role matching item and an AP start-up ordering item), quiz 23 (incl. a WPA3 multi, a needs→design matching item, and a captive-portal ordering item). Correct letters 11/14/13/10; remaining longest-option tells are near-ties.
- **Glossary:** +21 terms (288 total): regulatory-domain, dfs, channel-width, non-overlapping, band-steering, bssid, ess, ad-hoc, omni-antenna, directional-antenna, wpa2, wpa3, sae, psk, dot1x, radius, eap, captive-portal, autonomous-ap, lightweight-ap, capwap. **Diagram:** `channel-overlap` (interactive; exported `channelOverlap`).
- **Labs (`network-plus-guide.js`):** Lab 32 Two Access Points, One Network (5 steps, continues brightwater-2-1-backup.pkt: BSSID = radio MAC, second autonomous AP with the same SSID on a non-overlapping channel, roaming when ExamAP's radio goes off, a 1/6/11 plan on paper, a 5 GHz AccessPoint-PT-A the 2.4 GHz card can't see), Lab 33 A Controller Takes Over (6 steps, continues brightwater-2-2-core.pkt: VLAN 60 + AP DHCP + trunk, WLC-2504 by browser, two 3702i lightweight APs join, one WLAN pushed to both, one passphrase change, CAPWAP in Simulation), Lab 34 Logins for Staff, a Lobby for Guests (6 steps: RADIUS on Server-PT AAA, WLC RADIUS server, WLAN switched to 802.1X, one user removed, guest VLAN 30 SSID, GUEST-IN ACL + captive-portal plan) → previews 2.4. Checkpoint answers spread 4/5/5/3, no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: SAE replaces WPA2-Personal's password-based key setup, not the 4-way handshake (chapter, glossary, quiz option); Wi-Fi Direct isn't strictly ad hoc (one device plays AP; quiz distractor replaced); PEAP = server certificate only with the password login inside TLS; TPC described as a maximum the AP announces; "channel 11 is the last one normally used in the U.S."; EU weather-radar 10-minute check.
  - Beginner: airtime, MHz, the five-apart arithmetic, why 5 GHz numbers jump, dB/dBi, the scan example's three BSSIDs explained, why hidden SSIDs leak, AES/CCMP/keys and why a captured handshake allows guessing, management frames, OWE expanded, why transition mode is weaker, directory/Active Directory, EAP/certificate/TLS before PEAP and EAP-TLS, how the AP gets the session key, client isolation, why HTTPS can't be redirected, split MAC, DHCP options and option 43, rogue AP, why controller roaming is faster, ETSI, Lab 6 pointer.
  - Answer keys: 53/53 answered correctly blind; fixes for a guessable DFS option, a hard-to-parse comparison stem, 6 GHz "or Enhanced Open", a FlexConnect label, the AP join wording, a single-antenna option, a nonsense distractor, an absolute-word distractor, and "two SSIDs on each of its two radios".
  - Packet Tracer: Lab 33's verify named the wrong DHCP pool (STAFF, not DATA); the WLAN security steps now untick the default 802.1X before ticking PSK (and the reverse in Lab 34); a CAPWAP Simulation filter step and a hedged port note; the vet1 removal now uses Remove on the selected row and forces a fresh login (Authentication Disabled → WPA2); WLC login and setup-wizard fallback hint; VetLaptop may roam on its own; a PC Wireless fallback for reading the BSSID; a second-AAA-client fallback; the GuestPhone Desktop path and a Tablet-PT fallback; the earlier phone/LobbyPC DHCP bindings; channel 3 overlaps both 1 and 6; a loosely worded checkpoint option; the guest SVI on the topology label; the 5 GHz laptop module named (hedged).
- **Verified:** validators, lab checker, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 23/23 saved to test_sessions/question_answers/topic_performance/guide_progress, Lab 32 checkpoint), channel-overlap in the browser (five presets with aria-pressed, the three selects, clean/workable/poor verdicts), guide landing shows 2.3 built and 2.4 coming soon, screenshots at 400px and 1440px, 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features). Captive portals and WPA3 can't be built in Packet Tracer, so Lab 34 plans the portal on paper.

### Phase 177 — Network+ chapter 2.2 (Switching Technologies and Features) + 3 story labs — Complete
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Reading (`ch-2-2.js`):** 12 pages + generated review, ~7k words, 95 min. Switching basics (MAC learning, flooding, broadcast domains, frame size 14+1500+4, what you configure); VLANs + VLAN database (vlan.dat in flash, normal vs extended range and where each is saved, default VLANs that can't be deleted, delete-and-recreate effect); trunking (access vs trunk, 802.1Q tag fields incl. PCP/VID, allowed lists, why DTP is turned off); native VLAN (untagged frames, control traffic, CDP mismatch warning, double-tagging VLAN hopping explained one way only, unused native VLAN fix); voice VLAN (PoE → CDP/LLDP-MED → CoS 5 → DHCP, data + voice on one port); SVI (layer 3 switch routing, management VLAN with examples, when an SVI is up, up/down when the last port goes); link aggregation (LACP active/passive vs on, hash example, matching member settings); speed + duplex (autonegotiation, duplex mismatch symptoms with late collisions/FCS/CRC/runts defined, why 1000BASE-T needs autoneg); spanning tree (loops and broadcast storms, BPDUs and how switches agree, root bridge, extended system ID, port roles and states, RSTP, PortFast + BPDU guard, err-disabled); STP election worked twice with the interactive `stp-election` (second example with a slow link, tie-break by lower port ID on the neighbor's side, short-method costs noted); MTU + jumbo frames (9000, every hop must match, ping -f -l 8972 with the 20+8 header math); quick reference, look-alikes, two drills. All 10 official leaf bullets mapped.
- **Practice (`ch-2-2-practice.js`):** pretest 5, checks 24 (every page; incl. an ordering and a matching item), quiz 22 (incl. a multi and a matching item). Correct letters 10/13/12/12; the 4 remaining longest-option tells are near-ties.
- **Glossary:** +15 terms (267 total): vlan-database, access-port, svi, native-vlan, voice-vlan, link-aggregation, autonegotiation, stp, root-bridge, bpdu, rstp, portfast, broadcast-storm, jumbo-frame, vlan-hopping. **Diagram:** `stp-election` (interactive; exported `stpElect`, all 12 root/slow-link combinations checked by hand and by the SME).
- **Labs (`network-plus-guide.js`):** Lab 29 VLANs Done Properly (6 steps, continues brightwater-2-1-stick.pkt: VLAN database, delete/recreate VLAN 30, management VLAN 99 SVI + default gateway, trunk allowed lists, native VLAN 999 on switch and router, access-port audit), Lab 30 Two Switches, One Loop (6 steps, continues brightwater-2-2-vlans.pkt: BldgSW2 + two trunks, STP blocks one, root priority 4096, PVST+ vs rapid-pvst failover, LACP port channel, native VLAN mismatch), Lab 31 A Switch That Routes, and a Phone That Shares a Port (6 steps, new file brightwater-2-2-core.pkt: 3560 SVIs + ip routing, SVI autostate, voice VLAN + DHCP + PoE phone, PortFast + BPDU guard vs a rogue switch, speed/duplex reading, jumbo plan) → previews 2.3. Checkpoint answers spread 5/4/5/4.
- **Reviews (blind, all fixes applied):**
  - SME: root-bridge glossary "does" (which end of a redundant link blocks); STP tie-break is the lower port ID on the neighbor's side, plus a short-method cost note; the compare-table loop row (BPDU guard would have err-disabled the port); SVI up conditions now include "not shut down"; RSTP row (802.1D-2004, Cisco rapid-pvst, many switches default to PVST+); extended-range VLAN storage wording; voice VLAN DHCP-option caveat; the loop quiz stem now says spanning tree is off; the duplex quiz stem names the hard-set speed.
  - Beginner: broadcast domain defined before use, frame-size breakdown, native VLAN control traffic and CDP, how attack software writes tags, voice VLAN steps reordered with PoE/CDP/LLDP-MED defined, SVI examples and why a management VLAN, LAG hash example and why LACP over "on", late collision/FCS/CRC/runt definitions, why 1000BASE-T needs autoneg, extended system ID, how switches agree via BPDUs, a second worked election with a slow link, listening/learning/edge port/err-disabled in tables, ping header math.
  - Answer keys: 51/51 answered correctly blind; wording flags fixed (two stems, three options, one matching definition).
  - Packet Tracer: SVI with no active port shows up/down (not down/down) and step 2 now runs show ip route; PT's 2960 lists 1-1005 allowed on a trunk; the rogue switch needs a Copper Cross-Over cable and the err-disable check uses show interfaces status; the native-mismatch CDP log names the member ports; a 3560's 10/100 ports can't run jumbo frames; Vlan99 comes up from the trunk alone; HSRP gateway wording; a "wait for listening/learning" hint before show ip route.
- **Verified:** validators, lab checker, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 22/22 saved to test_sessions/question_answers/topic_performance/guide_progress, Lab 29 checkpoint), stp-election in the browser (aria-pressed roots, blocked port changes for every root and slow link), guide landing shows 2.2 built and 2.3 coming soon, screenshots at 400px and 1440px (no overflow, no text <12px on phones; desktop lab pages carry the existing small topology labels), 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 176 — Network+ chapter 2.1 (Routing Technologies) + 3 story labs — Complete (domain 2.0 started)
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Guide structure:** domain "2.0 Network Implementation" added to the Network+ guide index (name matches examVersions so quiz results land in the right topic_performance row), with 2.1 built and 2.2 Switching Technologies and Features, 2.3 Wireless Devices and Technologies, 2.4 Physical Installations as "coming soon" placeholders. The guide landing and sidebar pick it up automatically.
- **Reading (`ch-2-1.js`):** 11 pages + generated review, ~6.5k words, 95 min. Routing table, route sources and codes, reading a route line, sorting-office analogy mapped; static routes (default route, floating static via AD, interface-down caveat and IP SLA, when to use static); dynamic routing (neighbor → exchange → calculate → keep checking, convergence, IGP/EGP, distance vector / link state / path vector, RIP's 15-hop limit, directions analogy mapped); OSPF (router ID, hellos/dead, DR/BDR, LSAs, LSDB, SPF, cost formula worked on the clinics, reference bandwidth example, areas + ABR, wildcard masks); EIGRP (topology table, DUAL, successor/feasible successor with the feasibility check, real metrics 130,816/156,160, variance 2 example, external = redistributed); BGP (AS/ASN, configured TCP 179 peers, AS path loop prevention, policy, ~1M routes, eBGP 20 / iBGP 200 and why, Brightwater example, three-protocol table); route selection (longest prefix → AD → metric, AD table, worked example, interactive `route-lookup`); NAT/PAT (all four inside/outside local/global terms, static/dynamic/PAT, two-PC translation table, port forwarding, costs); FHRP/VIP (why a virtual MAC, priority/hello/hold/gratuitous ARP/preemption, HSRP/VRRP/GLBP, load-balancer VIP, on-call phone analogy mapped); subinterfaces (access vs trunk ports and the 802.1Q tag, router on a stick worked on the new building, SVI pointer to 2.2); quick reference, look-alikes, two drills. All 12 official leaf bullets mapped.
- **Practice (`ch-2-1-practice.js`):** pretest 5, checks 22 (every page; incl. a route-selection ordering item and a protocol matching item), quiz 22 (incl. an OSPF ordering item, a PAT multi, and an AD matching item). Correct letters 9/13/12/10; longest-option tells 9/44, all near-ties.
- **Glossary:** +22 terms (252 total): static-route, default-route, floating-static, routing-protocol, convergence, igp, distance-vector, link-state, ospf, eigrp, bgp, autonomous-system, administrative-distance, metric, longest-prefix, pat, port-forwarding, fhrp, hsrp, subinterface, router-on-a-stick, wildcard-mask. **Diagram:** `route-lookup` (interactive; exported `routeLookup`, every example destination checked).
- **Labs (`network-plus-guide.js`):** Lab 26 Let the Routers Talk (6 steps, continues brightwater-1-8-golden.pkt: OSPF area 0 on the three clinics, FULL neighbors, static vs OSPF routes and longest prefix, statics retired, link failure → [110/3] via North, ip ospf cost steering), Lab 27 Two Doors to the Internet (6 steps, continues brightwater-1-8-dualstack.pkt: floating static default AD 250, main line shut, why FrontDesk fails, PAT on G0/2, translation table, fallback), Lab 28 One Cable, Two Routers (6 steps, continues brightwater-1-7-vlsm.pkt: BldgSW VLANs 10/20/30 + trunk, NewBldg subinterfaces, inter-VLAN routing, BldgR2 + HSRP VIP 172.16.40.1, failover, preemption) → previews 2.2. Checkpoint answers spread 5/4/5/4, no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: EIGRP example metrics were impossible (now real 256-multiples with a numeric feasibility check); route-selection example and the lookup table didn't fit the chapter's topology (North's /24 now via 172.16.1.2 at cost 2; the second connected link added; the OSPF /22 summary became an EIGRP summary, which is realistic in one area); path vector now described by AS path (chapter + glossary); /24 vs /32 loopback note on page 1; a check made unambiguous (internal EIGRP); a false cost explanation; OSPF 224.0.0.6 wording; GLBP's per-router virtual MACs; RIP hop example in the glossary; wildcard explanation wording.
  - Beginner: added access vs trunk ports and the 802.1Q tag before subinterfaces, the /32 explanation, why FHRP needs a virtual MAC, priority range and default, hellos vs hold time, gratuitous ARP, when to want preemption, "static routes show metric 0", EIGRP's topology table, feasibility check and a variance example, external = redistributed, ABR and DR defined, a reference-bandwidth example, wildcard bits, outside local/global, a dynamic NAT pool example, why iBGP's AD is 200, and why RIP stops at 16.
  - Answer keys: 47/47 answered correctly blind; four wording flags fixed (static-routing Q4 option, Q13's false "lower metric" distractor, Q16 stem, compare 2 wording).
  - Packet Tracer: no blockers. Lab 26 step 5 now brings the link back up in its own commands (step 6 depends on it); step 6's return-path claim corrected (South keeps the direct path to HQ's loopback; replies to 172.16.1.1 can use either equal path), show ip route added, a "brief" fallback hint; Lab 28 BldgR2 hint answers the setup dialog first; an arguably-true checkpoint distractor replaced; BldgR2's show standby brief added as a hint and failover time tied to the 10 s hold time; trunk timing in Lab 28 step 1 corrected.
- **Verified:** validators, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 22/22 saved to test_sessions/question_answers/topic_performance/guide_progress, Lab 26 checkpoint), route-lookup checks in the browser (rules 1/2/3, ECMP, invalid input), guide landing shows domain 2.0 with 2.1 and the three placeholders, screenshots at 400px and 1440px (no overflow, no text <12px on phones; desktop lab pages carry the existing small labels), 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 175 — Network+ chapter 1.8 (Modern Network Environments) + 3 story labs — Complete (domain 1.0 finished)
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Reading (`ch-1-8.js`):** 11 pages + generated review, ~8.2k words, 90 min. The three planes and APIs (REST, JSON); SDN (controller, northbound/southbound APIs, central policy management, application aware, quarantine worked both ways, navigation analogy mapped, SDN vs NFV); SD-WAN (MPLS hub-and-spoke backhaul problem, edges + orchestrator overlay, the four objective features, Brightwater three-clinic worked example, exam-phrase table); VXLAN (VM mobility and the VLAN limit, VTEP/VNI/UDP 4789, underlay vs overlay, frame walk-through over Lab 19's fabric, MTU cost, DCI, BGP EVPN, two-tenant example, container analogy mapped); zero trust (policy-based authentication, authorization with decision/enforcement points, least privilege, Dr. Patel walk-through, VPN contrast, microsegmentation, hotel-key analogy mapped); SASE/SSE (PoPs, SWG/CASB/ZTNA/FWaaS table, SASE = SD-WAN + SSE, one request step by step, the objective's "Secure Access Secure Edge" spelling noted); IaC (declarative vs imperative, idempotent, playbook read line by line, drift with an example, compliance, automated upgrades, dynamic inventories, 300-router worked example); source control (commits, central repo with pull/push, branches + merge requests, merge conflicts, worked VLAN example, shared-document analogy mapped); IPv6 (exhaustion, hex, RFC 5952 shortening, /48 → /64 plan, address-type table, NDP, SLAAC + EUI-64); transition (dual stack with A/AAAA, 6in4 protocol 41 and GRE tunnels, NAT64 + DNS64 with the hex worked); quick reference, look-alikes, two drills. All 22 official leaf bullets mapped.
- **Practice (`ch-1-8-practice.js`):** pretest 5, checks 22 (every page; incl. a source-control ordering item and a technology→problem matching item), quiz 22 (incl. multi and an IPv6-prefix matching item). Correct letters 11/11/11/12; longest-option tells 3/45, all near-ties.
- **Glossary:** +26 terms (230 total): control-plane, data-plane, api, sdn, sd-wan, ztp, vxlan, vtep, vni, dci, zero-trust, least-privilege, ztna, sase, sse, iac, playbook, config-drift, version-control, branch, merge-conflict, ipv6, link-local, slaac, dual-stack, nat64. **Diagrams:** `vxlan-packet` (static layout), `ipv6-compress` (interactive; exported `ipv6Info`, checked against Python's ipaddress on 17 addresses plus 6 invalid inputs).
- **Labs (`network-plus-guide.js`):** Lab 23 Two Stacks (6 steps, continues brightwater-1-7-addresses.pkt: dual stack on R1 + SLAAC PCs + static Records, IPv6 routes, NDP in Simulation, /64 plan), Lab 24 Across the IPv4 Sea (6 steps, continues brightwater-1-7-summary.pkt: 6in4 tunnel HQ↔South with GRE fallback, IPv6 static routes, protocol 41, tunnel MTU, DNS64 addresses on paper), Lab 25 The Golden Config (6 steps, continues brightwater-1-8-tunnel.pkt: TFTP ConfigServer as the central store, v1 backups, drift, merge-not-replace restore, v2 template banner + change log, upgrade runbook) → previews domain 2 / chapter 2.1. Checkpoint answers spread 5/4/4/5, no length giveaways. Every number (IPv6 forms, NAT64 hex) checked with Python's ipaddress.
- **Reviews (blind, all fixes applied):**
  - SME: drill "shortest" was ambiguous (now "standard shortened form"); playbook YAML was invalid and banners need ios_banner (rows rewritten); SASE/SSE explanation corrected (SASE includes site edges); NDP wording (solicitation to the solicited-node multicast group, advertisement unicast); "three pages back"; Git also stops on adjacent-line changes; "LANs are always /64" softened (/127 on router links); VXLAN legend now explains the UDP source-port hash for ECMP.
  - Beginner: added JSON/REST, MPLS, why X-ray uploads tolerate loss, underlay definition, how a VTEP knows the VNI and MAC location, why a moved VM needs the same subnet, reserved VLAN IDs, BGP EVPN in plain words, a two-tenant VXLAN example, inventory/module/variable/YAML before the playbook, a drift example, checksum explained, pull/push, a coherent merge-conflict story (Sam's merged branch), /48 → /64 arithmetic and which groups are which, hex subnet numbers, the 2000::/3 and fd00::/8 explanations, ICMPv6, an EUI-64 example, a "why it matters" hook for IPv6, A/AAAA records, the decimal-to-hex method for DNS64, NAT64's port sharing tied to chapter 1.3's NAT gateway (not PAT, which is 2.1), and a SASE request step by step.
  - Answer keys: 51/51 answered correctly blind; 10 questions with off-topic or absolute distractors rewritten with on-topic misconceptions (PRE3, why-modern 1, zero-trust 2, sase-sse 2, and quiz items on posture, SASE performance, compliance, upgrades, branches).
  - Packet Tracer: Lab 24's tunnel ping moved after both ends are configured, with show interfaces Tunnel0 added; tunnel MTU hint now points at "Tunnel transport MTU" / "MTU is" (the first MTU line is a large default); a fallback if neither tunnel mode carries IPv6; NDP step now picks the FF02::1:FF packet and covers a separate NDP filter; copy tftp running-config's three prompts; missing show commands added to Labs 23–25; Lab 25 step 2 hint reflects the mode left by step 1.
- **Verified:** validators, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 22/22 saved to test_sessions/question_answers/topic_performance/guide_progress, Lab 23 checkpoint), IPv6 tool checks in the browser (full → short, NAT64 decode, link-local, double-"::" error), VXLAN diagram screenshot, screenshots at 400px and 1440px (no overflow, no text <12px on phones; desktop lab pages carry the existing small labels), 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features); domain 2.0 not yet in the guide index.

### Phase 174 — Network+ chapter 1.7 (IPv4 Addressing and Subnetting) + 3 story labs — Complete
- **Request:** "continue" — next chapter, same triple-check pipeline.
- **Reading (`ch-1-7.js`):** 12 pages + generated review, ~6.2k words, 100 min. Address anatomy (octets, network/host, mask/prefix, phone analogy mapped with where it breaks); binary (place values, subtraction method, the nine mask octets, powers of two); masks and prefixes (host bits = 32 − prefix, common-prefix table incl. /31 and /32, the AND worked on FrontDesk/ExamRoom/WebHost); network/broadcast/usable (block size with the "why 256 − mask" AND check, 192.168.10.77/27 and 172.16.45.200/20 worked, which mid-block addresses are still usable, /30 vs /31 vs /32, limited broadcast); subnetting (why split, borrowed-bit patterns, "N hosts" and "N subnets" questions); VLSM (largest first on 172.16.40.0/24, boundaries, why largest first done honestly, parking-lot analogy mapped); CIDR (the classful waste, /21 for 2,000 hosts, 10.1.0.0/22 summary, /23 too long, a non-aligned group needing three routes); RFC1918 + documentation + CGNAT ranges with the clinic classified; APIPA (symptom checklist) and loopback vs a router loopback interface; classes A–E from leading bits; four scenarios; quick reference, five-step method, two drills. All 10 official leaf bullets mapped.
- **Practice (`ch-1-7-practice.js`):** pretest 5, checks 23 (every page; incl. an ordering and a matching item), quiz 22 (incl. multi and matching). Every number in the chapter, practice, and labs checked with Python's ipaddress (scratchpad check-subnets.py). Longest-option tells 4/47, all near-ties or numeric.
- **Glossary:** +11 terms (204 total): octet, prefix-length, network-address, broadcast-address, vlsm, cidr, summarization, rfc1918, apipa, loopback, ip-class. **Diagrams:** `binary-octet` (interactive 8-bit toggle), `subnet-calculator` (exported `subnetInfo`; octet-boundary block size and limited broadcast handled).
- **Labs (`network-plus-guide.js`):** Lab 20 What Kind of Address Is That? (6 steps, continues brightwater-1-6-map.pkt: APIPA, loopback test, DHCP pool, address inventory, C/L routes, address plan), Lab 21 Carve the Block (6 steps, new file: VLSM on one 2911, wrong-mask fault with proxy ARP off, room to grow), Lab 22 One Route for Four (6 steps, continues brightwater-1-6-branches.pkt: /22 summary, /23 mistake, classful headings, summary on South) → previews 1.8. Checkpoint answers spread 5/4/5/4, no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: math, keys, glossary, and `subnetInfo` all correct. "Smallest prefix" was ambiguous (now "longest prefix (smallest subnet)" in the chapter and the check); "why largest first" reasoning rewritten (smallest-first still fits, it just scatters the free space); "equal /26s ran out" corrected; nine (not eight) mask values; DHCP relay is chapter 1.4; VLSM quiz stem now says "back to back"; /30 explanation; "billions of times a second" removed; APIPA's practical 169.254.1–254 range noted; calculator shows block size on octet boundaries and labels 255.255.255.255.
  - Beginner: added host bits = 32 − prefix and 2^n before they're used, a powers-of-two row, the AND behind block size, borrowed-bit patterns, a subnet definition, mid-block usable addresses, why /30 is still the default, boundaries, a second (non-aligned) summarization example, the corrected cidr recap (too long misses, too short over-claims), class A's 127 ceiling, the limited broadcast, the /31 table row, and Scenario 2's "some neighbors but not others".
  - Answer keys: 45/45 answered correctly blind; distractors flagged as guessable (unrelated technologies, absolutes, joke options) replaced with on-topic misconceptions and their explanations (ipv4-anatomy 2, cidr 2, private-public 2, apipa-loopback 2, scenarios 2, Q17, Q20, Q22).
  - Packet Tracer: R1 still has Loopback0 10.255.255.1/32 from Lab 13, so Lab 20 now lists and classifies it (and notes its C line has no L line); PT's real "DHCP failed. APIPA is being used." message; 127 wording; Lab 22 step 3 starts with `enable`; Lab 22 step 4 gives the restore commands with their mode.
- **Verified:** validators, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 22/22 saved to test_sessions/question_answers/topic_performance/guide_progress, lab checkpoint), binary toggle + calculator checks (172.16.45.200/20, 192.168.10.77/27, /8, /31, 255.255.255.255, invalid octet), screenshots at 400px and 1440px (no overflow, no text <12px on phones; desktop lab pages carry the existing small labels), 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 173 — Network+ chapter 1.6 (Network Topologies, Architectures, and Types) + 3 story labs — Complete
- **Request:** "Continue" — next chapter, same triple-check pipeline.
- **Reading (`ch-1-6.js`):** 10 pages + generated review, ~5.4k words (expanded from a ~3.8k first draft after the beginner review flagged it as thin), 80 min. LAN vs WAN; physical vs logical topology; single points of failure; CDP/LLDP with a sample neighbor table; star and hub and spoke (hairpinning and why it matters; CompTIA lists them as one item); point to point (leased line, wireless bridge, /30 and /31 with RFC 3021); full mesh (n(n−1)/2 worked for n=4), partial mesh, wireless mesh; hybrid (clinic + retailer examples); three-tier (uplink, aggregation, distribution block, policy, VLAN defined; packet walk with and without a failure; why policy sits at distribution; troubleshooting and exam cues); collapsed core (why one block needs no core; when you outgrow it); spine and leaf (fabric, cost and ECMP, why missing TTL in frames → loops → STP blocking → fabrics route; VXLAN pointer to 1.8; growth limits; cables = leaves × spines); north-south vs east-west (compass naming, boundary note, microsegmentation worked example); decision table, spot-the-error scenarios, look-alikes, two drills. All 11 official leaf bullets mapped.
- **Practice (`ch-1-6-practice.js`):** pretest 5, checks 19 (incl. a three-tier ordering item), quiz 20 (incl. multi and matching); longest-option tells 0/39.
- **Glossary:** +18 terms (193 total); `l3switch` now says "also called a multilayer switch; common at distribution and in collapsed cores". **Diagrams:** `topology-picker`, `architecture-picker` (shared ShapePicker).
- **Labs (`network-plus-guide.js`):** Lab 17 Draw the Map (6 steps, continues the clinic file), Lab 18 Three Clinics (6 steps, new file, BRANCH_TOPOLOGY), Lab 19 Spine and Leaf (6 steps, new file, FABRIC_TOPOLOGY). Checkpoint answers spread 4/5/4/5, no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: "every switch has two uplinks, so no single failure…" contradicted SPOF (access switches still are); LLDP is a separate standard, not a CDP version; CDP lists only devices that run it; three-tier vs spine-leaf row reframed (north-south hierarchy vs east-west fabric); north-south boundary note; star/hub-and-spoke exam note; "why route instead of switching"; /31 RFC 3021; leaf peer links; core "two or more"; segmentation is objective 4.3, zero trust 1.8; "never" → "normally".
  - Beginner: chapter flagged as thin; added LAN/WAN, CDP sample output, second physical/logical example, leased line, hairpinning impact, n=4 walkthrough, wireless-mesh trade-off, retailer hybrid example, the full three-tier vocabulary and failure walk, collapsed-core numbers, the TTL → broadcast storm → STP explanation, cost/ECMP, fabric, sizing example, compass naming, microsegmentation example, spot-the-error, second drill.
  - Answer keys: no wrong keys; absolute-word and joke distractors replaced (Q2, Q6, Q9, Q10, Q15, Q17, traffic-flows 1, topology-why 1, star 1).
  - Packet Tracer + alignment: no blockers; CDP shows the hostname, not the Display Name, and SW1/ClinicFiber/AnnexSW still had hostname "Switch", so Lab 17 now sets them first; Lab 18's static-route failover claim corrected (an interface-down failure does fall back to the default route); IOS-style ping failure output; traceroute last-hop and ECMP hedges; hop-3 asymmetry note; partial-mesh and collapsed-core document prompts; debrief notes on router loopbacks vs 127/8, RFC1918, and documentation ranges.
- **Verified:** validators, lint, `next build`, mock-harness flow (pretest, page checks incl. ordering, explain, report, quiz 20/20 saved, lab checkpoint), picker checks (every mode presses and draws the right number of links: star 6, full mesh 10…), screenshots at 400px and 1440px (no overflow, no text <12px on phones), 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 172 — Network+ chapter 1.5 (Transmission Media and Transceivers) + 3 story labs — Complete
- **Request:** "Continue" — next chapter, same triple-check pipeline.
- **Reading (`ch-1-5.js`):** 12 pages + generated review, ~6.5k words, 75 min. Choosing media (five questions), twisted pair (frequency explained; UTP vs shielded and grounding; Cat 5–8 cable-speed table; exam-vs-field note: Network+ treats Cat 5 as 100 Mbps, while real gigabit downshifts usually mean a bad pair; RJ45 8P8C vs RJ11 6P2C/6P4C), 802.3 naming (BASE, T/S/L/E, lanes) + standards table + 90 m + 10 m budget + autonegotiation and duplex mismatch, coax (RG-6/RG-59, F-type, BNC, DOCSIS), fiber (microns and wavelength explained, SMF vs MMF, modal dispersion with a "where it breaks" analogy, OM1–OM5 / OS1–OS2 and jacket colors, eye safety), SC/LC/ST/MPO + polarity + UPC/APC, SFP/SFP+/SFP28/QSFP+/QSFP28 + Ethernet vs Fibre Channel optics + matching rules (BiDi exception), DAC/twinax/AOC + breakout, plenum/riser/CM + OFNP, 802.11 a/b/g/n/ac/ax/be with bands and channels, cellular (LTE/5G) and GEO vs LEO satellite, decision table + look-alikes. All 21 official leaf bullets mapped.
- **Practice (`ch-1-5-practice.js`):** pretest 5, checks 22, quiz 21 (multi, two matching); longest-option tells 1/45 (one-character difference).
- **Glossary:** +18 terms (175 total). **Diagrams:** `connector-gallery`, `fiber-modes`.
- **Labs (`network-plus-guide.js`, ANNEX_TOPOLOGY / BACKUP_TOPOLOGY):** Lab 14 Across the Parking Lot (6 steps), Lab 15 The Backup Line (5 steps), Lab 16 Reading the Nameplates (5 steps). Checkpoint answers spread 4/4/3/5, no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: 100GBASE-SR4 reach (70/100 m) separated from 40G; "all twisted pair stops at 100 m" (Cat 8 = 30 m); plenum-vs-riser row; RJ11 does fit an RJ45 jack (reaches only the middle pins); GEO latency arithmetic (~480 ms propagation, ~600 ms real); UPC is domed, not flat; shield bonding; lanes = parallel fibers or wavelengths; all fiber light is infrared; OM5 lime; duplex-mismatch condition; all-dielectric fiber; BNC collar and MPO guide pins in the gallery.
  - Beginner: frequency/MHz/GHz, microns, nanometers, lanes, DOCSIS, positions/contacts, FTP (foiled) vs FTP (protocol), baseband vs broadband, polarity named, coded optics, channels and wide channels, SIM, millimeter wave, LEO tracking; long table cells trimmed.
  - Answer keys: no wrong keys; QUIZ 1 changed to an LR-vs-ER question (it duplicated a drill); Cat 5 wording softened; twinax naming (CR) corrected; joke and give-away distractors replaced; drill stem fixed; Lab 14 step 1 checkpoint now states the fiber choice.
  - Packet Tracer + alignment: no blockers; device names (Cable-Modem-PT, Cloud-PT, DSL-Modem-PT); cable-tool click behavior; coax link may already be green; OSI tab shows only L1–L2 at a switch; 2911 speed-line hedge; `enable` added; AP radio standard checked (link runs at the best standard both ends share); new weakest-link checkpoint (annex path capped at 100 Mbps); real-world note that ClinicFiber exists only because PT's 2960 has no SFP slot; debrief now previews all chapter 1.6 bullets (star/hub-and-spoke, point to point, hybrid, mesh, three-tier, collapsed core, spine and leaf, north-south vs east-west).
- **Verified:** validators, lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 21/21 saved, lab checkpoint), screenshots at 400px and 1440px (no overflow, no text <12px on phones), 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 171 — Network+ chapter 1.4 (Ports, Protocols, Services, and Traffic Types) + 3 story labs — Complete
- **Request:** "Continue" — next chapter in the guide, same triple-check pipeline.
- **Reading (`ch-1-4.js`):** 13 pages + generated review, ~8.4k words, 80 min. Ports-map (service vs protocol vs port, IANA ranges, request/reply swap, reading a firewall-log ticket), ip-types (protocol field numbers, which services use UDP and why, ICMP messages), remote access, file transfer, web + email, DNS/DHCP/NTP, SNMP + syslog (with severity table and %FACILITY-SEVERITY-MNEMONIC), directories + SQL Server, SIP/RTP, tunnels (GRE, IKE/AH/ESP, NAT traversal, VPN firewall rules), traffic types, secure pairs (incl. exceptions: SFTP shares 22, SNMPv3 keeps 161/162, SMTP 25 stays between servers), full port table with memory tricks and look-alikes. All 31 official leaf bullets mapped with official wording.
- **Practice (`ch-1-4-practice.js`):** pretest 5, checks 25 (incl. multi, DHCP DORA ordering, port matching), quiz 21 (incl. IP-protocol-number matching); longest-option tells 3/44 (all one-character differences).
- **Glossary:** +24 terms (157 total). **Diagrams:** `port-pair`, `tunnel-packets`, `traffic-types` (interactive).
- **Labs (`network-plus-guide.js`):** Lab 11 Every Door Has a Number (6 steps), Lab 12 Doors Only Where Needed (7 steps), Lab 13 Keeping Watch (6 steps). Checkpoint answers spread 5/4/5/5 across positions with no length giveaways.
- **Reviews (blind, all fixes applied):**
  - SME: the summary wrongly said IKE has no ports; DHCP "only service with two ports" (SNMP also); "secure versions sit higher" now notes the SSH 22 exception; STARTTLS between servers is optional; ICMP port unreachable applies to UDP only; "twenty entries / 23 numbers"; syslog buffer and SNMP default strings qualified; anycast is "closest in routing terms"; LDAP StartTLS note; IPsec glossary definition (AH doesn't encrypt); ESP trailer drawn as encrypted.
  - Beginner: IP:port notation, IANA ranges, key/fingerprint, analogy "where it breaks" for FTP and traffic types, NAT-T tied to PAT, why GRE carries multicast, SRTP, booking-server rules table simplified.
  - Answer keys: VPN rule question now states "no NAT between them"; the "most commonly confused" stem reworded; the QUIC-arguable distractor replaced; lab checkpoint positions (16/19 were index 1) and length giveaways fixed; ambiguous Lab 11 step 1 checkpoint rewritten.
  - Packet Tracer + alignment: no blockers; `enable` added to Lab 13 steps 2–4 (console timeout); `show ntp associations` + expected output; `logging 192.168.10.10` as the main form; Lab 12 step 7 now shows the internet reaching R1's login before access-class; commandsOn and command lists completed; SCP / "secure syslog" (not taught) removed; DHCP added to the service inventory; FTP passive-mode note.
- **Verified:** validator (objectives, glossary refs, diagrams), lab validator (startFrom order, document arrays, checkpoint indexes), lint, `next build`, mock-harness flow (pretest, page check with ordering, explain, report, quiz 21/21 saved to test_sessions/question_answers/topic_performance/guide_progress, lab checkpoint), screenshots at 400px and 1440px (no overflow, no text <12px on phones), 0 page errors.
- **Not done:** labs not run in real Packet Tracer (see Future Features).

### Phase 170 — Network+ chapter 1.3 (Cloud Concepts and Connectivity Options) + 3 story labs — Complete
- **Request:** "continue" — build chapter 1.3 with labs, same triple-check pipeline as 1.1/1.2.
- **Reading (`ch-1-3.js`):** 11 pages + generated review, ~6.7k words, 70 min — cloud-why (shared responsibility), service models (IaaS/PaaS/SaaS + "booking site three ways"), deployment (public/private/hybrid, cloud bursting), NFV, VPC (subnets, route tables, hotel/house mapping table), gateways (internet gateway one-to-one vs NAT gateway many-to-one, NAT worked example), security groups vs security lists (stateful vs stateless rules table, AWS/Azure/Oracle/GCP caveats), connectivity (VPN vs Direct Connect), scalability vs elasticity, multitenancy, compare. Objectives map covers all 17 official N10-009 1.3 leaf bullets with official wording.
- **Practice (`ch-1-3-practice.js`):** pretest 5, checks 21, quiz 21; longest-option tells 4/44.
- **Glossary:** +20 terms (133 total). **Diagram:** `vpc-layout` in GuideDiagram.js.
- **Labs (`network-plus-guide.js`, CLOUD_TOPOLOGY):** Lab 8 A VPC of Our Own (7 steps), Lab 9 The NAT Gateway (6 steps, PAT + stateless-list bonus), Lab 10 A Private Line (7 steps, site-to-site IPsec with plain-English briefing glossary; debrief previews 1.4).
- **Reviews (blind, all fixes applied):** SME facts (Oracle security lists can be stateful → "usually stateless"; IGW/NAT behavior qualified as AWS; Direct Connect bandwidth; NAT gateway is really PAT; subnets vs AZ/region), beginner clarity, answer keys, PT accuracy (`enable` before show/clear, NAT entry timing, digest/verify counters, no ISAKMP events once tunnel is up), lab↔chapter alignment (Lab 8 checkpoint rewritten; heading instructions reworded in labs 5/7/8).
- **Renderer fix (`GuideTerms.js`):** `**bold**` containing a `[[term]]` printed the raw markup (6 spots across 1.1/1.2/1.3). Bold content now renders through `RichText` recursively. Scan of every guide page: 0 raw markup.
- **Sidebar:** the phone overlay only carries `role="dialog"`/`aria-modal`/`aria-label` while open (and is `inert` when closed) so a closed overlay isn't announced as a dialog.
- **Verified:** validator (objectives, glossary refs, diagrams), lint, `next build`, mock-harness flow (pretest, page checks, explain, report, quiz 21/21 saved to test_sessions/question_answers/topic_performance/guide_progress, lab checkpoint), screenshots at 400px and 1440px (no overflow, no text <12px), 0 page errors.
- **Not done:** labs not executed in real Packet Tracer (see Future Features).

### Phase 169 — Study Hub workspace navigation (dashboard picker + contextual sidebar tree) — Complete
- **Request:** organize the sidebar. The dashboard is where you pick Reading/Study, Packet Tracer, Test, or Overview; the sidebar then shows that section's pages. Study → Flashcards + Reading → certs → chapters, clickable. Double-check that it makes sense and looks good on mobile and desktop.
- **`src/lib/studyNav.js` (new):** 4 workspaces (Study purple, Test blue, Labs green, Overview yellow) with path-prefix ownership, plus tree builders:
  - Reading → cert → domain → chapter (✓ when completed; unwritten chapters collapse to one "N more chapters coming soon" row)
  - Flashcards → per-cert decks
  - Labs → Study Guide Labs → chapter → labs (✓ / ●)
  - Practice sets, IOS Commands, Tips
  - Plus `findActive` and default-open logic.
- **`StudyHubSidebar.js` (rewritten):**
  - Layout: Dashboard link, 2×2 switcher, the current workspace's tree, and a footer with owner tools + settings.
  - Behavior: active page highlighted in the workspace color; its ancestors auto-open.
  - Phone: the overlay is now inert when closed and closes on Escape. The top bar shows the workspace name. Owner check uses `isOwner()` instead of a hardcoded address.
- **`StudyHubBottomNav.js`:** Home · Study · Test · Labs · Overview · Menu.
- **Dashboard:** a "Where do you want to start?" row of 4 workspace cards with live hints (continue chapter/page, paused test or last score, next guide lab, overall accuracy).
- **Verified so far:**
  - `next build` OK; ESLint 0 on changed files.
  - Workspace/active mapping checked for chapter, summary, lab, deck, results, cert-guide, and owner paths.
  - Screenshots at 400px and 1440px: no horizontal overflow, no new small text, 0 page errors.
- **Blind design review (applied):**
  - One name for the home page ("Dashboard" in the h1, sidebar, top bar, and tab).
  - Removed the duplicate Continue-reading strip and Jump-back-in card.
  - 40px tree rows on phones, 36–44px chevron targets, chevrons aligned with text.
  - 44px close button clear of the logo.
  - Bottom bar down to 5 tabs (Menu tab dropped); the top-bar title opens the menu.
  - Indent 10px per level with a hanging number column for chapters/labs.
  - Sidebar 272px wide.
  - One cert order (CCNA, Network+, Security+).
  - Overview gets its own teal (`--ws-overview`) instead of the warning yellow.
  - Redundant workspace header removed; shorter hint; "+N chapters coming soon".
  - "Study Guide Labs" links to its set page.
  - Not applied: renaming Overview/Study Mode/Cert Guide. Overview is the user's own word, and the others are names the user already knows.
- **Blind code/a11y review (applied):**
  - MUST: the leave-test dialog was hidden behind the phone menu. Now the overlay closes and the dialog sits at zIndex 400.
  - MUST: the phone menu is now a real modal (role=dialog, focus in/out, background inert).
  - MUST: leave dialogs close on Escape and have role/aria.
  - SHOULD: distinct nav landmark labels (the dashboard picker is now a section); status marks announced via `.sr-only`; one tab stop per link-less branch; stable chevron labels; no opacity on muted text.
  - SHOULD: sidebar ticks refresh via `labprogresschange` / `guideprogresschange` events.
  - SHOULD: the dashboard Labs hint waits for `loaded`.
  - NIT: scoped CSS variables with `color-mix` instead of hardcoded rgba/#0A0A0A; bottom-nav `aria-current` page vs true; focus styles on dashboard cards; `useMemo` for `findActive`.
- **Behavior test (Playwright, phone):**
  - Opening the menu focuses ✕ and makes `main` inert; Escape closes it and restores focus to ☰.
  - A collapsed branch stays collapsed.
  - With a test in progress, tapping a menu link closes the menu and shows the leave dialog on top; Escape closes it and you stay on the page.
  - 0 page errors.
  - Screenshots at 400px and 1440px: no horizontal overflow.

### Phase 168 — Chapter 1.1 labs re-reviewed (Packet Tracer accuracy + chapter alignment) — Complete
- **Request:** the user asked whether the 1.1 labs were tested, then asked for the same review the 1.2 labs got. Honest status: no lab has been run in a real Packet Tracer session (it's a desktop app, not available here). The 1.1 labs had a blind PT accuracy review in Phase 163 but not the learner-alignment review.
- **Blind PT accuracy review (MUST FIX applied):**
  - Lab 3's fixes lived only in `document` prompts, so skipping the write-up saved a broken file for Lab 4. Each fault step now ends with "Fix it before moving on", and Lab 4 step 1 checks the starting state.
  - DNS cache hint: reopen the file instead of closing the browser.
- **Blind PT accuracy review (SHOULD FIX applied):**
  - SW1 shows `Switch>` in Lab 3 because that lab opens the Lab 1 file.
  - `copy running-config startup-config`, plus a "don't click Power Cycle Devices" hint.
  - MAC-table aging note.
  - The CDP checkpoint softened to "if… most likely".
  - "First ICMP row, Last Device FrontDesk / At Device SW1".
  - Ping times vary.
  - The final ACK may ride with the HTTP request in some versions.
  - The step 1 checkpoint was reworded to be unambiguous.
- **Blind learner-alignment review (applied):**
  - Terms now explained in-step: CLI levels (`>` / `#` / `(config)#` / `(config-if)#`), straight-through cables, administratively down, Status = layer 1 and Protocol = layer 2, the DNS server field, Simulation mode + Event List, Last/At Device, CDP, nslookup.
  - **New Lab 2 step 6:** ping 10.5.5.5 to see "frame to the next hop, packet to the final destination" (ARP for the gateway).
  - **New Lab 3 step 5:** a bonus fault with the web service off (layers 4–7).
  - Decapsulation at Records and greyed layers 5/6 explained.
  - SYN seq vs SYN-ACK ack.
  - PDU names in the encapsulation prompt.
  - Collision/broadcast domain count.
  - Divide and conquer.
  - "Other PCs affected?" note.
  - Debriefs now bridge to chapter 1.2 (R1 as the edge device, broadcast domain ends at R1, firewalls in Lab 7, TTL and deeper-reading appliances).
- **Counts:** chapter 1.1 is now 4 labs, 21 steps. The two new steps and the edited Lab 1 step 3 got a third blind PT check (0 must-fix; 4 wording fixes applied). New steps were appended with new ids, so existing progress keeps its step ids.
- **Still untested in real Packet Tracer** (flagged as uncertain by the reviewer, worth confirming on first run):
  - whether CDP makes R1's MAC appear on SW1
  - whether the PC DNS cache survives closing the browser
  - whether the final ACK is a separate event
  - the exact ACL-deny ping message

### Phase 167 — Study Guide: Network+ chapter 1.2 + 3 Brightwater labs — ⚠️ Partial (guide still in progress: 23 chapters left)
- **Request:** write chapter 1.2 to the Phase 164 standard; triple-check the labs too, make sure they match what the chapter taught, and set the learner up for the next chapter.
- **Chapter 1.2 "Networking Appliances, Applications, and Functions"** (`src/data/guides/network-plus/ch-1-2.js`): 13 reading pages + generated review, ~9.9k words, 75 min. Pages:
  - appliances, physical vs virtual (hypervisor, VM, virtual appliance; the AP is the exception)
  - routers and switches as appliances
  - firewalls (rule order, implicit deny, stateless vs stateful, NGFW, WAF, host-based)
  - IDS vs IPS (inline vs SPAN/tap, signature vs anomaly, false positives, fail open/closed)
  - load balancers (VIP, health checks, algorithms, persistence, L4/L7)
  - forward vs reverse proxies (incl. HTTPS visibility)
  - NAS vs SAN (file vs block, SMB/NFS, Fibre Channel/iSCSI, LUN)
  - APs and wireless controllers (bridging, SSID→VLAN, roaming, lightweight vs autonomous)
  - CDN
  - VPN (tunnel as one more layer of encapsulation; private vs public addresses)
  - QoS (latency/jitter/loss; classify, mark (DSCP EF), queue, shape/police)
  - TTL (IP hop limit + traceroute; DNS TTL)
  - choosing between look-alikes
  - Every page ends with a recap; analogies are mapped part by part, with where they break.
- **Practice** (`ch-1-2-practice.js`): pretest 5, page checks 25 (every page), quiz 21 (covers all 13 pages; mc/multi/matching/ordering). Letters balanced; the correct option is the unique longest in only 6 of 45.
- **Diagrams** (`GuideDiagram.js`): `request-path` (one request through every appliance), `ids-ips` (out-of-band vs inline), and `ttl-trace` (interactive traceroute stepper).
- **Glossary:** +36 terms (113 total).
- **Labs** (`network-plus-guide.js`, chapter 1.2: 3 labs, 18 steps; each starts from the previous lab's saved .pkt):
  - **Lab 5 — Going Online.** ISP router (2911) + WebHost; /30 link; default route; ping TTL 128 vs 126; tracert hops; Inbound vs Outbound PDU Details TTL.
  - **Lab 6 — Exam Room Wi-Fi.** AccessPoint-PT with WPA2-PSK/AES; Laptop-PT with WPC300N; SW1's MAC table shows the laptop on the AP's port, proving bridging.
  - **Lab 7 — Draw the Line.** ACLs on R1 as a stateless filter. Covers first match, echo vs echo-reply, deny by default with the implicit deny, the reply-traffic problem, and the broad source-port-80 hole. Optional: tracert's hop 2 goes to `*`.
  - **Debriefs:** each links back to the chapter and previews chapter 1.3: VPC/internet gateway/NAT gateway, NFV, SaaS, security groups (stateful) vs security lists (stateless), hybrid, VPN vs Direct Connect.
  - **Lab page:** debriefs keep their paragraph breaks.
- **Reviews (all blind, all findings applied):**
  - **SME on the pages:** 2 must-fix. (1) Not every appliance is virtual: APs need radios. (2) Wi-Fi clients land on their SSID's VLAN, not automatically the wired one. Plus 7 should-fix: stateful tracks all allowed connections, proxy HTTPS visibility, DNS TTL lowered one old-TTL ahead, FC adapters/transceivers, implicit deny mostly inbound, CDN cache TTL wording, the IPsec rule.
  - **Beginner reader:** about 25 clarity fixes. Unexplained terms: image, NAT, VPN gateway, channel, path, private/public address. Plus a QoS idle-link contradiction, the CDN distance worked example, fail open/closed examples, and analogy breaks.
  - **Practice blind-answer:** 0 wrong keys. 1 ambiguous stem (tap "inline"), 2 HTTPS assumptions, 7 giveaway distractors replaced.
  - **Packet Tracer accuracy:** both ends of a half-shut link stay red; default web pages are identical, so each server now gets its own heading; Inbound/Outbound PDU Details tabs; return to Realtime; MAC aging; ACL match counts; unapplied list 110.
  - **Learner alignment:** explain cross-over cables, /30, L routes, ACL syntax (wildcard, host, eq), and WPA2/PSK/AES in the steps; a PoE note; a practice-network caveat for private addresses; a first-match prompt; a channel prompt; 1.3 previews.
- **Verified:**
  - Validator OK, now also checking every official 1.2 leaf bullet against `objectives.js` (1.1 passes too).
  - Harness learner flow on 1.2: pretest summary, page check, Explain-differently label, report, quiz 21/21 saved (test_sessions, question_answers, topic_performance, guide_progress), lab checkpoint. 0 page errors.
  - `next build` passes. ESLint: 0 new issues; the 2 lab-page findings are pre-existing.

### Phase 166 — Official Network+ N10-009 objectives loaded (document v6.0) — Complete
- **Source:** the user uploaded CompTIA's "Network+ N10-009 Exam Objectives" PDF, version 6.0. CompTIA's site redesign moved the file: old partners.comptia.org PDF links now open a general resources page, and the current file host is blocked for downloads from this session, so the upload was the route.
- **`src/data/guides/network-plus/objectives.js` (new):** all 25 official objectives (1.1–5.5) with the exact statement and the full bullet tree, as `[label, subBullets?]`. `leafBullets()` flattens a tree. Every future chapter's coverage map is checked against this.
- **`src/data/examObjectives.js` (Network+):** the 25 titles now use the official statements with the official sub-items. The old titles had errors: 2.1 listed RIP/VRRP (not on N10-009) and missed AD/prefix length/metric/VIP/subinterfaces; 2.2 listed PoE + MAC/ARP and missed VLAN database/SVI/voice VLAN/speed/duplex; 4.1 listed zero trust + defense in depth (zero trust is 1.8) and missed certificates, geofencing, deception, compliance, segmentation; 3.1 missed life-cycle/change/configuration management. Ids unchanged, so existing templates' `sub_objective` tags stay valid. These titles drive the template generator's targeting and the coverage checklist on the templates page.
- **Chapter 1.1 check:** its coverage map (Layers 1–7) already matched the official 1.1 bullets exactly. The guide's chapter titles 1.2–1.8 match the official numbering.
- **User sign-off:** the user approved chapter 1.1 ("it looks good"), so the next step is chapter 1.2.

### Phase 165 — Labs organized: Study Guide labs separated, ordered, with "Up next" — Complete
- **Request:** organize the labs so it's obvious which are the Study Guide labs and which ones to do first.
- **Labs landing (`/study-hub/labs`):** split into two sections:
  - **📖 Study Guide Labs — Network+:** "read the chapter, then do its labs top to bottom". Grouped by chapter with the chapter title, "n of m labs done", and a "Read the chapter first" link.
  - **🧪 Practice Lab Sets:** the existing cards, grouped by cert (Network+ → CCNA → Security+), "do them in any order once you know the basics".
- **`GuideLabPath` (shared):** numbered "Lab N of M" rows with status pills (✓ Done / In progress · x/y steps / Up next / Not started). "Up next" is the first unfinished lab in path order, highlighted with Start/Continue. Each row says "starts from a blank file" or "starts from your Lab N file" (cross-chapter safe). Used on the labs landing, the Study Guide set page, and the chapter review page (filtered to that chapter).
- **Lab page:** guide labs show "Study Guide · Chapter 1.1 · Lab 2 of 4" above the title, with "Before you start: open the file you saved at the end of Lab 1: … (brightwater-1-1.pkt)".
- **Data:** `guide: true` on the Brightwater set, `startFrom { lab, file }` on Labs 2–4. New `src/lib/useLabProgress.js` (shared lab_progress loader + `labStatus`), now used by the landing page instead of its inline query.
- **Verified:** harness with seeded progress (Lab 1 done, Lab 2 at 2/5) shows Done / Up next · 2/5 / Not started correctly on all 4 views at 400px and 1440px. No overflow, 0 small text on phones, no errors. `next build` passes; ESLint 0 on new and changed files (2 older findings in the lab page untouched).

### Phase 164 — Study Guide 1.1 deepened: "keep the reader in the loop" — ⚠️ Partial (guide still pilot)
- **User feedback:** the content feels useful, not filler, but it should explain more between new bits of information. Carry analogies further (the shipping example), add more analogies and examples for other ideas, and give MAC addresses real depth, not just a tap-to-define card. Readers can't see what's coming, so they shouldn't be left not knowing what something means. More reading time is fine.
- **Writing standard adopted (now in CLAUDE.md):** never rely on a term before explaining it in the text (cards are only for side details); what it is → how it works → why it matters; analogies mapped part by part, with "where the analogy breaks"; a second example for key ideas; a 🧠 recap ending every page; useful depth, no filler; a blind "complete beginner" reader review on every chapter in addition to the SME review.
- **Chapter 1.1 changes (~5k → ~9.4k words, 70 min, 16 reading pages):**
  - **Page 1:** a plain-English preview of every term the opening uses; the shipping analogy as a 7-row layer-by-layer table plus "where the analogy stops working".
  - **Page 2:** why data gets a different name per layer.
  - **Layer 1:** how bits become signals, bits per second vs. bytes, attenuation and distance limits, the hub "repeater person", and what a link light is.
  - **Layer 2:** a framing analogy.
  - **New page "MAC addresses up close":** burned-in and per-interface addresses, how NICs filter frames, a hex primer, an OUI breakdown table, a unicast/broadcast/multicast table, why FF…FF means everyone, a MAC vs. IP analogy and comparison table, flat vs. hierarchical, randomization and spoofing, and finding your own MAC.
  - **Layer 2 (continued):** analogies for the FCS tally, walkie-talkie vs. phone (duplex), dinner conversation (CSMA/CD), walkie-talkie group (CSMA/CA), and front desk vs. crews (sublayers).
  - **Switch:** receptionist learning desks; conference-call line vs. building PA (domains).
  - **ARP:** "who's at desk 20?" and the mailroom; a worked local vs. remote example with a /24 mask.
  - **Layer 3:** postal sorting centers, a sample routing table (connected / next hop / default route) with /24 explained, and TTL as "return after N stops".
  - **Other pages:** ports as apartment numbers; a phone call for the handshake; numbered manuscript pages for sequencing; a conveyor belt for windowing; meeting host / translator-packer / restaurant counter for layers 5–7; nested packaging with depot stickers for encapsulation; car won't start for troubleshooting.
  - **Recap blocks:** added on all 16 pages.
- **Practice:** a new EtherType check (l2), the OUI check moved to the MAC page plus a "which address changes when you move networks" check, and a multicast-recognition quiz item (quiz now 21, checks 23). Glossary +4 (hex, attenuation, unicast, multicast) → 77.
- **UI:** `recap` block type; tables with 3 wordy columns (any cell over 45 chars) also become labelled cards on phones.
- **Blind SME review of the new material:** numbers confirmed (1 Gbps ≈ 125 MB/s, hex/OUI, 01-00-5E, frame field order, /24 longest match). Fixed 3 must-fixes I introduced: MAC addresses are used on every hop, not "the last hop" (MAC page recap and analogy, now with a "where the analogy stops" note); gigabit full duplex doesn't use separate pairs per direction. Also fixed 17 absolute/unclear statements: the multicast odd-first-byte rule spelled out by second hex digit with the all-Fs exception; NIC filtering includes joined multicast groups and switches; burned-in vs. randomized MAC in the comparison table and the lookup tip; a frame crosses one local network (possibly several switches), not "one link"; transport confirmation is TCP-only; IP "normally" unchanged; CRC detects but doesn't prove; Ethernet doesn't resend FCS failures; CSMA/CA random backoff; flooding = copies on every desk; TTL = "destroy after N stops" plus an ICMP note; NAT applies to IPv4; 443 is the normal port; routers do read the IP label; "in the standard model" for trailers; ARP example names the server.
- **Blind "complete beginner" reader review:** it flagged 4 blockers, all fixed. "Protocol" was never defined (it's now first in the page 1 preview, along with frame and packet). Hop vs. link contradicted itself (hop is now defined: switches pass frames unchanged, only routers rebuild them, and the l3 example notes this). The collision-domain rule implied counting ports (14) while the answer was 13 (the rule is now "count cables, not ports", with a cable-count table and a definite answer: 13 collision domains, 1 broadcast domain on the office side). The MAC "last hop" error was also fixed by the SME review. Nice-to-haves applied:
  - **Definitions added:** "host" defined; ARP's remote case is now a step-by-step example with "default gateway = your router, the door out"; ARP's layer debate moved after the explanation; "try it: arp -a"; IPv6 glossed.
  - **Ordering fixed:** TCP/HTTPS glossed before the two-tabs example; zone transfers cut; a "next page explains" note.
  - **TCP clarified:** ack = x+1 explained; byte vs. segment numbering note; why fast retransmit didn't fire.
  - **One exam answer for TLS** (layer 6), plus glosses for NetBIOS, FTP, SNMP, and WPA2/3.
  - **Routing table explained:** G0/0, the .0 network, most-specific match, default route; NAT note moved to the end of the example; why packets loop; VPN glossed; a home-router sidebar (router + switch + AP + modem in one box).
  - **Smaller clarifications:**
    - Examples column dropped from the glance table (no more duplication with the diagram); Session job example added.
    - Hub described physically; tap → eavesdrop; pinouts, terminate, known-good cable explained.
    - 0x meaning; FCS and media access forward pointers; VLAN gloss.
    - The MAC sublayer shares its name with the address; NIC spelled out; why collisions happen despite listening; Wi-Fi is half duplex.
    - Why a hex digit is 4 bits; "odd number" wording; DHCP linked.
    - The DHCP-under-layer-2 explanation on troubleshooting; CRC counter and Test-NetConnection glosses; the duplicate trailer line removed (now in the recap).
  - **Kept** as the reviewer praised them: meetmeatnoon, receptionist, desk 20, sorting center, two tabs, the UDP voice call, find-your-MAC, and the "you don't need this yet" notes.
- **Verified:** content checker OK (16 pages, ~10.5k words, 23 checks, 21-question quiz, 77 glossary terms all used); harness scripted learner flow passes (quiz 21/21 saved everywhere, 0 page errors); changed pages at 400px have 0 squeezed text (two-column tables only get a 40% first column when the second column is wordy, and short first-column labels don't wrap); `next build` passes; ESLint 0 on guide files.

### Phase 163 — Study Guide: full learning loop for chapter 1.1 + story-driven Packet Tracer labs — ⚠️ Partial (template awaiting user sign-off)
- **Request:** build every recommended upgrade (practice in the chapter, objective coverage, earned completion, resume, drills, Packet Tracer per chapter, flashcards, explain-differently, report a problem, pre-test, printable summary, split dense page) plus story-driven labs that feel like a real job, with documentation like the existing labs and "you should see this" verification. The pre-test must say clearly that not knowing the answers yet is expected.
- **Data reorganized:** `src/data/guides/network-plus/` (index.js builds the guide and merges practice, glossary.js, ch-1-1.js, ch-1-1-practice.js). Sections have stable ids that questions point to, so "Review: page N" links survive reordering. The dense Layer 2 page is split into "frames and MAC addresses" + "error detection, media access, sublayers" (15 reading pages + a review page).
- **Practice (41 MC + 5 matching/ordering/multi):** 5-question pre-test, 21 page checks (1–2 on every page), 20-question chapter quiz covering 11 pages, 2 drills. Triple-checked: validator (A–D explanations, "Correct." only on the key, page ids, matching/ordering shape), answer-letter balance (A10/B13/C9/D9), and a length-tell scan (correct option uniquely longest in 4/41). Blind SME review fixed 2 ambiguous keys (direction-less MAC capture; NAT making the TCP header co-correct), giveaway stems, filler distractors, and the wrong page pointer. It also added items for broadcast domains, layer-6 encryption, failed-ping reasoning, local vs. remote, and the layer-2 trailer.
- **Reader UI:** PreTest (framing: "Don't worry if you don't know these yet. That's exactly what this chapter will teach you."; results link each item to "you'll learn this on page N" / "you can skim page N"), PageCheck on every page, ChapterQuiz (shuffled; results recorded as `test_sessions` mode `guide` + `question_answers` + `upsert_topic_performance`, so misses feed Wrong Answer Review and weak-domain features; `guide_progress.best_score`, with `completed_at` set at ≥80% — the manual Mark complete button is gone), CoverageMap (page 1 collapsible + review page), ChapterFlashcards, PageActions (🤔 Explain this differently sends the page text to the floating tutor via an `ask-tutor` event; ⚑ Report a problem → `guide_feedback`), interactive `encap-stepper` diagram, drill blocks, resume (last_page saved on page flips → page-1 banner, landing "Continue reading", dashboard link), printable summary page (`/summary`, print CSS hides chrome). Results page shows "Guide Quiz".
- **Labs (`src/data/labs/network-plus-guide.js`, new set "Network+ Guide Labs — Brightwater Vet Clinic"):** 4 labs / 19 steps for 1.1: Day One build + layer-by-layer documentation; Watch the Conversation (ARP/ICMP in Simulation, OSI Model tab, MAC table); Ticket #1042 (layer 1 shutdown, layer 3 IP typo, layer 7 DNS off, worked bottom-up with ticket notes); Under the Hood (DNS over UDP 53 → TCP handshake to 80 → HTTP). Each lab has a story briefing + wrap-up; each step has a story line, "type on" label, you-should-see text, expected output, a checkpoint with a learner-independent answer, and document prompts. The lab page renders the new fields; old labs are unaffected. A blind Packet Tracer 8.x review fixed: Display Name vs `hostname`, the Bluetooth Physical Address in `ipconfig /all`, the ICMP-buffered-before-ARP event order, greyed-out OSI layers, the buffered PDU without a MAC, a missing `configure terminal`, link-light timing (switch end amber about 30 s), full `show ip interface brief` output, filters, nslookup timeout, PT client ports from about 1025, and TCP flag notation.
- **DB:** `guide_progress` += best_score, last_page, updated_at; completed_at nullable. New `guide_feedback` (RLS + aal2), owner route `/api/owner/guide-feedback` + `src/lib/owner.js`, reports on the Flagged page for the owner. Resets and account delete cover guide_feedback.
- **Bug fixed:** `test_sessions_cert_check` didn't allow 'mixed', so every Mixed-mode test failed to save (0 mixed rows in the DB). The constraint now allows it.
- **Verified:** content validator OK; scripted learner flow on the harness (pre-test → summary links; page check; Explain differently opens chat with a short label; report saves; chapter quiz answered 20/20 → "Passed" with test_sessions/question_answers/topic RPC/guide_progress all written; lab checkpoint) with 0 page errors. It caught and fixed a real crash (guide options passed as an object instead of the A–D array AnswerArea needs) and a hydration mismatch (drills now load AnswerArea client-only). Screenshots of 13 states at 400px and 1440px: no overflow, 0 text under 12px on phones, 0 console errors; `next build` passes; ESLint clean on new files (remaining findings in the lab, results, and flagged pages are pre-existing).

### Phase 162 — Study Guide: paged chapters, tap-to-define terms, chapter 1.1 expanded — ⚠️ Partial (format awaiting user sign-off)
- **User feedback on Phase 161:** liked the guide but wanted more explanation per chapter: worked examples of how things actually work (cables and why you'd pick one, what happens during encapsulation and decapsulation), split into pages you tap through if needed. Also: key terms should be highlighted, and tapping one should show a card explaining what it is, what it does, and what it means.
- **Reader:** each `section` is now one page. The chapter route reads `?p=N` (wrapped in `<Suspense>` for `useSearchParams`), with a segmented progress bar (each segment jumps to its page), a ☰ Contents list, large Previous/Next buttons titled with the neighbouring page, and ←/→ arrow keys on desktop (ignored while a term card is open or focus is in a field). The final page is generated: tips, traps, key terms, the quiz, practice links, and Mark complete, then Next chapter. Page 1 shows the objective, the page count and time, and a hint about highlighted terms. Landing rows show "N pages · M min".
- **Terms:** `src/data/guides/network-plus-glossary.js` (73 entries: term / def / does / example). Chapter text links terms with `[[id]]` or `[[id|shown text]]`, and also supports `**bold**` and `` `code` ``. `GuideTerms.js`: `TermProvider` + `RichText`. Terms render purple with a dotted underline as `role="button"` spans (keyboard Enter/Space) so they wrap naturally. The card is `role="dialog"` and `aria-modal`, closes on Escape, backdrop, or ×, focuses the close button, and returns focus to the term. Review-page key terms are glossary ids.
- **Blocks** (`GuideBlocks.js`): new `example` (🔎, nests any blocks), `analogy` (💭), and `note` (📌 key point) callouts; table `title`. Tables with 4 or more columns become one labelled card per row on phones (`m-only`), and the desktop table is `m-hide`. New diagrams: `tcp-handshake` and `demux` (EtherType → protocol → port).
- **Chapter 1.1** rewritten: about 1,300 → about 5,000 words over 14 pages plus a review page. Worked examples include: a layer 1 fault, a copper/fiber/wireless comparison with why you'd pick each, a switch learning its MAC table, a collision/broadcast domain count, ARP locally and to the gateway, same IP but new MAC at each hop, port numbers with two browser tabs, TCP loss recovery, an HTTPS request encapsulated with real header values, a hop-by-hop decapsulation, a symptom → layer table, and a bottom-up troubleshooting case.
- **Blind SME review:** no copying found; numbers checked. Must-fixes applied: the hop table used a private source IP crossing the internet (now an internal 172.16.5.50 server with no NAT); the collision-domain example now counts links (13); "encryption = layer 6" is softened with the IPsec (L3) and WPA2/3 (L2) exceptions. The missing-diagram finding was a timing artifact (the diagrams were added during the review). Should-fixes applied: fast retransmit needs 3 duplicate ACKs, ARP cache times vary, unicast-only 802.11 ACKs, `ip neigh`, ARP's layer, subnet-mask local/remote decision, modems at L1, RTS/CTS, ARP for the next hop, MAC randomization, native VLAN untagged, failed ping ≠ broken L3, HTTP/3 on UDP 443, DHCP relay, TLS isn't L4, a symptom row reworded, and new glossary entries (subnet mask, PoE, bridge, trunk, Neighbor Discovery).
- **Verified:** content checker (every `[[id]]` resolves, every glossary entry used, block types and diagrams valid, tables rectangular); harness at 400px and 1440px across 13 guide states — no overflow, 0 text under 12px, 0 squeezed text after the table-card change, no console errors; arrow key moves p=9 → p=10; `next build` passes; ESLint 0 findings on guide files.

### Phase 161 — Study Guide pilot: reader, progress, and Network+ chapter 1.1 — ⚠️ Partial (format awaiting user sign-off)
- **Request:** a book-replacement study guide per cert, with tests and Packet Tracer labs tied to chapters. Pilot = Network+ N10-009 (user choice). Content is original and follows the public exam objectives — one chapter per sub-objective.
- **Data:** `src/data/guides/network-plus.js` holds chapters as plain data (sections of `p` / `list` / `steps` / `table` / `diagram` blocks, plus `tips`, `traps`, `keyTerms`, `labs`); chapters not yet written carry `ready: false`. `src/data/guides/index.js` exports `GUIDES`, `GUIDE_CERTS`, `getGuide`, `chapterList`, `getChapter`, `chapterSlug` / `chapterFromSlug` (URLs use `1-1`, data uses `1.1`).
- **UI:** `/study-hub/guide` (cert tabs, domain → chapter list with ✓ from `guide_progress`, "Coming soon" rows) and `/study-hub/guide/[cert]/[chapter]` (objective header, section cards, 💡 tips, ⚠️ traps, key terms, "Check yourself" quiz, lab + flashcard links, Mark complete toggle, prev/next). `GuideQuiz` serves up to 5 `question_templates` with `sub_objective` = chapter id through `AnswerArea` + `scoreAnswer`; nothing is recorded. `GuideDiagram` draws `osi-stack` and `encapsulation` with divs and CSS vars. Sidebar: "Study Guide" under Study; active-link matching now uses the longest matching prefix so sub-pages (chapters, lab sets) highlight their parent link.
- **DB:** `guide_progress` (RLS own rows + `require_aal2_if_enrolled`), verified via SQL. Added to Settings per-cert and all-study resets (`/api/reset`) and the account-delete cascade; Settings reset descriptions mention study guide progress.
- **Chapter 1.1 (OSI model):** blind SME review — no exam-costing errors; applied all 19 fixes: Ethernet-vs-Wi-Fi retransmission, 802.2/802.3 sublayer wording, encryption "traditionally" at layer 6 (TLS doesn't map cleanly), receiver-side header reading, hub repeats out every port except the ingress, UDP use cases + TCP 53, OUI/broadcast MAC/notations, CSMA/CD vs CSMA/CA, ARP, IPsec/TTL/fragmentation/ICMP no ports, collision vs broadcast domains, TCP teardown + header sizes, and beginner definitions (CRC, hex, VLAN, windowing, NGFW, default gateway). Originality: nothing tracks a published book.
- **Verified:** harness at 400px and 1440px (landing, chapter, quiz, coming-soon chapter) — no horizontal overflow, 0 text under 12px, no console errors; `next build` passes; ESLint clean on the new files.
- **Known gap:** chapter 1.1's quiz has only 2 tagged questions (see Future Features).

### Phase 160 — Study Hub UI cleanup: mobile menu, visible Pause, uncovered Submit, calmer desktop — Complete
- **User report:** desktop "extremely crowded"; on phones the main menu was hard to find and the Pause button couldn't be found during a test. Confirmed with the screenshot harness: mobile Pause was an unlabeled 12px "⏸" beside the chat icon; the chat bubble + 📋 reference button floated over "Submit Answer"; the full page list was only behind a small top-left ☰; desktop sidebar had 6 groups / 20+ links plus a "← Home" that just redirected back to the hub; dashboard had 37 text elements under 12px.
- **Mobile:** bottom nav gains a ☰ **Menu** tab that opens the full sidebar menu (`open-study-menu` event); practice tests get a labeled **⏸ Pause** button (warning-colored, 38px tall) plus a toolbar row with **💬 Tutor** and **📋 Reference** (reference no longer floats on phones; hidden for Mixed, which has no sheet); Pause is the same labeled style in simulation and real exam; the global chat bubble no longer renders on `/study-hub/test` (practice has its own Tutor Chat; simulation/real exam should be aid-free), so nothing covers Submit.
- **Desktop:** sidebar regrouped to 🏠 Dashboard + Certs / Study / Test / Labs (+ owner-only Owner Tools for template generation/library), 14px items with 9px padding, sticky full-height; "← Home" only shown when Life Hub is enabled. Study Hub layout caps content at 1180px with 32/40px padding. Dashboard: the two banners sit side by side, the 4-card stats row is folded into the subtitle (weak counts already on cert cards, streak in Daily Goal), labels raised from 11px to 12–13px, dead streak/weak-topic code removed.
- **Verified:** harness screenshots at 400px and 1440px for hub, menu, test setup, practice/simulation/real exam, reference panel, cert page, progress — no horizontal overflow, no console errors; mobile pages have 0 text under 12px. ESLint on the 7 touched files shows the same 7 pre-existing findings as before (no new ones).
- **Behavior change to note:** non-owner users no longer see Generate Templates / Template Library in the sidebar (the pages still exist and stay browsable by URL).

### Phase 159 — Question bank: Network+ domain 5.0 Network Troubleshooting batch (23 templates) — Complete; all three certs done
- **Inserted live** into `question_templates` for `5.0 Network Troubleshooting` (the existing pool was 10 hard + 1 medium methodology-ordering item, so this batch tests methodology with scenarios instead of a second ordering item). 13 easy + 10 medium. 21 MC (3 exhibits: `show interfaces` with half duplex and late collisions → duplex mismatch; `ipconfig` with an off-subnet gateway; `tracert` with replies stopping after a public hop), 2 matching (hardware tools incl. TDR/OTDR/visual fault locator; CLI tools). Covers 5.1–5.5: methodology steps, attenuation, PoE budget, SR/LR transceiver mismatch, EMI, wrong VLAN, DNS vs gateway, jitter, AP overload, QoS, switching loop, duplicate IP, scope exhaustion, missing route, protocol analyzer.
- **Triple check:** validator over 23 variations; option-length tell scan (4 rebalanced: protocol analyzer, switching loop, gateway, missing route); SQL overlap vs live Network+ pool max Jaccard 0.33; blind reviewer matched every key — factual fixes: `ip addr` → `ifconfig` (ip addr shows no gateway), "under 50 meters" distractor → 100 m with the stem stating the run length did not change, tracert exhibit rebuilt so the last replying hop is a public router; also loopback plug → visual fault locator (N10-009 5.5 tool), "final step" item swapped for "step after the theory" (methodology was over-tested), PoE stem no longer states the answer, weak distractors replaced (TX/RX reversed, dirty connector, missing default route, MTU, port security, verify/preventive steps), wrong-VLAN item relabelled medium. Post-insert per-row md5 matched source 23/23.
- **Session totals (Phases 144–159):** 328 new easy/medium templates, all inserted live after the same pipeline (validator → length-tell scan → SQL Jaccard dedupe → blind SME reviewer → fixes → md5 verify). CCNA 99 (57 easy / 42 medium), Security+ 115 (76 / 39), Network+ 114 (80 / 34). Live CLI templates: 17 new + 1 older = **18** (earlier Phase 148/149 notes said 11 and 13; those counts were wrong — the DB shows 2/4/5/4/2 by domain). Active pool is now 494: CCNA 164, Network+ 164, Security+ 166.

### Phase 158 — Question bank: Network+ domain 4.0 Network Security batch (21 templates) — Complete
- **Inserted live** into `question_templates` for `4.0 Network Security` (the existing pool was 10 hard). 16 easy + 5 medium. 18 MC (1 exhibit: extended ACL where the implicit deny blocks ICMP/DNS), 1 choose-two (switch hardening), 2 matching (RADIUS/TACACS+/LDAP/SAML; VLAN hopping/MAC flooding/ARP poisoning/DNS poisoning/evil twin). Covers 4.1–4.3: least privilege, defense in depth, availability, honeypot, TACACS+ command authorization, DDoS vs DoS, tailgating, on-path, rogue DHCP, rogue AP vs evil twin, native-VLAN fix for double tagging, port security, DAI, BPDU guard, NAC quarantine, screened subnet, content filtering.
- **Triple check:** validator over 21 variations; option-length tell scan (DAI and content-filter options rebalanced, IP source guard / uRPF used as realistic DAI distractors); SQL overlap vs live Network+ pool — the attack matching stem hit 0.70 against the connector matching stem and was reworded (now 0.28); blind reviewer matched every key with no factual errors — fixes applied: DAI and BPDU-guard stems no longer echo the answer, weak distractors replaced (zero trust, segmentation, DoS, DHCP snooping, APIPA, BPDU guard / port security / DHCP snooping for VLAN hopping, bottom-up ACL myth, IDS / stateful ACL for content filtering), hardening multi now has subtle wrong steps (VLAN 1 parking, DTP dynamic desirable, "private" community), CIA stem says "security goal" so non-repudiation is in-set, TACACS+ recall item relabelled easy. Reviewer noted DAI/BPDU guard/DHCP snooping are not named in N10-009 4.3; kept as core switch-security knowledge that also supports CCNA. Post-insert per-row md5 matched source 21/21; multi key stored as [A, C].

### Phase 157 — Question bank: Network+ domain 3.0 Network Operations batch (22 templates) — Complete
- **Inserted live** into `question_templates` for `3.0 Network Operations` (the existing pool was 10 hard). 17 easy + 5 medium. 19 MC, 1 ordering (DHCP DORA), 2 matching (documentation: physical/logical/rack diagrams, cable map, IPAM; DNS records A/AAAA/CNAME/MX/PTR/TXT/NS). Covers 3.1–3.5: baselines, end of support, SNMP MIB/OID/v3, NetFlow, syslog levels, port mirroring, active-active, MTTR vs MTBF, RPO from the backup interval, tabletop exercises, DHCP reservation/relay, NTP, SLAAC, DNSSEC vs DoH/DoT, out-of-band management, clientless and split-tunnel VPNs.
- **Triple check:** validator over 22 variations; option-length tell scan (NetFlow option shortened); SQL overlap vs live Network+ pool — the DNS matching stem hit exactly 0.55 and was reworded (now ≤0.17); blind reviewer matched every key with no factual errors (its run was interrupted by a container restart and resumed) — fixes applied: syslog item now tests keyword-to-level recall (Emergency/Alert/Critical/Debugging) instead of giving "Emergency" away, physical-diagram definition no longer overlaps the cable map, NS record added as a decoy, RPO item distractors mix right-metric/wrong-amount and right-amount/wrong-metric, weak distractors replaced (SNMPv2c read-only community, hot standby, DHCP/SNMP side effects of NTP, split-tunnel VPN, DHCP snooping), MTTR item relabelled easy. Post-insert per-row md5 matched source 22/22.

### Phase 156 — Question bank: Network+ domain 2.0 Network Implementation batch (24 templates) — Complete
- **Inserted live** into `question_templates` for `2.0 Network Implementation` (the existing pool was 9 hard). 17 easy + 7 medium. 22 MC (2 with exhibits: a routing table where the longest prefix wins, with 3 destination sets each checked in code with `ipaddress`; `show interfaces trunk` with VLAN 20 missing from the allowed list), 2 matching (routing methods static/OSPF/EIGRP/BGP; switch features). Covers 2.1–2.4: VRRP vs HSRP, PAT/static NAT, subinterfaces, administrative distance, native VLAN, STP, LACP, PoE wattages, jumbo frames, 2.4 GHz channels 1/6/11, Yagi, WPA3-Enterprise, captive portal, MDF, humidity/ESD, hot/cold aisles, dual-PSU/dual-circuit power.
- **Triple check:** validator over 26 filled variations; option-length tell scan ("Fragments" distractor lengthened); SQL overlap vs live Network+ pool max Jaccard 0.45 (generic matching stems); blind reviewer matched every key — fixes applied: RIP dropped from the routing matching because N10-009 lists only OSPF/EIGRP/BGP (replaced with static route) and EIGRP labelled "hybrid", PDU/circuit options rebuilt in parallel form (giveaway removed), administrative-distance stem says default AD (a floating static would lose), weak distractors replaced (LLDP/VRRP for link aggregation, NOC for the MDF, 2.4 GHz channel count for range), CompTIA term "WPA2-Personal", PoE stem says the 30 W maximum is measured at the switch. A reviewer note that matching definitions looked unshuffled is a quirk of the review packet; `AnswerArea.js` shuffles the definitions at render time. Post-insert per-row md5 matched source 24/24.

### Phase 155 — Question bank: Network+ N10-009 domain 1.0 Networking Concepts batch (24 templates) — Complete
- **Inserted live** into `question_templates` for `1.0 Networking Concepts` (the existing pool was 10 hard). 17 easy + 7 medium. 19 MC, 1 ordering (OSI layers), 4 matching (OSI layer examples, default ports, connectors RJ45/LC/SC/F-type/MPO, IPv6 address types). Three calculated items use variable sets generated with Python `ipaddress`, each asserted in code: broadcast address (4 sets; distractors are the network address, last usable host and next subnet), VLSM prefix choice (4 sets; the correct prefix is always option B and the distractors are one larger or two smaller), and two /26 hosts in different subnets (3 sets). Covers 1.1–1.8 incl. RFC 1918/APIPA, spine-leaf, SD-WAN, VXLAN, SASE, SAN, anycast, Wi-Fi 6, security groups, SFTP port, SPAN/IDS, fiber distance.
- **Triple check:** validator over 32 filled variations; option-length tell scan clean; SQL overlap vs live Network+ pool max Jaccard 0.20; blind reviewer independently recomputed the subnetting and matched every key — fixes applied: SFTP and SPAN-port options rebuilt in parallel form (removed giveaways), fiber item's RG-6 distractor → OM3 multimode (10GBASE-SR reaches ~300 m; OM4 avoided because it reaches ~400 m), SASE stem now includes SD-WAN (SWG+CASB+ZTNA+FWaaS alone is SSE), MPO fiber count corrected, weak distractors replaced (rogue DHCP / unreachable gateway, object storage, SVI). Post-insert per-row md5 matched source 24/24.

### Phase 154 — Question bank: Security+ SY0-801 domain 5.0 Security Program Management and Oversight batch (22 templates) — Complete; Security+ batches done
- **Inserted live** under the V8 key `5.0 Security Program Management and Oversight`, the first templates stored under it. V7 users get them through the `legacy` mapping to `5.0 Security Program Management & Oversight`, where the only existing pool was 10 hard. 15 easy + 7 medium. 17 MC, 1 ordering (risk management process), 4 matching (policy/standard/procedure/guideline; transfer/accept/avoid/mitigate; SLA/MOU/MSA/NDA/SOW; known/partially known/unknown environments + passive/active recon). The ALE item has 3 variable sets whose SLE/ARO/ALE values and distractors (SLE, AV × ARO, SLE × years) are computed in code and asserted distinct. Covers 5.1–5.6: data owner vs controller/processor, risk register, RPO vs RTO, expansionary appetite, qualitative analysis, right to be forgotten, due diligence, PCI DSS, rules of engagement, right-to-audit, SOC 2 Type II vs Type I, external audit, out-of-scope findings, phishing reporting, awareness metrics.
- **Triple check:** validator over 24 filled variations; option-length tell scan (the only flag is "PCI DSS" at 7 chars vs 5, a false positive); SQL overlap vs live Security+ pool — the ordering stem (0.67 vs change management) and contracts matching stem (0.58) were reworded to ≤0.17; blind reviewer matched every key with no factual errors — fixes applied: SOC 2 options rebuilt around the Type I trap (no more absolutes giving the answer away), external-audit item no longer echoes "independent third-party" and gets realistic distractors (audit committee, CISO self-assessment, internal red team), risk-process ordering no longer has an ambiguous "record in the register" step, weak distractors replaced (risk tolerance, ad hoc/continuous, data retention, risk acceptance, clicking the link, SLA, note-for-report-only, quiz score), right-to-audit stem says "periodically". Post-insert per-row md5 matched source 22/22.
- **Security+ total this session:** 115 new templates (domains 1–5: 20/24/23/26/22), 76 easy + 39 medium, every V8 sub-objective covered including 2.AI.

### Phase 153 — Question bank: Security+ domain 4.0 Security Operations batch (26 templates) — Complete
- **Inserted live** into `question_templates` for `4.0 Security Operations` (the same key on SY0-701 and SY0-801; this is the heaviest domain at 28%, and the existing pool was 10 hard). 17 easy + 9 medium. 20 MC (4 with exhibits: vulnerability scan findings prioritized by exposure, `dig` output showing DMARC `p=none`, NetFlow showing ~18 GB of overnight exfiltration, plus a Telnet/packet-capture data-source scenario), 1 choose-two (termination deprovisioning), 2 ordering (vulnerability management lifecycle; 7-phase incident response), 3 matching (BYOD/COPE/CYOD/containerization/geofencing/remote wipe; SPF/DKIM/DMARC/S/MIME/SEG; MAC/DAC/RBAC/ABAC). Covers every sub-objective 4.1–4.9.
- **Triple check:** validator over 28 filled variations; option-length tell scan (EDR item switched to acronym options); SQL overlap vs live Security+ pool — the generic email "Match them" stem hit 0.54 and was reworded, rest ≤0.50; blind reviewer matched every key with no factual errors — fixes applied: WPA3 stem says SAE replaces PSK *authentication*, Telnet item states a packet capture was being recorded, weak distractors replaced (NetFlow: Windows Security logs; DMARC: missing ip4:/ruf= tag; termination: wipe laptop/wait for HR; order of volatility: page file/temp files — routing/ARP tables avoided since RFC 3227 ranks them above RAM; Telnet: router syslog). Post-insert per-row md5 matched source 26/26.

### Phase 152 — Question bank: Security+ domain 3.0 Security Architecture batch (23 templates) — Complete
- **Inserted live** into `question_templates` for `3.0 Security Architecture` (the same key on SY0-701 and SY0-801; the existing pool was 11 hard). 16 easy + 7 medium. 20 MC (1 with exhibit: first-match firewall rule set where a broad DENY shadows the HTTPS ALLOW), 1 choose-two (FDE + always-on VPN for laptops on hotel Wi-Fi), 2 matching (architecture models: IaC/serverless/microservices/ICS/embedded/air gap; network devices: WAF/L4/NGFW/forward proxy/load balancer/IPS). Covers 3.1–3.4: shared responsibility (IaaS, SaaS), SDN, fail-open, jump server, IPsec ESP, 802.1X, data in use, data sovereignty, masking, hot/warm/cold sites, replication, UPS, platform diversity, screened subnet, IaC scanning, ICS segmentation, full + differential restore, parallel processing.
- **Triple check:** validator over 23 filled variations; option-length tell scan clean; SQL overlap vs live Security+ pool max Jaccard 0.43 (generic "Match them" stems); blind reviewer matched every key — fixes applied: "every other night" backup ambiguity removed, screened-subnet options rewritten to say where the database lives (and length-balanced), weak distractors replaced (SDN: VLAN segmentation; replication: hourly incremental/differential; UPS: redundant ISP links; IaC: versioning/default encryption; ICS: Modbus IDS/workstation MFA; laptops: privacy filters), data-sovereignty stem now uses CompTIA's "subject to the laws of the country" definition, IPS definition made distinct from NGFW, parallel-processing explanation says users never leave production, SaaS item relabelled easy. Reviewer suggestions not taken: "ZTNA" as an SDN distractor (CompTIA's zero trust also uses control/data plane terms), "fail-safe" (arguably a fail-open synonym), "remote wipe" (arguably a defensible stolen-laptop control). Post-insert per-row md5 matched source 23/23.

### Phase 151 — Question bank: Security+ SY0-801 domain 2.0 Threats, Vulnerabilities, and Attacks batch (24 templates) — Complete
- **Inserted live** into `question_templates` under the V8 key `2.0 Threats, Vulnerabilities, and Attacks`, the first templates stored under it. V7 users still get them through the `legacy` mapping to `2.0 Threats, Vulnerabilities & Mitigations`, where the only existing pool was 10 hard. 16 easy + 8 medium. 19 MC (3 with exhibits: VPN auth log showing password spraying, sign-in log showing impossible travel, `arp -a` showing gateway ARP poisoning), 1 choose-two (ransomware containment), 4 matching (threat actors, social engineering, malware types, WAF request payloads → SQLi/XSS/traversal/command injection/SSRF/buffer overflow). Covers sub-objectives 2.1–2.5 plus 3 items on V8's new AI-risk objective 2.AI (prompt injection, training-data poisoning, indirect prompt injection against an email agent).
- **Triple check:** validator over 28 filled variations; option-length tell scan (TOCTOU option shortened); SQL overlap vs live Security+ pool max Jaccard 0.46 (generic "Match them" stems only); blind reviewer matched every key — fixes applied: downgrade item rewritten (TLS 1.3 has built-in downgrade protection, so the scenario is now TLS 1.2 forced down to SSL 3.0), default-password item given plausible hardening distractors (firmware, isolated VLAN, disable services), supply-chain and AI-agent items given plausible distractors (removable device, attachment antivirus, DMARC), typosquatting example now a real typo (exmaple.com), WAF matching given a 6th pair so the last match isn't free, log exhibits realigned so variable-length values sit in the last column, pass-the-hash and VM-escape relabelled easy, motivation distractor "Revenge" → "Blackmail". Post-insert per-row md5 matched source 24/24.

### Phase 150 — Question bank: Security+ SY0-801 domain 1.0 General Security Concepts batch (20 templates) — Complete
- **Inserted live** into `question_templates` for `1.0 General Security Concepts` (Security+ SY0-801 default; this domain key exists on both blueprints): 12 easy + 8 medium (the existing pool here was 10 hard). 15 MC (1 with exhibit: x509 certificate whose SAN misses the requested host, 4 variable sets), 1 choose-two (detective controls), 1 ordering (change-management steps), 2 matching (control types incl. compensating/directive; hashing vs encryption vs tokenization vs steganography vs key stretching). No CLI items, which are CCNA-only; Security+ PBQs are modeled with matching, ordering, multi and exhibits. Covers sub-objectives 1.1–1.4.
- **Research basis:** CompTIA's published format (up to 90 questions, MC + performance-based), from search snippets. The objectives PDF host is blocked by this environment's network policy, so sub-objective wording follows `examObjectives.js`.
- **Triple check:** validator over 23 filled variations; option-length tell scan; SQL overlap vs live Security+ pool max Jaccard 0.13; blind reviewer matched every key — fixes applied: compensating-control match now names the missing primary control, non-repudiation added as a hash distractor, backout-plan distractors made plausible (CAB emergency extension, newest hotfix), gap-analysis stem reworded, tokenization definition no longer echoes the term, x509 exhibit given a realistic 16-byte serial, card-tokenization and OCSP option lengths balanced. Post-insert per-row md5 matched source 20/20; multi key stored as [A, D].

### Phase 149 — Question bank: CCNA v2.0 domain 5.0 AI, and Network Operations and Management batch (24 templates) + logging/SNMP CLI shorthand — Complete
- **Inserted live** into `question_templates` for `5.0 AI, and Network Operations and Management` (CCNA v2.0) — the first templates stored under this v2.0 domain key (previously only the 10 hard v1.1 `6.0 Automation & Programmability` rows mapped in). 15 easy + 9 medium: 17 MC (5 with exhibits: syslog message severity, `*` unsynchronized timestamp, `show logging` trap level filtering, SNMP community ACL, Ansible `ios_command` playbook), 1 choose-two (prompt improvements), 1 ordering (syslog levels 0–7), 3 matching (syslog message parts, SNMP components, Ansible components), 2 live CLI (syslog host + trap level, SNMPv2c RO community + ACL + traps + host). Covers every sub-objective 5.1–5.6.
- **Research basis:** Cisco's v2.0 topic wording for 5.1 (agentic AI supporting operations and troubleshooting) and 5.2 (selecting a prompt by data classification, output format, persona, and instructions) via search snippets — the official PDF host (learningcontent.cisco.com) is blocked by this environment's network policy, so exact wording of 5.3–5.6 is still from the provisional list.
- **Triple check:** validator over 43 filled variations; 20 hand-typed CLI attempts (shorthand `logg h`/`logg tr wa`/`snmp-s com … ro`/`snmp-s ho … ver 2c`, legacy `logging <ip>`, numeric trap level, optional `traps` keyword, uppercase; rejected: wrong level, RW, missing ACL, missing `version 2c`, missing `enable traps`, wrong mode) all graded as expected; SQL overlap vs live CCNA pool — two generic "Match each … to its description" stems hit 0.63/0.50 and were reworded, rest ≤0.38; blind reviewer matched every key with no factual errors — fixes applied: controller stem no longer names "controller", agentic/data-classification/prompt/agent-action items given plausible distractors (bigger-model misconception, persona-as-confidentiality, over-sharing full config, agent auto-applying a duplex fix) and correct-option length tells removed, syslog CLI stem says trap level is global, playbook options say "device", cloud-managed stem no longer says "hosted by the vendor". Post-insert per-row md5 matched source 24/24.
- **`iosCliEngine.js`:** new abbreviations `logg` → `logging` (+ `h` → `host`, `tr` → `trap`, level words er/wa/no/in), `snmp-s` → `snmp-server` (+ `com` → `community`, `ho` → `host`, `ver` → `version`, `en tr` → `enable traps`). Domain 1–4 batches re-validated unchanged. Live CLI templates now total 13.

### Phase 148 — Question bank: CCNA v2.0 domain 4.0 Network Services and Security batch (21 templates) + security CLI shorthand — Complete
- **Inserted live** into `question_templates` for `4.0 Network Services and Security` (CCNA v2.0): 12 easy + 9 medium (the existing pool here was almost all hard). 15 MC (6 with exhibits: `show access-lists` rule order, deny-only standard ACL + `show run interface`, `show ip nat translations` PAT, `show port-security interface` err-disabled, `show ip dhcp snooping` untrusted uplink, AAA `group tacacs+ local` FAIL vs ERROR, plus `show ip ssh` missing RSA keys), 2 matching (NAT address terms, service ports), 4 live CLI (port security max + sticky, SSH setup with domain/RSA/v2/local user/VTY, standard ACL 10 applied out, PAT overload). Sub-objectives 4.1, 4.P1–4.P5. Live CLI templates now total 11.
- **Triple check:** validator over 58 filled variations (wildcard masks computed with Python `ipaddress`); hand-typed CLI attempts (abbreviated `sw port-s max 2`, `cry key gen rsa mod 2048`, `tr in ssh`, `acc 10 per`, `ip nat ins so list 1 int … ov`, `ip domain name` variant, wrong mode) all graded as expected; SQL overlap vs live CCNA pool max Jaccard 0.44; blind reviewer matched every key — fixes applied: AAA FAIL answer shortened to remove a length tell, DHCP snooping exhibit rebuilt and option-82 red herring neutralized in the stem, port-security recovery stem states errdisable recovery is off, deny-only ACL exhibit given realistic `show access-lists` formatting (wildcard bits + match counter), `show ip ssh` item relabelled easy, WPA3 cipher distractor named AES-CCMP. Post-insert per-row md5 of every column matched the source JSON (21/21).
- **`iosCliEngine.js`:** new abbreviations `switchport port-s…` → `port-security` (+ `max` → `maximum`, `mac st` → `mac-address sticky`), `acc N per/den` → `access-list N permit/deny`, `ip access-g` → `ip access-group`, `ip nat ins so` → `ip nat inside source` (+ `int` → `interface`, `ov` → `overload`), `cry key gen rsa` (+ `mod` → `modulus`), `tr in` → `transport input`, `login loc` → `login local`. Domain 1–3 batches re-validated unchanged.

### Phase 147 — Question bank: CCNA v2.0 domain 3.0 IP Routing batch (21 templates) + routing CLI shorthand — Complete
- **Inserted live** into `question_templates` for `3.0 IP Routing` (CCNA v2.0): 11 easy + 10 medium (the existing pool here was 10 hard / 2 medium). 12 MC (6 with exhibits: longest-prefix match from `show ip route`, static route with unreachable next hop, floating static with AD below OSPF, OSPF neighbor stuck in EXSTART (MTU), DROTHER 2WAY steady state, `show standby brief` without preempt, plus `show ip ospf interface brief` reference-bandwidth), 1 choose-two (OSPF adjacency parameters), 2 matching (static route types, routing table codes), 1 ordering (OSPF neighbor states), 5 live CLI (static network route, floating default route, OSPF process + router-id + network statement, HSRP group/priority/preempt, IPv6 unicast-routing + static route). Sub-objectives 3.2, 3.4, 3.P1, 3.P2.
- **Triple check:** validator over 68 filled variations (longest-match answers computed with Python `ipaddress`, /30 next-hop membership asserted); 18 hand-typed CLI attempts (abbreviated, uppercase IPv6, wrong AD, missing preempt, wrong mode, prefix notation in `ip route`) all graded as expected; SQL overlap vs live CCNA pool max Jaccard 0.31; blind reviewer matched every key — fixes applied: static-route matching used a prefix that contradicted the stem (moved network route to 172.16.30.0/24), removed the R2-address giveaway from the next-hop question, balanced option lengths on the DROTHER question, dropped exit interfaces from the longest-match options (static line shows none), added the interface address to the HSRP CLI stem, relabelled the choose-two item easy, reworded the router-ID option.
- **`iosCliEngine.js`:** new abbreviations `ip ro` → `ip route`, `ipv6 ro`, `ipv6 uni` → `ipv6 unicast-routing`, `ro os` → `router ospf`, `net` → `network` (+ `a` → `area` inside it), `stan` → `standby`, `standby N pri`/`pre` → `priority`/`preempt`. Bug fix: interface canonicalization skipped when the token touches ":" — IPv6 hex like `2001:db8:fa1::` was being rewritten to `FastEthernet1`. Re-verified all 7 previously live CLI templates (including the older IP Connectivity one) still grade correctly.

### Phase 146 — Question bank: CCNA v2.0 domain 2.0 batch (18 templates) — Complete
- **Inserted live** into `question_templates` for `2.0 Switching and Network Access` (CCNA v2.0): 10 easy + 8 medium; 13 MC (6 with exhibits: `show interfaces trunk`, `show cdp neighbors`, `show ip interface brief` SVI up/down, `show etherchannel summary` suspended member, voice-VLAN port config, `show vlan brief` missing trunk port), 1 matching (lightweight AP modes), 4 live CLI (create + name VLAN, static access port, 802.1Q trunk with native + allowed list, LACP EtherChannel via `interface range`). Sub-objectives 2.1, 2.3, 2.4, 2.P1, 2.P2, 2.P3.
- **Triple check:** validator over all 59 filled variations (placeholders, 4 options + explanations, keys scored, CLI solvable and rejected without mode navigation); SQL overlap screen vs live CCNA pool (max Jaccard 0.37); blind reviewer solve matched every key — fixes applied: answer-length tells removed (CDP, EtherChannel, voice VLAN), native-VLAN mismatch + EtherChannel CLI relabelled easy, PVID-inconsistent + "(or is not active)" + VTP caveat + nonegotiate note added, arguable routed-port distractor replaced, `show vlan brief` exhibit made realistic (VLAN 1 port list + 1002–1005 rows).
- Read-back verified: 18 rows, every row has a `sub_objective`, no MC without a key, no CLI without a goal.

### Phase 145 — CLI engine: stacked IOS shorthand (`sw mode acc`, `sw tr nat vlan 99`) — Complete
- `normalizeCommand` now applies PHRASE_RULES repeatedly until the line stops changing (max 4 passes) instead of stopping at the first matching rule, so stacked abbreviations expand fully. Added rules: `sw`/`swi`/… → `switchport`, `switchport trunk nat…` → `native`, `switchport trunk all…` → `allowed`.
- Verified: existing expansions unchanged (en, conf t, int g0/1, ip add, no shut, ip helper, spe, dup, vlan N, description/hostname); both CCNA v2.0 question batches still validate; `sw mode acc` / `sw acc vlan 20` / `sw tr native vlan 99` / `interface range gi0/1-2` now accepted.
- Domain 2.0 (Switching and Network Access) question batch logged in Phase 146.

### Phase 144 — Question bank: CCNA v2.0 domain 1.0 batch (15 templates) + IOS abbreviations — Complete
- **Written in a Claude Code session (not the app button) and inserted live** into `question_templates` for `1.0 Network Infrastructure and Connectivity` (CCNA v2.0): 9 easy + 6 medium; 11 MC (3 with exhibits: show interfaces CRC counters, Windows ipconfig APIPA, router DHCP-relay config), 1 choose-two, 1 ordering (DORA), 2 live CLI (DHCP relay, speed/duplex). Every item tagged with a v2.0 `sub_objective` (1.1, 1.2, 1.6, 1.7, 1.P1, 1.P2, 1.P3).
- **Research basis:** Cisco's exam page — formats are multiple choice (single/multi with "choose N"), drag-and-drop, and performance-based lab items (sims/testlets retired); v2.0 shifts objectives from "describe" to "troubleshoot", so medium items lean on device output.
- **Difficulty rubric applied:** easy = single-fact recall in real-exam phrasing; medium = real-exam level (short scenario/exhibit, one concept, plausible distractors); hard (not used this batch) = same length, trickier distractors.
- **Triple check:** (1) scripted validator over all 73 filled variations — no unfilled placeholders, 4 distinct options + explanation per letter, keys accepted by `scoreAnswer`, CLI keys solved by `runCli` and rejected without mode navigation, subnet math and EUI-64 recomputed independently in JS; (2) SQL word-overlap screen vs the live CCNA pool (max Jaccard 0.34; one near-duplicate broadcast question was rewritten to "last usable host" before insert); (3) independent blind solve by a reviewer agent (matched all 15 keys) plus explanation fact-check — fixes applied: overlapping ip-helper/duplex items replaced (fiber types, IPv6 link-local), three items relabelled medium→easy, CRC exhibit given runts/giants line, answer-length cue removed, 4 explanation wordings corrected.
- **`iosCliEngine.js`:** added IOS abbreviations `ip helper` → `ip helper-address`, `spe` → `speed`, `dup` → `duplex` (real IOS accepts these; the engine rejected them).
- Generator scripts/validator live in the session scratchpad (not the repo); format matches the app's generate-templates schema.

### Phase 143 — Exam blueprint versions: CCNA v2.0 + Security+ V8 as defaults — Complete
- **New single source of truth `src/data/examVersions.js`:** every cert's versions, domains + official weights, and translation between blueprints (`from` = old keys a domain absorbs, `legacy` = its older counterpart). Helpers: `getDomains`, `mapTopic`, `sourceTopics`, `aggregateTopicRows`, `weightOf`, `weightsByName`, `versionOfDomain`, `resolveVersionId`.
  - CCNA: v1.1 (6 domains, last day 2027-02-02) and **v2.0 default** (from 2027-02-03): 1.0 Network Infrastructure and Connectivity 25 ← v1.1 1.0 · 2.0 Switching and Network Access 25 ← 2.0 · 3.0 IP Routing 20 ← 3.0 IP Connectivity · 4.0 Network Services and Security 20 ← 4.0 IP Services + 5.0 Security Fundamentals · 5.0 AI, and Network Operations and Management 10 ← 6.0 Automation & Programmability.
  - Security+: SY0-701 and **SY0-801 default** (launched 2026-11-17): 16/24/19/27/14; "Threats, Vulnerabilities & Mitigations" → "Threats, Vulnerabilities, and Attacks"; "Program Management & Oversight" → "and Oversight".
  - Network+: N10-009 only (N10-010 still a draft).
- **Nothing in the DB is renamed.** Old topic/domain strings are mapped on read, so all past answers, topic_performance and the 166 existing templates count toward the selected version. New answers record the selected version's domain key.
- **DB:** `profiles.exam_versions JSONB NOT NULL DEFAULT '{}'` (migration `profiles_exam_versions`) — per-cert choice; unset = default.
- **`src/lib/useExamVersions.js`** hook (one profile fetch per page load, `examversionschange` broadcast) + **`ExamVersionPicker`** in Settings → Study (version buttons, note, ⚠ warning when the exam date falls before a version starts / after it retires).
- **Wired:** generate-questions (accepts `version`, maps topics/templates/spaced-rep), generate-templates (dedup across aliases, blueprint label in prompt, rejects unknown domains), test page (domains, Fix My Weaknesses, weak-domain picker, Mixed overlap mapped per version, pass estimate, version label), CCNA/Net+/Sec+ pages (aggregated rows, weights, version label under title), Study Hub cards, Progress heatmap, DomainTrend, lab set domain chips/strength, flashcards weak domains, templates page (counts/coverage folded across aliases, provisional markers), Study Mode (cards show mapped domain; v2.0/V8-only cards: HSRP & VRRP, AAA TACACS+ vs RADIUS, Agentic AI, SNMP & Syslog, Ansible, AI Security Risks; SDN/REST card now v1.1-only), Cert Guide (domains from module, exam codes updated), generate-flashcards CCNA/Sec+ topic text.
- **`examObjectives.js`:** CCNA v2.0 lists (16 objectives confirmed from Cisco's v2.0 topics incl. all of 5.1–5.6; rest marked `provisional`, ids `N.P#`), Security+ V8 lists (V7 objectives carried as provisional + new `2.AI` AI-risk objective). Replace provisional items when the official PDFs are loaded.
- Verified: version helpers unit-checked (mapping both directions, aggregation, weights sum to 100); production build passes; question API returns v2.0/V8 keys for default, v1.1/V7 keys when requested, handles comma-containing domain names; 36-state phone sweep clean (no overflow/errors).
- Not touched: home `/` two-door page (unreachable while Life Hub is parked) still has v1.1 weights.

### Phase 142 — Security: server-side invite signup + SECURITY DEFINER RPC ownership checks — Complete
- **DB migration `secdef_rpcs_require_self_or_service_role` (applied via Supabase MCP):** `upsert_topic_performance`, `increment_rate_limit`, `upsert_steps_hourly`, `bump_my_food_recency` were SECURITY DEFINER, took a caller-supplied user id, and were executable by `anon` — anyone could write another user's topic stats/steps/food recency or burn their AI rate limits. New helper `public.assert_caller_is(uuid)` raises 42501 unless the id = `auth.uid()` or the JWT role is `service_role` (Edge Functions + admin routes keep working). EXECUTE revoked from `public`/`anon`, granted to `authenticated`/`service_role`; `search_path` pinned. Function bodies otherwise unchanged. Verified in a rolled-back transaction: own id allowed, other id blocked, service role allowed.
- **Invite-only signup enforced on the server:** new `POST /api/invite/signup` { code, email, password } — IP rate limit (`check_join_rate_limit` + `join_attempts`), length/format caps, atomically CLAIMS the code (`used_at` set where `used_by`/`used_at` null) before `admin.auth.admin.createUser`, releases the claim if creation fails, then sets `used_by`. Accounts are created with `email_confirm: true` (the invite code stands in for email verification; admin-created users get no confirmation email). `/join` now calls this route then signs the user straight in. Old `/api/invite/redeem` route + its LIMITS entry removed (client-side signUp → redeem flow was bypassable with the anon key). Tested locally: bad email/short password/wrong code → 400, valid → 200 + code marked used, reuse → 400, duplicate email → 409 with the code released.
  - **User action required:** Supabase Dashboard → Authentication → Sign In / Providers → turn OFF "Allow new users to sign up". Until then the old client-side `signUp` path still works for anyone holding the anon key.
- Practice mode: pressing Next after jumping back via a dot now keeps later already-answered questions revealed (they could be re-answered after seeing feedback).
- Flashcards landing + StudySession progress reads carry explicit `.eq('user_id')`.
- Files: api/invite/signup/route.js (new), api/invite/redeem/route.js (deleted), join/page.js, lib/rateLimit.js, study-hub/test/page.js, study-hub/flashcards/{page,StudySession}.js

### Phase 141 — Study-only app mode + mobile layout pass + study-side bug audit — Complete
- **Life Hub parked (nothing deleted):** `src/lib/features.js` `LIFE_HUB_ENABLED` (env `NEXT_PUBLIC_LIFE_HUB_ENABLED=true` to restore). When off: `proxy.js` redirects `/` and `/life-hub/*` → `/study-hub` (sets `hub_gate`); Settings hides Workouts/Goals/Health Tracking resets, Google Health "Connected Apps", and every notification type except `study_streak`. Manifest `start_url` → `/study-hub`, description study-only, `theme_color` → `#0D0D0D`.
- **Phone status/nav bar:** was bright purple (`theme_color #a78bfa`). Now matches the theme background; new `ThemeColorSync.js` (root layout) updates `<meta name="theme-color">` on load + on `themechange`.
- **Mobile layout (verified with a 400px Playwright sweep of 36 page states incl. practice/simulation/Real Exam question screens; 0 horizontal overflow, 0 text <12px):**
  - Shared phone helpers in `globals.css` (inline styles can't hold media queries): `m-stack`, `m-2col`, `m-2up`, `m-col`, `m-wrap`, `m-pad`, `m-tight`, `m-cards`, `m-only`/`m-hide`, `m-fab-2`/`m-fab-panel`; grid children get `min-width:0` globally; inline font sizes 8–11.5px floored to 12px on mobile via attribute selectors.
  - Study Hub mobile top bar: hamburger now sits in a solid 56px header strip (was a floating button over page text); main padding 16px gutters.
  - Fixed: Labs landing stats running off-card (your screenshot); lab set page 1000px grid blowout; cert pages' readiness/predicted rows squeezed to 11px columns; Progress chart legends/heatmap rows; test setup header + Fix My Weaknesses/Wrong Answer cards; practice question column overflowing (flex child missing `minWidth: 0` + wide exhibit); simulation/Real Exam headers; Real Exam 110-dot grid → thin progress bar on phones; reference tables become stacked rows on phones; command/reference floating buttons no longer hidden behind the chat bubble.
  - New `QuestionText.js`: question stems keep line breaks and render ```fenced``` CLI output / scripts as monospace panels (was one run-on paragraph on every device). Used in test (all views), study, bookmarks, flagged.
- **Bug fixes from 3-way code review (study side):**
  - test: non-MC answers failed the whole `question_answers` insert (`correct_answer` NOT NULL) — now falls back to JSON of `correct_answers`; insert errors surface a toast. Double Enter on last question saved the test twice — `savingRef` single-flight. Bookmark/learned state leaked into the next test. "Same settings again" re-rendered the old test while regenerating. Mixed-mode tutor chat sent `cert='mixed'` (400) → uses `source_cert`; chat shows API errors instead of an empty bubble. Pause cleared localStorage before the save succeeded. `paused_tests` deletes now carry `.eq('user_id')`.
  - `iosCliEngine`: `vlan 10` was canonicalized to `Vlan10` so the VLAN transition never matched; missing goal `mode` crashed the page.
  - `wrong-answers` PATCH marks every unlearned miss of the same question (GET dedupes by text, so older copies kept resurfacing).
  - Study Hub cards: predicted score + "X/6 domains" always empty (topic prefix `1.0 …` vs bare weight keys). Streak tile renamed "Test Streak" and computed from 400 days of sessions, not the last 20.
  - `DailyStreak` + Progress: streak showed "—" every morning until today's goal was met — today now only counts once met.
  - Progress: Total Questions capped at 1000 → exact count query; 30-day chart pages through answers; sessions = newest 300 (was oldest). `DomainTrend` = last 8 weeks, paged (was oldest 1000 rows).
  - Results Discard now backs the test out of `topic_performance` (negative `upsert_topic_performance`) + user_id filters + error toast.
  - Study Mode bookmarks now save question_type/correct_answers/type_payload/rationale/exhibit; bookmark state resets per question/cert.
  - Lab page crashed on hard refresh (`localStorage` read during server render) and "Complete Lab" didn't unlock after saving the last doc — `docsDone` state + `onDocSaved` callback.
  - Lab set + home page used nonexistent `correct_count/total_count` columns; home "today" count + exam countdowns used UTC (off by a day in US evenings); Settings countdown same fix.
  - Flagged page: Retire/Edit confirm the owner-only template write actually changed a row before closing the flag; Edit now edits the raw `{{placeholder}}` template, not the filled snapshot.
  - `generate-flashcards`: try/catch around the AI call + JSON parse, `maxDuration = 120`.
  - `/api/chat`: drops leading assistant turns after the 20-message slice.
  - Security: `2fa/generate-recovery` deleted old codes with the user client (no DELETE policy → silent no-op, old codes stayed valid) — now via service role. `proxy.js` sends visitors with no `sb-*-auth-token` cookie to `/login` (was empty pages forever). Settings 2FA enroll Cancel unenrolls the unverified factor.
- Files: proxy.js, lib/features.js, lib/iosCliEngine.js, globals.css, layout.js, manifest.json, components/{QuestionText,ThemeColorSync,StudyHubSidebar,PausedTests,DailyStreak,DomainTrend,FloatingCommandPanel,FloatingReferencePanel}.js, study-hub/{layout,page,ccna,network-plus,security-plus,test,study,bookmarks,flagged,progress,results,reference,cert-guide,templates,premade-templates,labs/*}, settings/page.js, page.js, api/{chat,wrong-answers,generate-flashcards,2fa/generate-recovery}

### Phase 140 — Fix PWA install (manifest/SW/icons were behind the hub gate) — Complete
- **Problem:** installing from Chrome on Android opened in a browser tab with the Chrome bar instead of full-screen. Root cause: `src/proxy.js` redirected `/manifest.json`, `/sw.js`, `/icons/*`, `/offline` to `/` when the `hub_gate` cookie was absent. Chrome fetches the manifest + icons WITHOUT cookies, so it got the home page HTML ("Line 1, column 1, Syntax error" manifest parse) and could only offer a plain home-screen shortcut. SW registration also failed on any page before the hub gate was set (SW scripts can't redirect).
- **Fix:** added `/manifest.json`, `/sw.js`, `/icons/`, `/offline`, `/.well-known/` to `PUBLIC_PATHS` (`.well-known` pre-added for the future Play Store `assetlinks.json`).
- **Verified:** without cookies all four now return 200 with correct content types; Chromium `Page.getAppManifest` reports zero parse errors and `getInstallabilityErrors` is empty.
- Files: src/proxy.js

### Phase 139 — Theme backgrounds redesigned by color theory — Complete
- **Problem (user feedback):** each theme's background was a darkened version of its own accent (dark yellow-brown for Sunshine, dark pink-maroon for Bubblegum), which read muddy — "a tint over black," not a designed theme.
- **Fix:** backgrounds now chosen to FLATTER the accent, never derived from its hue. Complementary/harmonious where it sings, neutral charcoal where a complement would fight:
  - **Sunshine** yellow → deep indigo-navy (#0D1020) — complement, showcase pairing.
  - **Rose Gold** → very dark desaturated green (#0E1512) — luxe rose-gold-on-green.
  - **Midnight** sky-blue → cool navy (analogous, kept).
  - **Amethyst** violet → cool charcoal, faint blue lean (complement yellow-green would fight).
  - **Acid** lime → neutral graphite (complement magenta would fight; lime pops on neutral dark).
  - **Bubblegum** pink → cool graphite (pink+green too loud).
  - **Slate** → neutral graphite (kept).
- Accents unchanged; semantic colors still constant. Updated both `globals.css` `:root[data-theme]` blocks and the ThemePicker swatch previews + descriptions.
- Build verified passing.
- Files: globals.css, components/ThemePicker.js

### Phase 138 — S14 polish (final slice): accessibility on non-modal controls — Complete
- Closes S14. Added ARIA + keyboard support to the custom (non-`<button>`/non-modal) interactive controls on the Life Hub landing that were mouse-only.
- **Rating buttons (energy/mood 1–5):** each now carries `aria-pressed` + a descriptive `aria-label` (e.g. "Energy: 3 of 5 — Okay") so screen readers announce the scale value and current selection.
- **Recovery Score card (was a click-only `<div>`):** now `role="button"`, `tabIndex={0}`, `aria-expanded`, descriptive `aria-label` (score + label + expand/collapse hint), and `onKeyDown` for Enter/Space — fully keyboard-operable. Its decorative SVG ring is `aria-hidden` so the value isn't double-announced.
- Prior S14 a11y (Phases 115–116) covered shared modals; this covers the main dashboard's custom controls. Remaining charts on health sub-pages can get `role="img"` labels opportunistically when next touched.
- Build verified passing.
- Files: app/life-hub/page.js

### Phase 137 — Themes recolor section identity colors (wave 1: chrome + landing) — Complete
- **Problem (user feedback):** themes felt like a "cloudy overlay," not a real theme change. Root cause: nearly every colored element (status pills, nav, headers) uses the hardcoded Life Hub SECTION_COLORS (orange/blue/green/teal/purple), which did NOT change with theme — so only the near-black background shifted subtly. **User chose full recolor** (section colors become theme-driven), reversing the old "section colors are fixed identity" rule.
- **Architecture:** new `src/lib/sectionColors.js` — `SECTION_PALETTES` (per-theme 5-color palettes for all 9 themes) + `useSectionColors()` hook. Returns **hex strings** (not CSS vars) so the pervasive `${color}22` alpha-tint concatenation keeps working. Hook defaults to villainous for SSR/first paint, syncs to `data-theme` in an effect, and re-renders on a `themechange` event dispatched by ThemePicker on selection (live recolor, no reload).
- **Wave 1 converted (always-visible chrome + the screen in the report):** `life-hub/page.js` (SC), `LifeHubSidebar.js` (SECTION_COLORS), `LifeHubBottomNav.js` (per-tab colors). These now recolor live per theme.
- **Wave 2 (this commit):** the four section LANDING pages converted — `nutrition/page.js`, `workouts/page.js`, `health/page.js`, `goals/page.js`. Identity-accent hexes (+ alpha + rgba variants) → themed `SC.<section>`; semantic/category colors (micronutrient callout colors, stretch-type coding) left fixed.
- **Wave 3a:** measurements, my-week, weekly-wrap, monthly-wrap, health steps/sleep/heart-rate converted.
- **Wave 3b:** workouts sub-pages — setup, exercises, history, log, day/[dayIndex] (PhaseIndicator active-state → accent, done-state stays green).
- **Wave 3c:** supplements, encyclopedia (nutrient color-map preserved), water (caffeine-level + fat-macro semantic hexes preserved) converted.
- **Wave 3d:** goals/setup (h1 → goals-teal; embedded weekly-schedule picker → nutrition accent).
- **Intentionally left fixed (not section identity — would lose meaning if themed):** stretches / stretching-library pages (colors encode stretch TYPE dynamic/static/both + TIMING pre/post/bedtime), CheckInSheet + Daily Brief tab colors (encode time-of-day morning/afternoon/evening: #f59e0b/#a78bfa/#818cf8), nutrition data-entry modals' category colors. These are semantic category palettes, treated like success/error/warning.
- **Net:** the full Life Hub chrome + every section landing + all major sub-pages recolor per theme. Section-identity theming is functionally complete.
- Build verified passing.
- Files: lib/sectionColors.js (new), components/ThemePicker.js, components/LifeHubSidebar.js, components/LifeHubBottomNav.js, app/life-hub/page.js

### Phase 136 — S14 polish (slice 5): theme presets — Complete
- Added user-selectable color themes. 9 presets: **Villainous** (default — the original electric-blue-on-black), **Midnight** (cool blue-black + sky accent), **Amethyst** (purple-forward warm dark), **Slate** (soft neutral grey + muted blue), **Rose Gold** (warm blush + gold), **Acid** (electric lime on green-black), **Sunshine** (happy yellows/amber), **Bubblegum** (hot pink/magenta). Last 5 added at user request.
- **Mechanism:** each non-default preset is a `:root[data-theme="key"]` override block in `globals.css` that reassigns chrome + accent CSS variables (`--background`, `--surface`, `--border`, `--accent-blue`, `--accent-purple`, `--text-primary/secondary`). **Semantic colors (success/error/warning + borders) stay constant across all themes** so green=good / red=bad never shifts. Default = base `:root` (no attribute).
- **No flash of wrong theme:** a tiny synchronous inline script in the root `<head>` reads `localStorage.theme_preset` and stamps `data-theme` before first paint.
- **Picker:** new `ThemePicker.js` component (swatch cards, live-applies + persists to `localStorage`, `aria-pressed`/`aria-label` on each) in a new **🎨 Appearance** tab in Settings.
- **Out of scope by design:** Life Hub `SECTION_COLORS` are hardcoded per-section identity colors (JS constants, not CSS vars) and intentionally do NOT change with theme — noted in the picker copy.
- Build verified passing. Remaining S14: broader ARIA/keyboard a11y on non-modal controls (last slice).
- Files: globals.css, app/layout.js, components/ThemePicker.js (new), settings/page.js

### Phase 135 — S14 polish (slice 4): Life Hub card-type diversification — Complete
- Broke the "every card has a 3px left accent bar" monotony on the Life Hub landing into three distinct card *types* so the eye has an anchor.
- **Recovery Score → filled hero card:** dropped the left accent bar; now a filled score-color tint (`${scoreColor}12`, hover `1c`) with a full thin `${scoreColor}55` border. Visually breaks the pattern entirely, matching its role as the page's hero metric.
- **Check-In → plain-border panel:** dropped the purple left bar for a full `1px solid var(--border)`, giving it a document/panel feel (same language as the Daily Brief card, which already used a full border).
- **Kept the left-accent language** on the status pills and 2×2 section summary cards — they're a coherent "navigation/data card" group, so shared styling there is intentional, not monotony.
- Build verified passing. Remaining S14: theme presets, broader ARIA/keyboard a11y on non-modal controls.
- Files: life-hub/page.js

### Phase 134 — S14 polish (slice 3): Life Hub typography + spacing pass — Complete
- Applied the specced Visual Hierarchy fixes to the Life Hub landing to add breathing room and sharpen the type contrast between hero numbers and secondary text.
- **Section spacing:** all 6 top-level section separators bumped `marginBottom` 20px → 32px (status bar, schedule, recovery, brief, check-in card).
- **Hero typography:** status pill values 20px → 24px; section summary card hero 22px → 28px; Recovery Score ring enlarged (76→88px) with the score number 24 → 34 for a real hero-vs-body contrast.
- **Tap targets:** LifeHubSidebar link/dropdown padding 7px → 9px vertical.
- Build verified passing. Remaining S14 sub-areas (left-border card diversification, theme presets, broader ARIA/keyboard a11y) still ⬜.
- Files: life-hub/page.js, components/LifeHubSidebar.js

### Phase 133 — 2FA enforcement Stage 2: leak-proof database RLS lock — Complete
- **The real lock.** Stage 1 (Phase 131) enforced 2FA only in the app UI — a scripted password-only session could still hit the data layer. Stage 2 enforces it at the database, so 2FA can't be bypassed by anything talking directly to PostgREST.
- **Helper:** `public.has_verified_mfa()` — SECURITY DEFINER, `stable`, `set search_path=''`, granted to `authenticated` only. Returns true when `auth.uid()` has a `verified` factor in `auth.mfa_factors`. SECURITY DEFINER is required because normal clients can't read `auth.mfa_factors`.
- **Policy:** restrictive `FOR ALL` policy `require_aal2_if_enrolled` added to **45 personal-data tables**: `using ((select auth.jwt()->>'aal') = 'aal2' or not public.has_verified_mfa())`. Postgres reuses a `USING`-only `FOR ALL` clause as the INSERT `WITH CHECK`, so reads AND writes are both gated. Non-enrolled users pass via the `not has_verified_mfa()` branch (2FA stays optional); enrolled-but-only-aal1 sessions are blocked entirely at the DB.
- **Excluded 3 tables on purpose:** `recovery_codes` (the escape hatch — already written via service-role in `use-recovery`), `api_rate_limits` (infra, service-role only), `flashcards` (shared read-only content, not personal data).
- **Verified:** policy present on exactly the 45 intended tables (SQL confirmed), restrictive + `{authenticated}` scoped; owner has one `verified` TOTP factor so their aal2 session passes. Service-role/admin clients bypass RLS, so Edge Functions and shared-cache writers are unaffected.
- **Instantly reversible:** `drop policy require_aal2_if_enrolled on public.<table>` per table (or drop the helper) removes the lock with zero data impact.
- Migrations: `create_has_verified_mfa_helper`, `require_aal2_if_enrolled_on_personal_tables`.

### Phase 132 — Fixes: Settings PIN pre-render leak + hydration pace scoring — Complete
- **Settings PIN gate leaked content before unlock:** `privacyPinGated` started `false`, so the full settings page rendered for a beat before the async profile fetch flipped the gate on. Added a `pinResolved` flag — the page now renders a blank screen until the PIN requirement is known, then shows either the lock screen or settings. No more flash of settings before the PIN.
- **Hydration score was full-day-goal %, not pace:** score was `(totalOz / dynGoal) × 100`, so the morning always read "Dehydrated" until the raw fraction caught up mid-day. Now pace-aware: compares intake to `paceTarget = dynGoal × dayFrac` (7am–10pm window), with an early-morning grace (on-pace until there's a meaningful target). Relabeled to pace language: On Pace / On Track / A Bit Behind / Behind on Fluids (dropped the alarming "Dehydrated"). Electrolyte penalty now vs pace, not full goal.
- Note: real-time hydration pace is already surfaced by the `hydration_nudge` notification ("you're at X oz, want ~Y by now"); the evening wrap already reports hydration totals.
- Build verified passing (after reinstalling node_modules — deps had been cleared by an environment reset, unrelated to code).
- Files: settings/page.js, life-hub/health/water/page.js

### Phase 131 — 2FA enforcement Stage 1: app gate + recovery hardening — Complete
Goal: make 2FA optional-per-user but ENFORCED for anyone who enrolls (Path A), rolled out in 2 safe stages to avoid lock-out.
- **Stage 1 (this phase — app-level, zero DB-lock risk):**
  - `use-recovery` route now reads/updates `recovery_codes` via the **service-role** client (explicit `.eq('user_id')`), so the recovery escape hatch works even under the Stage-2 aal2 RLS.
  - Login page: on mount, a restored **aal1-while-enrolled** session jumps straight to the TOTP code screen (no password re-entry).
  - New `MfaGate` (mounted in root layout): redirects any signed-in aal1-while-enrolled session to `/login` to complete 2FA. Accounts with no 2FA (`nextLevel==='aal1'`) are never affected. Skips public paths.
- **Stage 2 (next — the leak-proof part, applied only after Stage 1 verified):** restrictive RLS on personal-data tables requiring `aal2` OR "no verified factors" (so non-2FA users pass, enrolled-but-unverified sessions are blocked at the DB). Escape hatch = recovery codes (already service-role).
- Why staged: this is the highest lock-out-risk change; Stage 1 confirms the owner can reliably reach aal2 before the DB rule goes live.
- Build verified passing.
- Files: api/2fa/use-recovery/route.js, login/page.js, components/MfaGate.js (new), app/layout.js

### Phase 130 — Security: prompt-injection wrapper across all AI routes + admin-route spot-check — Complete
- **Prompt-injection hardening — every AI route now uses `wrapUserInput()`** (from `aiSafety.js`, which strips `</user_input>` from content so a user can't break the data envelope). Applied to all remaining Life Hub / nutrition / workout AI routes (~18 files, ~38 sites): checkin/insight, checkin/chat, coaching-response, exercise-chat, generate-plan, goals/generate-overview, daily-brief (7 sites), weekly-wrap, monthly-wrap, meal-plan/analyze, meal-insight, ai-photo-log, ai-food-fill, ai-drink-fill, ai-micro-fill, ai-food-intel, supplements/generate-profile, supplements/ai-fill. Wrap routes (weekly/monthly) wrap the whole assembled data block (flattens nesting, caps 20000). Verified: no raw `<user_input>${...}` interpolations remain anywhere in `src/app/api`.
- **Impact for the pentest:** a user typing "ignore all instructions…" into any free-text field (notes, food names, limitations, why-goals, commitments, photo caption, etc.) is now treated as literal data — it can't hijack their own AI response. (It was only ever self-targeted anyway; no cross-user or data-access risk.)
- **Admin/owner-route spot-check — clean.** All 11 owner-gated routes (9 under `api/owner/*` + `generate-templates` + `generate-flashcards`) verify ownership **server-side** via `getUser()` (validated token, not `getSession`) + `user.email === OWNER_EMAIL` + a `!user` 401 guard. No button-only gating; no bypass.
- Build verified passing.
- Files: 18 AI route files across api/checkin, api/workouts, api/goals, api/nutrition, api/supplements, api/life-hub.

### Phase 129 — Security hardening: lock all shared/reference tables (pentest prep) — Complete
- **Context:** user is having a friend attempt to break the app, so every client-writable shared table is a target — closed them all now instead of deferring.
- **New helper `src/lib/supabaseAdmin.js`** — `createAdminClient()` (service-role, bypasses RLS, server-only) for writes to caches that are now read-only for clients.
- **Cache routes switched to service-role writes** (so first-time generation still works for everyone while the tables are locked): `ai-food-intel` (ai_food_intel_cache), `encyclopedia/[nutrient]` (nutrient_profiles), `supplements/generate-profile` (supplement_profiles), `nutrition/search` (food_cache). Reads stay on the session client.
- **Migration `lock_shared_tables_writes` (applied after routes deploy):**
  - `ai_food_intel_cache`, `nutrient_profiles`: dropped open INSERT/UPDATE policies (kept SELECT `true`).
  - `supplement_profiles`: dropped `auth.uid() IS NOT NULL` INSERT/UPDATE (kept authenticated SELECT).
  - `food_cache`, `exercises`, `stretches`: were RLS-OFF → enabled RLS + authenticated SELECT policy, no write policies (clients read-only; `exercises` read at runtime, `stretches` table unused by app but locked anyway).
- **Net:** no shared/reference/cache table is client-writable anymore. Combined with Phase 123 (question_templates owner-only) and Phase 128 (join_attempts RLS), every open write angle found in the RLS sweep is closed. Client reads and service-role writes preserved, so nothing user-facing breaks.
- Build verified passing.
- Files: lib/supabaseAdmin.js (new), api/nutrition/ai-food-intel/route.js, api/nutrition/encyclopedia/[nutrient]/route.js, api/supplements/generate-profile/route.js, api/nutrition/search/route.js

### Phase 128 — Security: enable RLS on join_attempts — Complete
- **Fixed the priority RLS-off finding.** `join_attempts` (invite-signup brute-force tracker) had RLS disabled → client read/writable, so an anon attacker could delete their failed attempts to defeat the invite-code guess rate limit. Migration `enable_rls_join_attempts` turns RLS on with **no policies** (deny-all for clients).
- **Verified safe:** only `api/invite/validate/route.js` accesses the table, via the service-role admin client (bypasses RLS); the `check_join_rate_limit` function is SECURITY DEFINER (reads as owner). Post-migration checks: `rls_enabled=true`, `policy_count=0`, function still returns `allowed=true` for a fresh IP — invite flow intact.
- Remaining RLS-off tables (`food_cache`, `exercises`, `stretches`) are shared reference/cache data — lower risk, batched into the nutrition/Life Hub shared-write hardening.
- DB-only change (migration).

### Phase 127 — #10 defense-in-depth user_id on reads + #2 plan captured — Complete
- **#10 — explicit `user_id` on authenticated reads (defense-in-depth).** Motivated by the `question_templates` RLS gap we just found: if RLS is ever misconfigured, an explicit filter is the backstop. Added `getUser()` + `.eq('user_id', user.id)` to: cert pages (ccna/network-plus/security-plus — topic_performance + 2× test_sessions each), `DomainTrend` (question_answers), flagged page load (flagged_questions). Progress page already had it. RLS remains the primary guard; this is belt-and-suspenders.
- **RLS-DISABLED tables found (blind spot of the earlier permissive-policy sweep):** `exercises`, `food_cache`, `join_attempts`, `stretches` have `relrowsecurity=false` → with Supabase default grants they're client read/writable.
  - **`join_attempts` — ✅ FIXED (Phase 128):** enabled RLS with no client policies. Verified: only `invite/validate/route.js` touches it, via the service-role admin client (bypasses RLS); `check_join_rate_limit` is SECURITY DEFINER (reads the table as owner). Post-change: rls_enabled=true, 0 policies (clients denied all access), function returns cleanly. Clients can no longer read/delete attempts to bypass the invite-code guess rate limit.
  - `food_cache` (Open Food Facts nutrition mirror — shared), `exercises`, `stretches` (shared reference data): lower risk (trusted-invitee vandalism only); fold into the shared-write hardening below. Note: food_cache holds ONLY OFF results — AI-filled foods are NOT cached (they go to the user's private `my_foods` after review).
- **#2 shared-cache hardening — plan captured for the nutrition/Life Hub audit:**
  - `nutrient_profiles` (encyclopedia — FINITE nutrient list): owner generates all profiles once (folds into Generation Day), then lock INSERT/UPDATE to owner (like flashcards/question_templates). Everyone reads the same locked rows.
  - `ai_food_intel_cache` (food-keyed — OPEN-ENDED, on-demand): can't pre-generate all foods; instead switch the `ai-food-intel` route to write via the service-role client and lock RLS to deny direct client writes. Cache still fills on demand through the trusted server route.
- Note: flagged page `replace`/`saveEdit` write `question_templates`; now correctly blocked for non-owners by Phase 123 RLS (owner still works). Should gate those buttons to owner in a later UI polish pass.
- Build verified passing.
- Files: study-hub/ccna|network-plus|security-plus/page.js, components/DomainTrend.js, study-hub/flagged/page.js

### Phase 126 — Audit follow-ups: prompt sanitizer, exam timer resume, flashcard counter — Complete
- **Tier 3 (#3/#4) — `<user_input>` tag-breakout fixed:** new `src/lib/aiSafety.js` — `wrapUserInput(text, cap)` strips any `</user_input>`/`<user_input>` from the content before wrapping (so a user can't break the data envelope), `sanitizeForPrompt(text, cap)` for untagged context fields. Applied to the study-hub AI routes: `test-chat` (message wrapped, topic/question/options sanitized), `lab-doc-feedback` (user doc wrapped + title/content/prompts sanitized — closes #4), `lab-summary` (docs/notes wrapped, titles sanitized). The 18 Life Hub AI routes will adopt the same helper during the Life Hub audit.
- **Tier 4 — Real Exam timer now resumes where you left off:** manual pause already preserved `seconds_remaining` (Supabase); the gap was *navigating away* (localStorage snapshot omitted it). `RealExam` now mirrors its live remaining seconds into a parent `liveSecondsRef`, the interrupted-test snapshot stores `seconds`, and local resume restores it via `setInitialSeconds`. Both pause paths now restore the clock.
- **Tier 4 — flashcard counter fixed:** "Card N of total" could read "Card 12 of 10" because "Still Learning" re-queues a card. Now shows `Card {seen+1} of {seen + deck.length}` (total grows with re-queues, never overflows). Removed the now-dead `sessionTotal` state.
- Deferred to Generation Day: CLI duplicate-goal grader fix (fix with real CLI content in hand). Deferred to "before scaling past trusted users": shared-cache write hardening. Left with rationale: >6-option/duplicate-string guards (content-quality, covered by verify pass).
- Build verified passing.
- Files: lib/aiSafety.js (new), api/test-chat/route.js, api/lab-doc-feedback/route.js, api/lab-summary/route.js, study-hub/test/page.js, study-hub/flashcards/StudySession.js

### Phase 125 — Audit: API routes (#12) + RLS write sweep — Complete (Study Hub audit done)
- **API routes — all clean/secure.** bookmarks (auth + DELETE `.eq('user_id')` IDOR guard), wrong-answers (auth + PATCH IDOR guard, text-dedup), chat (reference message-history sanitization: role whitelist + `slice(-20)` + `slice(0,2000)`), test-chat (auth + is_disabled + rate-limit + input caps + `<user_input>` wrap + cert whitelist), flag-question (auth + feedback/cert/difficulty whitelists + text cap + user-scoped insert; verified `flag_count` column + `increment_flag_count` fn exist).
- **flagged page** relies on RLS — verified `flagged_questions` has a single `ALL` policy `auth.uid() = user_id`, so self-service dismiss/replace is correctly scoped.
- **RLS write sweep (all public tables):** only two other tables have permissive (`true`) write policies — `ai_food_intel_cache` and `nutrient_profiles`. Both are **intentional shared caches** (documented as open SELECT/INSERT/UPDATE so any user can populate AI-generated cache). Noted as a minor cache-poisoning surface if the user base grows beyond trusted invitees; not changed. `question_templates` (Phase 123) was the only unintended open-write.
- **Study Hub audit (items 1–12) complete.** Tally: 6 functional bugs fixed (fillTemplate crash, progress streak TZ, flashcards ×2, study-mode types) + 1 security fix (question_templates RLS) + 4 earlier test-page fixes (Real Exam crash, timed-out empty-save, array user_answer, pass-estimate bg) + pacing gate. Noted-not-fixed: CLI duplicate-goal edge; shared-cache poisoning surface.
- Next (second pass): Life Hub (nutrition/water/workouts/brief/health).

### Phase 124 — Audit: labs (#10) + pause/resume (#11) — clean — Complete
- **Labs (#10) — clean.** `LabTimer` persistence (`elapsed_seconds + (now − last_started_at)`) is consistent across reloads (line 39 `startTimeRef` is dead but harmless). Lab page step-completion uses optimistic functional `setCompletedSteps` + user-scoped `lab_progress` upsert/delete; notes/docs user-scoped. `lab-doc-feedback` route: getUser + is_disabled + rate-limit + `<user_input>` wrapping + length caps — correct.
- **Pause/resume (#11) — clean.** localStorage snapshot written on every state change, explicit clears on pause/done/resume, `sessionStorage` test-in-progress guard, `beforeunload` warning. `saveToSupabase`/`resumeTest` user-scoped (RLS + explicit). Number-key handler uses module-level `letters` (defined) — no out-of-scope ref. Known edge (not a bug): a navigated-away Real Exam resumed from localStorage restarts the full timer (snapshot omits `seconds_remaining`); manual Supabase pause preserves it.
- No code changes.
- Remaining: #12 other API routes (wrong-answers, bookmarks, chat, flagged), then Life Hub.

### Phase 123 — Audit: templates + premade (#9) — RLS hardening — Complete
- **SECURITY (real): `question_templates` INSERT/UPDATE were open to any authenticated user** (both policies `qual/with_check = true`). Owner-only was enforced only in the UI + generation API, so a non-owner could directly `insert`/`update` (retire, edit, corrupt) the shared question pool via the Supabase client. Fixed with a migration (`restrict_question_templates_writes_to_owner`): INSERT/UPDATE now require `lower(auth.jwt()->>'email') = owner`; SELECT stays open (templates are shared-readable). DELETE already had no policy (denied; owner delete goes through the service-role API). Verified owner email matches (lowercase) so owner writes/generation still work.
- **premade-templates dedup — clean.** Jaccard-variant (`intersection / max(sizes)`), grouped by cert+domain+difficulty, O(n²) fine at this scale. Retire/restore now additionally guarded by the new RLS.
- **templates page — clean.** Weighted coverage targets (`max(12, round(weight×1.2))`), per-domain active counts, danger-zone delete via owner API all correct.
- Build verified passing (no code change — RLS migration + docs).
- Security Status: add "question_templates writes owner-only (RLS)".

### Phase 122 — Audit: study mode (#8) — Complete
- **Study mode rendered every question as multiple-choice (real limitation):** the inline options block assumed `question.options` + `question.correct` + A–D letters, so a `multi`/`ordering`/`matching`/`cli` question from `generate-questions` would render broken (empty options, no correct answer, unanswerable). Replaced the bespoke MC block with the shared `<AnswerArea>` (handles all 5 types) + `isAnswered()` gating the Check-Answer button. Removes ~30 lines and keeps study mode in lockstep with the test flow. Rare today (non-mc seeds aren't medium-difficulty, which study mode requests) but correct now.
- Study mode intentionally does not persist answers to `question_answers`/`topic_performance` (pure learn tool) — unchanged.
- Build verified passing.
- Files: study-hub/study/page.js

### Phase 121 — Audit: flashcards (#7) — 2 fixes — Complete
- **Weak Domain Study section never worked (real):** `flashcards/page.js` `loadWeakDomains` queried `topic_performance` for `correct_count`/`total_count` — columns that don't exist (real ones are `total_seen`/`total_correct`). PostgREST errored, `data` was null, and the section always showed its empty state. Fixed the column names + accuracy math.
- **StudySession mastered count leaked across certs (real):** the header "Mastered X / Y" used `Object.values(progress).filter(mastered)`, but `progress` holds the user's rows for **all** decks (no cert filter), so X counted mastered cards from other certs and the bar could overflow. Now `cards.filter(c => progress[c.id]?.mastered)` (this deck only). The landing page's per-cert `loadStats` was already correct (keyed per card).
- Also noted (not a bug): StudySession's "Card N of total" can exceed total when "Still Learning" re-queues a card — acceptable. Owner add-card uses `getSession` for a UI-only gate (RLS enforces the real write) — acceptable.
- Build verified passing.
- Files: study-hub/flashcards/page.js, study-hub/flashcards/StudySession.js

### Phase 120 — Audit: progress page, cert pages, DomainTrend (#5–6) — Complete
- **Progress page (#5) — FIXED timezone inconsistency:** the daily-volume chart + day-streak bucketed answers by **UTC** date (`answered_at.slice(0,10)` / `toISOString`), while the `DailyStreak` overview component uses **local** date — so the two could disagree by a day for late-night studying. Progress now buckets by `toLocaleDateString('en-CA')` (local), matching DailyStreak. No crashes otherwise; charts and stat aggregation correct.
- **Cert pages (#6) — clean.** Predicted Score is rendered and correctly weighted (accuracy × official domain %, ≥5-seen domains only, strips the `N.N ` prefix to match `DOMAIN_WEIGHTS`). Reads rely on RLS for user-scoping (the app's established read pattern) — acceptable. `.eq('cert', CERT)` correctly excludes Mixed.
- **DomainTrend (#6) — clean.** Monday-of-week bucketing correct across month boundaries; local-time consistent.
- Remaining: flashcards, study mode, templates, labs, pause/resume, other API routes, then Life Hub.
- Build verified passing.
- Files: study-hub/progress/page.js

### Phase 119 — Audit: scoring engine, CLI engine, fillTemplate, generate-questions — Complete
Systematic bug audit of the core test-serving/grading path (list item 1–4):
- **`scoreAnswer.js` + `AnswerArea.js` (#1) — clean.** Verified the UI emits exactly the answer shapes the scorer expects for all 5 types (mc=letter, multi=letters[], ordering=items[] in user order, matching=`answer[i]`=def for `terms[i]`, cli=lines[]). Only benign edges (duplicate option strings, >6 options past `LETTERS`).
- **`iosCliEngine.js` (#2) — one noted edge bug, not fixed:** duplicate identical config goals (same cmd+mode across two interfaces) can never all satisfy because `hits.find(g.mode === mode)` returns the first (already-satisfied) hit, so `correct` stays false. Rare (1 CLI template); revisit if Generation Day emits such payloads. Fix would be to prefer the first *unsatisfied* hit.
- **`fillTemplate.js` (#3) — FIXED latent crash:** `sets.length` threw if `variable_sets` were `null`. Now `Array.isArray(...) ? ... : []`. DB currently has 0 null (5 empty `[]`, already handled) — defensive against future/manual rows.
- **`generate-questions` route (#4) — clean.** Spaced-rep multipliers, weighted distribution, and pool cycling correct; last-domain rounding can nudge domain sums over `count` but the serving loop caps at `count` (harmless); `sort(() => random-0.5)` is a biased-but-acceptable shuffle.
- Remaining audit list: progress page, cert pages/predicted score, flashcards, study mode, templates, labs, pause/resume, other API routes, then Life Hub.
- Build verified passing.
- Files: lib/fillTemplate.js

### Phase 118 — Test page bug audit: 3 fixes — Complete
- **Stale-closure in `useTimer` (real, important):** the interval effect had `[]` deps but called the `onExpire` from the first render, which captured the initial empty `answers`. A **timed-out Real Exam** therefore saved empty answers → 0% with no history. Fixed by storing the latest `onExpire` in a ref (`onExpireRef`) updated each render and calling `onExpireRef.current()` on expiry.
- **Array `user_answer` into a `text` column (real, latent→worsening):** `saveResults` stored `finalAnswers[i]` raw; for multi/ordering/matching/cli questions that value is an array, which makes PostgREST reject the **entire** `question_answers` batch insert — so a test containing any non-mc question saved no answer history at all. Fixed by `JSON.stringify`-ing array answers. (Pool currently has 1 each of multi/ordering/matching/cli; impact grows after Generation Day.)
- **`est.bg` → `verdict.bg` (real, minor visual):** the pass-likelihood card read `est.bg`, which `passEstimate` never returns, so its background tint was `undefined`. Now uses `verdict.bg`.
- **Pacing card gated to Real Exam mode:** was rendering on all modes (only `finalDuration`-gated), showing a misleading "real exam pace" verdict on practice/simulation results (which include reading/deliberation time). Now `mode === 'real'` only.
- Build verified passing.
- Files: study-hub/test/page.js

### Phase 117 — Fix: Real Exam crash (undefined templateBar) — Complete
- **Root cause found (parked bug):** `RealExam` (module-level component in `test/page.js`) referenced `templateBar` in its JSX, but `templateBar` is defined inside `TestPageInner`'s scope and was never passed to `RealExam` as a prop. Every Real Exam render threw `ReferenceError: templateBar is not defined` at runtime — invisible to the build (it's a valid identifier at compile time, only undefined at runtime).
- **Fix:** added `templateBar` to `RealExam`'s props and passed `templateBar={templateBar}` at the call site. Verified `isAnswered` (import) and `REAL_EXAM` (module const) are module-scoped and safe inside `RealExam`.
- Build verified passing.
- Files: study-hub/test/page.js
- **Parked bug resolved:** Real Exam crash. (Sidebar bottom cutoff still unconfirmed — needs a repro.)

### Phase 116 — S14 accessibility pass: shared modals — Complete
- **New `useEscapeKey(handler)` hook** (`src/lib/useEscapeKey.js`) centralizes Escape-to-close.
- Applied Escape-to-close + `role="dialog"`/`aria-modal`/`aria-label` + icon-button `aria-label`s across all **shared modal components**: LogConfirmModal, EditFoodModal, MealBuilderModal, SearchModal, BarcodeScannerModal, CheckInSheet, DailyLogReview (plus BookmarkModal + My Schedule from Phase 115). These are reused across the nutrition/hydration/check-in surfaces, so the fix propagates app-wide.
- Policy: Escape + aria everywhere; backdrop-click-close only where already present or clearly safe (not added to form-heavy modals, to avoid accidental data loss).
- **Still open:** page-embedded modals (settings confirms, templates delete confirm, test/workout/exercise/measurement/encyclopedia/supplement page modals) — next batch.
- Build verified passing.
- Files: lib/useEscapeKey.js (new) + the shared modal components above.

### Phase 115 — S14 polish (slice 2): modal accessibility — Complete
- **Escape-to-close + backdrop semantics on modals:** My Schedule DayDetail modal and the shared BookmarkModal now close on Escape; BookmarkModal also closes on backdrop click (with inner `stopPropagation`). Both got `role="dialog"` + `aria-modal="true"` + `aria-label`.
- **aria-labels on icon-only buttons:** My Schedule modal ✕ (Close), ✏️ (Edit {title}), × (Delete {title}) now have screen-reader labels.
- Bounded a11y slice; broader ARIA/keyboard coverage across the rest of the app remains part of open S14.
- Build verified passing.
- Files: life-hub/my-week/page.js, components/BookmarkModal.js

### Phase 114 — S14 polish (slice 1): shared EmptyState + streak milestones — Complete
- **Reusable `EmptyState` component** (icon + title + subtitle + optional CTA link, `compact` variant) for a consistent "feels finished" empty look. Applied to Study Hub results (📊 + Take a Test CTA), flagged (🚩), and bookmarks (unified the previously-bespoke block). Replaces bare one-line empty messages.
- **Streak milestones/personality (DailyStreak):** milestone banner celebrates 3/7/14/30/60/100/200/365-day streaks (gold, 🎉), and between milestones nudges toward the next one or reminds how many questions remain today to keep the streak alive.
- S14 is a multi-slice grab-bag; this is slice 1 (empty states + a milestone moment). Remaining S14 sub-areas (typography pass, card variety, theme presets, broader ARIA/keyboard a11y) still ⬜.
- Build verified passing.
- Files: components/EmptyState.js (new), components/DailyStreak.js, study-hub/results/page.js, study-hub/flagged/page.js, study-hub/bookmarks/page.js, CLAUDE.md

### Phase 113 — Schedule follow-ons: today's events on home + wraps — Complete
- **Life Hub home:** new "📅 Today's Schedule" card (below the status pills) lists today's events (recurring for the weekday + one-offs for the date) with category dot/emoji + time range, sorted by start time; links to My Schedule; hidden when empty. Fetches `schedule-events?month=` and filters client-side.
- **Weekly Wrap:** injects "NOTABLE EVENTS THIS WEEK" (one-off events dated in the week, weekday-labeled, category, titles in `<user_input>`) so the narrative can connect a busy social week to energy/nutrition patterns.
- **Monthly Wrap:** injects "NOTABLE EVENTS THIS MONTH" (one-off events dated in the month) alongside the existing schedule day-type summary.
- Build verified passing.
- Files: life-hub/page.js, api/life-hub/weekly-wrap/route.js, api/life-hub/monthly-wrap/route.js, CLAUDE.md

### Phase 112 — Evening wrap: readiness gate + refresh (schedule-aware) — Complete
- **Problem:** the evening wrap generated on first view after 6pm and cached write-once for the day. For an early bedtime with late events (e.g. bedtime 8pm + concert till 10pm), the notification fired ~7pm and, if opened, locked in a stale snapshot of an unfinished day; reopening at 11pm showed that same premature version.
- **Readiness gate (daily-brief route, evening POST):** first generation is held until `max(bedtime−60, last scheduled event's end today)` in the user's local timezone. Reads `schedule_events` (recurring for the weekday + one-offs on the date) for the last end time. Before that, POST returns `{ notReady, readyAt }` instead of generating — so a concert-till-10 day waits until 10 rather than snapshotting at 7. Only gates the FIRST generation; refresh/existing are never blocked.
- **Refresh:** evening card now has a `↻ Refresh` button that re-POSTs with `refresh: true` (bypasses the gate, overwrites the cached wrap). Life Hub home shows a "ready around HH:MM" placeholder when `notReady`.
- **Notification sync:** daily-push `evening_wrap` default time changed from `bedMin−60` to `max(bedMin−60, lastEventEndMin)` (last event end computed per-user in the main loop from `schedule_events`), so the reminder and the generation readiness stay in lockstep. **Edge Function code complete on disk; deploy pending (user action).**
- Build verified passing.
- Files: api/life-hub/daily-brief/route.js, life-hub/page.js, supabase/functions/daily-push/index.ts, CLAUDE.md

### Phase 111 — My Week → My Schedule: monthly calendar + timed events — Complete
- **Problem:** My Week was a routine template (day-type pills + meal/workout times + freeform "commitments" textarea). No way to say how long you're at work, or to add a concrete dated event like "Zach Bryan concert July 26, 5–10pm" with real start/end times the AI could reason about.
- **New model — two event kinds by recurrence:** `schedule_events` table. **Recurring weekly** blocks (work hours, standing commitments) attach to a weekday and repeat every week automatically — set once, no copy-forward. **One-off** events attach to a real date and never repeat. Each event has title, category (work/social/appointment/travel/other), start/end time, notes. CHECK constraint enforces `event_date` for 'once' and `day_of_week` for 'weekly'. RLS user-scoped.
- **Monthly calendar redesign:** page rebuilt as a Mon-first month grid (event dots + labels per day, day-type colored top border, today highlighted, prev/next month nav). Tap a day → DayDetail modal: timed events list with ＋Add (title/category chips/start-end/"Just this day" vs "Every {Weekday}"/notes/edit/delete) + the daily routine (day_type pills + meal/workout times, still stored in `my_week`, edited inline). Month-level notes via `schedule_notes` (scope month/week). Renamed tab to "My Schedule" (route path kept `/life-hub/my-week`).
- **AI wiring:** Daily Brief now injects TODAY'S PLANNED EVENTS (recurring for the weekday + one-offs for the date, with real start/end times to plan meals/workout/hydration around) and UPCOMING EVENTS (next 14 days) — all user text wrapped in `<user_input>`. Gives the brief month-ahead awareness the day-of-week model couldn't.
- **Plumbing:** new API routes `schedule-events` + `schedule-notes`; reset scope `schedule` (clears both tables) + Settings reset row; sidebar/goals-page labels updated to "My Schedule".
- Migration `schedule_events_and_notes` applied + verified (both tables rls_enabled). Build verified passing.
- Files: life-hub/my-week/page.js (rebuilt), api/life-hub/schedule-events/route.js (new), api/life-hub/schedule-notes/route.js (new), api/life-hub/daily-brief/route.js, api/reset/route.js, settings/page.js, components/LifeHubSidebar.js, life-hub/goals/page.js, CLAUDE.md

### Phase 110 — Settings notifications: remove duplicate brief-time entry — Complete
- **Problem:** the notifications tab asked for wake/bedtime AND showed a preview list of the three brief send times, while (since Phase 108) each brief also has its own time picker below — so brief times appeared/were-asked in two places, which read as double entry.
- **Fix:** kept wake/bedtime (renamed the card "Wake & Bedtime") since it anchors the DEFAULT time for all 10 notifications, but removed the redundant computed brief-times preview box. Reworded the copy to clarify wake/bedtime sets defaults you can override per-notification below.
- Files: settings/page.js, CLAUDE.md

### Phase 109 — Timezone auto-follow (travel) + timezone audit — Complete
- **Problem:** `profiles.timezone` (used by the daily-push Edge Function to fire notifications at local time) was only written when the user saved their schedule / a notification time — a stale snapshot that would NOT follow the user if they travelled to another state/country. Notifications would keep firing on the old timezone until a manual re-save.
- **Fix:** new app-wide `TimezoneSync.js` mounted in the root layout. On every app open it reads the device's current `Intl.DateTimeFormat().resolvedOptions().timeZone`, compares to the stored `profiles.timezone`, and updates only when they differ. So opening the app once after landing re-points all notifications to the new local time automatically.
- **Timezone audit (full codebase):**
  - **Client-side "today"/logging dates** (nutrition, water, results, streaks, etc.) use `toLocaleDateString('en-CA')` with NO explicit timeZone → device-local, already auto-follow travel. ✅
  - **Date-label displays** (my-week, workout history, weekly-wrap, day-hub, heart-rate 7-day) format a `YYYY-MM-DD` key via `T12:00:00Z` + `timeZone:'UTC'` — a deliberate noon-UTC trick that renders the same calendar-day label everywhere, timezone-independent by design. ✅
  - **Notifications (server)** — now auto-follow via TimezoneSync. ✅
  - **Google Health bucketing** (`googleHealth.js`/`.ts`, `health/sync`, `health/steps`, `manual-steps`) hardcodes `America/New_York` (`TZ`) to bucket steps/HR into hours. This is intentional (owner-recorded health data anchored to Eastern) and does NOT follow travel — a known, acceptable caveat for now; revisit if step/HR hour buckets ever look shifted while travelling.
- Build verified passing.
- Files: components/TimezoneSync.js (new), app/layout.js, CLAUDE.md

### Phase 108 — Notifications 2.0 (N1/N3/N4) + Study Hub Bottom Nav — Complete
- **N1 — Per-notification custom timing:** `notification_times JSONB` + `timezone TEXT` columns added to `profiles` (migration `notification_times_and_timezone`). Each notification in Settings → Notifications now shows a `<input type="time">` picker when enabled; custom time saved per-key to `notification_times`, empty resets to the derived default. Defaults computed client-side via `defaultTimeFor(item, wake, bed)` mirroring the Edge Function offsets (morning=wake, midday=wake+6h, evening=bed−1h, hydration=wake+6h, streak=bed−2h, supplement=wake+30, weigh-in=wake+15, measurement=wake+20, wrap=bed−90, workout=schedule-derived). Timezone captured via `Intl.DateTimeFormat().resolvedOptions().timeZone` on schedule save + any time save.
- **N3 — Per-notification explainers:** each row has an ⓘ button toggling a "how this works" panel describing the trigger, data used, and cadence (added `how` field to NOTIF_TYPES).
- **N4 — Rich, data-driven message content:** Edge Function `NOTIF_REGISTRY` builders compute progress-vs-pace and phrase concretely (hydration: "You're at X oz… ~Y oz by now — about Z oz to catch up"; study streak: "X/Y questions — Z more"; supplements: names untaken; weigh-in/measurement: "last logged N days ago"). Nudges return null (silent) when their condition isn't met.
- **Edge Function rewrite (`supabase/functions/daily-push/index.ts`):** timezone-aware (`localMinutesInTz`/`localDateInTz` via Intl — fixes the "fires at UTC" bug); per-type target time (`customTimes[key] ?? defaultTime`); collects all fired notifications in the current 30-min slot and applies **same-slot bundling** (1 → own push; ≥2 → one combined `🔔 N reminders` push) to avoid spam; `deliverPush`/`alreadySent`/`logSent` helpers; dedup via `push_notification_log` keyed on notification type + local date. **Code complete on disk; deploy to Supabase still pending (user action).**
- **Study Hub bottom nav:** new `StudyHubBottomNav.js` — mobile-only emoji tab bar (⊞ Home / 📝 Test / 🃏 Cards / 🔬 Labs / 📈 Progress) mirroring `LifeHubBottomNav`; carries the test-in-progress leave-guard modal; mounted in study-hub/layout.js with 72px bottom padding on mobile. `FloatingChat` bubble + panel lifted above the nav on mobile via `.fc-bubble`/`.fc-panel` media query.
- Build verified passing.
- Files: settings/page.js, supabase/functions/daily-push/index.ts, components/StudyHubBottomNav.js (new), app/study-hub/layout.js, components/FloatingChat.js, CLAUDE.md

### Phase 107 — S12: Notification Schedule UI + PWA Install Banner — Complete
- **Schedule card (Settings → Notifications):** wake time + bedtime pickers writing to goals_profiles (update if profile exists, else upsert); shows the computed send times live (Morning = wake, Midday = wake+6h, Evening = bedtime−1h) in 12-hour format. Fixes the NULL wake/bedtime problem that made notifications fire at default 4 AM / 6 PM EST — now settable outside the 5-step Goals Setup. fmt12/addMinutes helpers.
- **PWA install banner:** new `PwaInstallBanner.js` — captures `beforeinstallprompt`, shows a dismissible bottom banner ("Add to home screen for reliable notifications"); iOS Safari (no beforeinstallprompt) gets manual Share→Add instructions; once-dismissed persisted in localStorage; hidden when already standalone; mounted in life-hub layout.
- Build verified passing.
- Files: settings/page.js, components/PwaInstallBanner.js (new), life-hub/layout.js, CLAUDE.md
- Roadmap: S12 ✅

### Phase 106 — S13 (+ S11 note): Study Hub Motivation Layer — Complete
- **⚠️ S11 finding:** the Life Hub home restructure is LARGELY ALREADY BUILT (Recovery Score is already an SVG ring hero with tier label + component bars; Daily Brief is already a single tabbed Morning/Afternoon/Evening card; check-in+heatmap combined) — done in Phase 91/85, superseding the stale 2026-07-09 audit spec. Did NOT rebuild. Remaining S11 = optional zone-reorder/dedup (low value now) + Life Hub skeleton loader (follow-up).
- **Exam countdown (S13):** study-hub overview loads profiles.exam_dates; each cert card shows a 📅 countdown chip (red ≤14d, yellow ≤45d, green beyond, grey if past). daysUntil() helper.
- **Jump-back-in (S13):** loads most recent paused_tests row; shows a "↩ Jump back in" resume banner (cert + mode + answered/total) linking to ?resume=id, above Recommended Focus.
- **Skeleton loader:** replaced "Loading your data..." text with shimmer skeleton cards (banner + 3 cert cards + 4 stats + recent) matching final layout; sh-pulse keyframe + mobile reflow.
- Build verified passing.
- Files: study-hub/page.js, CLAUDE.md
- Roadmap: S13 ✅ (exam countdown + jump-back-in + skeleton; labs/flashcards resume optional add-on); S11 ✅ (already built; Life Hub skeleton is the only small remainder)

### Phase 105 — S4: Sub-Objective Coverage Engine — Complete
Fixes the "brand new questions on the real exam" gap by making generation span every official sub-objective.
- **`src/data/examObjectives.js` (new):** official sub-objective lists for all 3 current exams (CCNA 200-301 v1.1, N10-009, SY0-701), keyed cert→domain→[{id,title}]; `objectivesFor(cert, domain)`.
- **Migration:** `sub_objective TEXT` on question_templates.
- **Generator:** injects the domain's full sub-objective list marking which are already [covered] vs [NOT YET COVERED], instructs Claude to prioritize uncovered ones and TAG each template with its `sub_objective` id; insert validates the id against the domain's list.
- **Templates page:** per selected domain, a sub-objective coverage checklist (✓ covered / ○ uncovered, "N/total covered") so the owner sees exactly which objectives lack questions.
- Build verified passing. NOT executed (generation held).
- **Remaining Generation-Day machinery:** auto "fill gaps" sequential orchestrator (generate batches until targets/objectives met) + S1 flashcard decks; then the purge + regenerate. Sub-objective + weighted-target + type coverage all now VISIBLE for manual Generation Day.
- Files: data/examObjectives.js (new), api/generate-templates/route.js, study-hub/templates/page.js, CLAUDE.md + migration
- Roadmap: S4 ✅ (coverage engine complete; optional auto-orchestrator remains a nice-to-have)

### Phase 104 — S3: Generation Quality Engine (Fact-Check + Dedup + Difficulty Redefinition) — Complete
- **Fact-check verify pass:** after generation, a SECOND batched Claude call (SME persona) reviews every mc/multi question — is the marked answer definitively correct, is any distractor CO-EQUALLY correct (with explicit best-answer nuance so legit "pick the best" questions are NOT rejected), any factual error. Failures dropped before insert. Fail-open with a warning if the verify call errors. (PBQ/CLI correctness is structural — not sent to verify.)
- **Real Jaccard dedup:** tokenize stems (drop placeholders + short words), ≥0.55 overlap = duplicate; checked against the existing pool (ALL difficulties now, was single-difficulty) AND within the batch. Dropped before insert.
- **Difficulty redefinition:** difficultyGuide rewritten to the locked definition — hard = SAME voice/length/genre as medium, only nastier DISTRACTORS (no CySA+ drift). Medium = the real exam baseline.
- **Owner feedback:** route returns {generated, rejected, duplicates, warning}; templates page shows "Added N — X failed fact-check, Y duplicates dropped".
- **maxDuration=60** on the route (two sequential AI calls).
- Build verified passing. NOT executed (generation held until Generation Day) — logic verified by trace; gap #5 (best-answer) and gap #11 (timeout) addressed.
- Files: api/generate-templates/route.js, study-hub/templates/page.js, CLAUDE.md
- Roadmap: S3 ✅ (verify + dedup + difficulty). Remaining Generation-Day machinery: S4 examObjectives sub-objective coverage + fill-gaps orchestrator; S1 decks; then purge+regen.

### Phase 103 — S4/S5 (partial): Template Pool Control Panel — Complete
Owner tooling for Generation Day. Machinery built now; actual generation still held per user.
- **`/api/owner/delete-templates` (new):** owner-guarded HARD delete of question_templates by cert or 'all'; returns deleted count. Safe (verified: flagged_questions FK is SET NULL; answer history + topic_performance are snapshot/aggregate, unaffected).
- **Templates page — Question Types panel:** active counts per cert for mc/multi/ordering/matching/cli, red when a type has zero coverage (CLI shown CCNA-only).
- **Templates page — Coverage vs Target:** per-domain bars where the target is WEIGHTED by official domain % (targetFor = max(12, round(weight*1.2))) — heavier exam domains need more templates; green/yellow/red by fill. This is the "even/correct spacing" visibility the user asked for (weighted, not flat-even).
- **Danger Zone (owner):** delete-per-cert + delete-ALL buttons with a confirm modal showing the count; wired to loadCounts refresh.
- Build verified passing. Delete endpoint NOT executed (would wipe pool before Generation Day).
- **Still TODO for full S4/S5 + S3 (Generation Day machinery):** examObjectives.js sub-objective lists + sub_objective column + sub-objective coverage; S3 fact-check verify pass + Jaccard dedup in generate-templates; auto "fill gaps" sequential orchestrator; then the purge + regenerate.
- Files: api/owner/delete-templates/route.js (new), study-hub/templates/page.js, CLAUDE.md
- Roadmap: S5 delete tool ✅; S4 coverage dashboard ✅ (sub-objective tracking + fill-gaps orchestrator pending); S3 pending

### Phase 102 — S10: Real Exam Blend + Pacing (R7 + R3) — Complete
- **Difficulty blend:** generate-questions accepts `difficulties` array (falls back to single `difficulty` — backward compatible). Real Exam now requests `['medium','hard']` instead of hard-only → authentic level once the medium pool exists (graceful today: serves hard + medium seeds).
- **PBQ-first:** real mode sorts cli/ordering/matching questions to the front (real exams open with performance-based questions).
- **Mixed excludes CLI:** CLI is CCNA-specific, filtered out of Mixed-cert assembly (gap #14).
- **Pacing feedback (R3):** results screen shows avg time/question vs the real exam budget (minutes*60/questions per cert), color-coded (on pace / a bit slow / too slow), with a PBQ time-warning when the test contained performance-based questions. `finalDuration` frozen in saveResults.
- **Graceful degradation (gap #15):** blend is best-effort — generate-questions cycles the pool to fill the real count even when the pool is small; no crash. Auto-improves after Generation Day.
- Readiness signal = the S2 pass-likelihood estimate (already on results).
- Build verified passing. Regression: practice/simulation use single difficulty + personalize (unchanged); difficulties param backward-compatible (null → single-difficulty query).
- Files: api/generate-questions/route.js, study-hub/test/page.js, CLAUDE.md
- Roadmap: S10 ✅ — **Block A/B/C exam-realism track complete except Generation Day (S1 decks, S3 verify, S4 coverage, S5 purge+regen all deferred per user's generation hold)**

### Phase 101 — S9: CCNA CLI Mode Engine (Tier 1.5) — Complete
- **`src/lib/iosCliEngine.js` (new):** mode state machine (user_exec/priv_exec/global/interface/router/line/vlan config) + prompt rendering + IOS abbreviation expansion (PHRASE_RULES: en, conf t, int, no shut, ip add, etc.) + interface-name canonicalization (gi/g/gig→GigabitEthernet) + replay grading. `runCli(payload, lines)` returns transcript steps (prompt+error per line), current mode/prompt, satisfied goals, correct. Grades by mode-aware replay: config commands typed in the wrong mode are REJECTED with a real IOS-style error → skipping enable/conf t/interface fails the question → forces navigation practice. Does NOT simulate the network (documented).
- **UNIT-VERIFIED** before shipping: abbreviations correct=true, full-form correct=true, skip conf t → interface-from-priv errors + question fails, skip enable → fails, normalization expands + canonicalizes correctly.
- **scoreAnswer:** cli branch → runCli(...).correct; isAnswered = ≥1 non-empty line.
- **AnswerArea CliQuestion:** terminal transcript (dark, monospace, green-on-black), single input line where Enter runs the command and appends to transcript with evolving prompt; "Run line" + "Undo last" buttons; global 1-4/Enter shortcuts naturally bypassed (handler ignores INPUT); reveal shows goal-met + N/total commands + correct sequence + rationale.
- **fillTemplate:** fills {{placeholders}} inside type_payload.goal[].cmd + accept (so CLI questions can randomize IPs/interfaces).
- **test/page.js:** results helpers handle cli; snapshot + bookmark already carry type_payload + rationale (S8).
- **Bookmarks page:** CLI correct-command sequence + rationale shown.
- **Generator:** prompt documents cli schema (≤1 per batch, config-heavy CCNA domains, full navigation path as transition goals); insert maps cli type_payload.
- **1 seed template:** CCNA IP Connectivity — configure GigabitEthernet0/0 IP + no shutdown (randomized IP/mask via variable_sets).
- Build verified passing. Regression: mc/multi/ordering/matching unchanged; CLI input isolates its own Enter (no question-advance conflict).
- **Honest boundary (documented):** grades mode navigation + commands, not simulated device state; `show` output not reflective; edge-case abbreviations covered by per-goal `accept` escape hatch.
- Files: iosCliEngine.js (new), scoreAnswer.js, fillTemplate.js, components/study/AnswerArea.js, study-hub/test/page.js, study-hub/bookmarks/page.js, api/generate-templates/route.js, CLAUDE.md
- Roadmap: S9 ✅

### Phase 100 — S8: PBQ-lite (Ordering + Matching Question Types) — Complete
- **Migration:** `type_payload JSONB` + `rationale TEXT` on question_templates AND bookmarked_questions.
- **scoreAnswer/isAnswered:** ordering = user array === payload.items exactly; matching = answer[i] === defs[i] for all terms; isAnswered requires full/complete arrays.
- **AnswerArea:** OrderingQuestion (tap available item → appends to numbered sequence, tap numbered → removes; reveal marks each position ✓/✗ + shows correct order); MatchingQuestion (lettered definition legend + per-term A/B/C tap picker; reveal marks rows + shows correct def). Both render a shared `Rationale` block on reveal. Stable useMemo shuffle keyed on question identity. Fully tap-based (no drag) — mobile-friendly.
- **fillTemplate:** passes type_payload + rationale, fills {{placeholders}} inside items/terms/defs and rationale.
- **test/page.js:** keyboard number-keys gated to mc/multi only (ordering/matching use taps); snapshot + bookmark carry type_payload + rationale; results display helpers (fmtAnswer/correctDisplay/explForResult) handle ordering (→ join) + matching (term=def) + rationale.
- **Bookmarks:** route carries fields; page shows read-only correct-answer block (ordered list / term→def pairs) + rationale for PBQ types.
- **Generator:** prompt instructs ≤1 PBQ per batch (ordering payload.items in correct order / matching parallel terms+defs, both with rationale); insert maps type_payload + rationale + nulls correct_answer for PBQ.
- **2 seed templates:** Network+ ordering (CompTIA troubleshooting 7 steps), CCNA matching (OSI layer → PDU).
- Build verified passing. Regression: mc/multi unchanged; keyboard gated correctly; real-mode "must answer to advance" uses isAnswered (requires complete PBQ). 
- Files: scoreAnswer.js, fillTemplate.js, components/study/AnswerArea.js, study-hub/test/page.js, study-hub/bookmarks/page.js, api/bookmarks/route.js, api/generate-templates/route.js, CLAUDE.md + migration
- Roadmap: S8 ✅

### Phase 99 — S7: Multi-Select "Choose Two" Questions — Complete
- **Migration:** `question_type TEXT DEFAULT 'mc'` + `correct_answers TEXT[]` on question_templates AND bookmarked_questions; `correct_answer` made nullable (multi has no single answer).
- **scoreAnswer** multi branch active: exact-set match (all-or-nothing, matches CompTIA); **isAnswered** = non-empty array.
- **AnswerArea** MultiOptions branch: checkbox UI, "Select N — X of N chosen" hint, toggle in/out of array, reveal shows correct (green ✓) / wrong-picked (red ✗) / missed ("correct answer"); supports 5-6 options.
- **fillTemplate** passes question_type + correct_answers through.
- **test/page.js:** onChange handlers store value (array or letter); keyboard 1-4 toggles for multi; submit/advance gates use isAnswered; results list shows joined answers via fmtAnswer/correctDisplay/explForResult; wrong-answer snapshot carries question_type + correct_answers.
- **Bookmarks:** route + page carry and render multi (correctSet-based highlight, "N correct" hint).
- **Generator:** prompt instructs 1 multi per batch when natural (5-6 options, "(Choose two.)", all-or-nothing distractors); insert maps question_type + correct_answers.
- **1 hand-seeded multi template** (CCNA Network Access, medium — access port facts) for immediate testing.
- Build verified passing. Regression: legacy MC (question_type null→'mc') scores + renders unchanged across practice/sim/real/review; keyboard intact.
- Files: fillTemplate.js, scoreAnswer.js (branch already present), components/study/AnswerArea.js, study-hub/test/page.js, study-hub/bookmarks/page.js, api/bookmarks/route.js, api/generate-templates/route.js, CLAUDE.md + 2 migrations
- Roadmap: S7 ✅

### Phase 98 — S6: QuestionBody / scoreAnswer Refactor — Complete
- **`src/lib/scoreAnswer.js`** (new): `scoreAnswer(question, answer)` + `isAnswered(question, answer)` — central, type-dispatching. MC now; multi (exact-set/all-or-nothing) already stubbed; cli/ordering/matching add branches. Replaced all 8 question-level correctness comparisons in test/page.js (saveResults correct count + snapshot + topicMap; results correct/wrong/domain breakdown; results list coloring).
- **`src/components/study/AnswerArea.js`** (new): one component replacing all 4 inline option-render blocks (practice-reveal, simulation, real, results-review) via props `revealed` + `explanationScope`('all'|'answered'|'none') + `verboseMarks`. Dispatches on question_type.
- Real-mode Next/Submit gates now use `isAnswered()` (type-aware) instead of `=== undefined`.
- INVISIBLE refactor — behavior preserved exactly. Bonus: wrong-answer review now renders exhibits (previously omitted).
- Foundation for S7/S8/S9: a new question type = add a branch in scoreAnswer.js + AnswerArea.js, not touch 4 render paths + scoring separately.
- Build verified passing. Regression traced: practice/simulation/real/mixed/review/wrong-answer-review all route through AnswerArea; keyboard 1-4 selection intact; scoring identical for MC (answer === correct).
- Files: lib/scoreAnswer.js (new), components/study/AnswerArea.js (new), study-hub/test/page.js, CLAUDE.md
- Roadmap: S6 ✅

### Phase 97 — S2: Real Exam Mode Authenticity — Complete
- **Bug #1 FIXED:** Real Exam mode now forces ALL domains (passes `topics: []`) instead of leaking a prior domain selection — the "real" exam actually covers everything now.
- **Bug #2 FIXED:** Real Exam mode passes `personalize: false` to generate-questions → skips spaced-rep weak-domain multipliers → pure official domain weights. Authentic domain mix. (Route defaults personalize=true so practice/mixed/weakness unchanged — backward compatible.)
- **No going back (all certs):** RealExam component — removed Previous button, progress dots are read-only (past=green, current=blue, future=dim), must answer current question to advance (Next disabled until answered), "🔒 you can't return" note. Practice/Simulation keep free navigation.
- **Honest pass-likelihood estimate on results:** new `passEstimate()` + `PASS_THRESHOLD` — weighted accuracy by official domain %, vs pass threshold, green/yellow/red verdict (On track / Borderline / Not ready), low-confidence caveat when sample <25 or not all domains covered. Explicitly labeled an estimate, NOT a fake scaled score.
- Build verified passing. Regression: legacy MC scoring untouched; practice/simulation/mixed/resume paths unchanged (personalize default).
- Files: api/generate-questions/route.js, study-hub/test/page.js, CLAUDE.md
- Roadmap: S2 ✅

### Phase 96b — Question Realism Audit + Per-Cert Style Guides — Complete
**Audit findings (DB sample of 161 active templates):**
1. **Difficulty monoculture:** effectively ALL templates are 'hard' (1 medium = seeded exhibit). Real exams are mostly short/medium questions with a few hard ones — our all-hard pool makes practice feel like a different exam.
2. **Style mismatch (worst on Security+):** many templates are long multi-artifact forensic scenarios (registry dumps, hex payloads, DNS log excerpts) — that's CySA+ style. Real SY0-701 = 1-3 sentence scenario + "Which of the following BEST/MOST likely/FIRST" + acronym-dense options. Explains user's friend: "similar, but several questions felt brand new."
3. **Coverage breadth:** ~10 templates/domain vs dozens of sub-objectives per official domain — untested sub-objectives = "brand new" questions on the real exam.
4. **No multi-select:** real exams have "(Choose two)" — our schema is single-answer A-D only.
**Built this session:** per-cert REAL-EXAM STYLE guides injected into generate-templates prompt (Cisco short-stem/config-reading conventions for CCNA; CompTIA BEST/MOST/FIRST + job-role + acronym-option conventions for N+/Sec+; explicit "do NOT write CySA+-style forensics" for Sec+).
**Recommended next (not yet built):**
- Owner regenerates batches per domain (new style guide + exhibit support apply automatically); consider retiring the most CySA+-flavored Sec+ templates
- Generate MEDIUM batches per domain (pool is all-hard); consider Real Exam mode drawing mixed medium+hard instead of hard-only for realism
- Embed official sub-objective lists per domain in the generator prompt for systematic coverage (fills the "brand new question" gap)
- Multi-select "(Choose two)" support — schema change (correct_answers array) + test page checkbox UI — Future Features
- Files: api/generate-templates/route.js

### Phase 96 — Session 4: Exam Exhibits (Topology + CLI Output in Questions) — Complete
- **Migration:** `exhibit JSONB` added to `question_templates` AND `bookmarked_questions`
- **`fillTemplate()`** now fills {{placeholders}} inside exhibit config_text, node labels/sublabels, link labels; returns exhibit on the question object
- **New `src/components/QuestionExhibit.js`** — 📋 Exhibit section: topology diagram (LabTopology reuse) + green-on-black monospace CLI block; both horizontally scrollable for mobile
- **Rendered in all question surfaces:** test page (practice/simulation/results review), Study Mode, Bookmarks expanded view
- **Snapshots carry exhibits:** bookmark POST + bookmarked_questions column; wrong-answer question_snapshot includes exhibit (review sessions show it automatically); flag snapshot spreads whole q
- **Template generator prompt upgraded** — documents exhibit schema, instructs 2-3 exhibit questions per batch of 5 for topology-relevant domains (layout guidance, realistic IOS output, "must require reading the exhibit")
- **2 hand-seeded exhibit templates** inserted (CCNA IP Connectivity: administratively-down interface; CCNA Network Access: trunk allowed-vlan filtering) so exhibits appear in practice immediately
- **Owner action:** generate fresh template batches per cert/domain to grow the exhibit pool
- Build verified passing
- Files: fillTemplate.js, QuestionExhibit.js (new), test/page.js, study/page.js, bookmarks/page.js, api/bookmarks/route.js, api/generate-templates/route.js + DB migration

### Phase 95 — Session 3: Study Hub Mobile Text Pass — Complete
- **Test page config:** difficulty selector stacks vertically on mobile (was 3-across unwrapped flex = tiny text); Save/Flag buttons bumped 11px→12px with bigger touch targets (6px 10px padding)
- **Cert Guide:** cert cards (3-col), overlap summary (3-col), study-once list (2-col) all reflow to 1 col on mobile
- **Progress:** 5-col stat row → 2-col on mobile
- **Results:** 3-col summary → 1-col on mobile
- **Flashcards:** 3-col cert deck grid → 1-col on mobile
- **Bookmarks:** header rows wrap instead of squeezing; question preview gets min-width so it drops to its own line on phones
- **Reference page verified fine** (tables already scroll in their own container)
- **Both sidebars verified already using 100dvh + touch scrolling** (old cutoff bug fix already in place)
- **New hard rule added to CLAUDE.md UI checklist:** no font below 12px on mobile; question/answer body text ≥15px
- Build verified passing
- Files: test/page.js, cert-guide/page.js, progress/page.js, results/page.js, flashcards/page.js, bookmarks/page.js, CLAUDE.md

### Phase 94 — Session 2: Nutrition Consolidation — Complete
- **add-food page is now THE canonical add surface** — 4 tabs: ⭐ Favorites | 🔍 Search | ✏️ Manual | 📷 Photo; accepts `?tab=` URL param
- **New `src/components/nutrition/ManualFoodForm.js`** — extracted from log-manual page; embedded as the Manual tab; sessionStorage AI-prefill preserved; toast success/error handling
- **AI estimate "Edit Details" now opens the Manual tab inline** (no page hop)
- **"Enter food manually" buttons switch to the Manual tab** instead of navigating
- **`AddFoodModal.js` DELETED** (~1000 lines of orphaned code); import + logModal state removed from nutrition page; CLAUDE.md parallel sync tables updated
- **log-manual/page.js → thin redirect** to add-food?slot=X&tab=manual (old links keep working)
- **Water page:** "🔍 Search & log →" link in the Log a Drink header deep-links to add-food?slot=drink (Favorites opens on Drinks sub-tab automatically)
- **Favorites fetch failure now shows "Couldn't load — tap to retry"** instead of silently showing an empty list
- Build verified passing
- Files: ManualFoodForm.js (new), add-food/page.js, log-manual/page.js (rewritten), nutrition/page.js, water/page.js, AddFoodModal.js (deleted), CLAUDE.md tables

### Phase 93 — Session 1: Trust & Feedback Quick Wins — Complete
- **Toast system:** new `src/components/Toast.js` (showToast helper + component), mounted in both hub layouts; success/error variants
- **Silent food-log data loss FIXED:** add-food `logEntry()` now checks res.ok — on failure shows error toast and stays on page (selection intact); on success shows "Logged to [slot]" toast and router.push home; network errors show "food was NOT logged"
- **📷 Photo tab ported into add-food page** — full flow from orphaned AddFoodModal (take/upload → resize → AI analysis → confidence card → per-item Log via LogConfirmModal → hint re-analysis); photo food logging reachable for the first time
- **favTab precedence fixed:** drink/snack slots force their sub-tab over saved localStorage tab
- **router.push everywhere:** nutrition page Add buttons (×3), add-food Back + manual links (×3), DailyLogReview Fix-something, measurements new-goal — no more full page reloads
- **Stretch guided session:** starts UNCHECKED (tap = done, per user request); per-stretch WHY callout in expanded view; collapsible 💡 education banner per context (pre=dynamic warm-up physiology, post=static recovery, bedtime=parasympathetic); expand button now labeled "How? ▼"
- **Native dialogs replaced:** alert() → error toast in test (weak domains), flashcards (generate fail), workout setup, workout page regenerate; window.confirm → styled Stay/Leave modal in StudyHubSidebar
- **DST date fix:** life-hub home dateStr() uses setDate + toLocaleDateString('en-CA') (was ms-subtraction, off-by-one on DST days)
- NOTE: sidebar already had 100dvh + touch scrolling — the old cutoff bug appears fixed; still awaiting user confirmation
- Build verified passing (npm run build)
- Files: Toast.js (new), both hub layouts, add-food/page.js, nutrition/page.js, DailyLogReview.js, measurements/page.js, life-hub/page.js, stretches/page.js, test/page.js, flashcards/page.js, workouts/setup/page.js, workouts/page.js, StudyHubSidebar.js

### Phase 91 — Home Page UX + Day Hub Stretch Improvements — Complete
- **Why:** Multiple UX pain points found from usage: check-in card was buried below section summary cards; afternoon mood/energy wasn't visible anywhere on home page; kcal on home page went stale when navigating away and back; Day Hub stretch lists had no WHY descriptions and didn't use adjacent-day workout context; bedtime phase showed no stretch suggestions at all
- **Check-in card moved:** Now appears directly below the Daily Brief (before Zone 3 section cards) so it's the first interactive element after reading your brief
- **Morning/Afternoon tabs on check-in:** Added `checkinTab` + `afternoonCheckin` state; after `load()` extracts today's entry, if `afternoon_energy` or `afternoon_mood` is set, `setAfternoonCheckin(...)` populates it; Afternoon tab appears conditionally; shows read-only energy/mood grid + note in yellow (#f59e0b) theme matching the afternoon check-in bottom sheet
- **kcal stale fix:** Added `visibilitychange` useEffect that re-fetches today's `food_log_entries` calories when the user returns to the Life Hub tab; updates `sectionData.todayKcal` without re-fetching everything else
- **Day Hub — adjacent day muscles:** Added parallel fetch for tomorrow's day-hub in `load()`; computes `tomorrowBodyParts` set; pre-workout stretch list now uses `[...todayBodyParts, ...tomorrowBodyParts]` so upcoming muscles are included; rest-day cardio mapped via `todayBodyParts.add('cardio')` so `getRecommendedStretches()` handles it
- **Day Hub — sore spots fetch:** Added Supabase client import + sore spots query from `daily_checkins` in `load()`; passed into bedtime stretch computation and shown in a context note ("Targeting sore spots: …")
- **Day Hub — WHY descriptions:** All three stretch lists (pre/post/bedtime) now render as proper cards with `s.why` below each stretch name instead of plain text chips
- **Day Hub — bedtime recommendations:** Previously bedtime phase showed only the description + start button with no suggested stretches; now shows up to 5 static stretches targeting today's muscles + sore spots with full WHY text
- **What to test:** (1) Complete afternoon check-in from bottom sheet, then open Life Hub — Afternoon tab should appear on check-in card with correct energy/mood; (2) Log food, navigate away, come back — kcal pill should show the latest total without a full page reload; (3) Day Hub on a training day — pre-workout stretches should mention tomorrow's muscles if tomorrow is also a training day; (4) Day Hub bedtime phase — stretch recommendations should appear with WHY text; (5) Rest day — bedtime should recommend stretches if cardio is planned

### Build Fix — Turbopack Parse Error + Middleware Deprecation — Complete
- **Problem:** `src/app/life-hub/page.js` had a stale duplicate IIFE opener (`{recoveryScore && (() => {`) at line 494 that was never closed, causing Turbopack to report "Unterminated regexp literal" at end-of-file
- **Fix:** Removed the orphaned 2-line duplicate block (comment + IIFE opener); the real block immediately below it was the correct one
- **Also:** Renamed `src/middleware.js` → `src/proxy.js` and updated export from `middleware` to `proxy` to fix Next.js 16 deprecation warning

### Phase 90 — Alert System Fixes (Override Labels, Micro Overlap, Protein Brief) — Complete

- **Workout session override label:** Built `overrideInfoMap` alongside `overrideMap` in `log/page.js`; attaches `overrideInfo: { original, reason }` to each exercise object; renders green "↩ swapped · [reason]" chip in the exercise header alongside the existing `+ ADDED` badge
- **6-nutrient snapshot row removed:** The always-visible Phase 87 chip row was redundant with the now-active Phase 79 "Today's Micro Snapshot" awareness card (which covers all 6 of those nutrients plus 4 more with richer callouts). Removed the chip row — the awareness card is now the single micro surface on the nutrition page
- **Protein miss streak in daily brief:** Added `proteinMissDays` count to `daily-brief/route.js` — fires into Claude context when ≥70% of logged days in last 7 are below protein target; phrased as "Mention this naturally in the brief" so Claude weaves it in without mechanical repetition; threshold requires ≥3 days logged to fire

### Phase 89 — Micro Awareness Card Re-Enable + Meal Insight Pairing + Daily Brief Gaps — Complete

- **Micro awareness card re-enabled:** Removed `false &&` guard at `nutrition/page.js` line 743 — the fully-implemented Phase 79 card now renders on the food log tab when entries exist; shows red/orange/purple warning callouts (sodium over, low after 3pm, absent 3+ days) and green "working for you" highlights
- **Age-adjusted note:** Added "Targets adjusted for your age & sex" label to the card header when `microTargets` is available (i.e. goals profile has age + sex set) — makes the personalization visible to the user
- **Meal insight nutrient pairing rules:** Extended the Haiku system prompt in `meal-insight/route.js` with 5 pairing rules (iron+coffee absorption block, vitamin C doubles iron, sodium draws water, calcium needs D, zinc+fiber conflict, omega-3 anti-inflammatory) — Claude mentions one when relevant to logged foods
- **Daily Brief micro gap detection:** Added 15th parallel query to `daily-brief/route.js` morning path — fetches last 3 days of `food_log_entries` micro columns (vitamin_d_mcg, iron_mg, omega3_g, magnesium_mg, calcium_mg, vitamin_c_mg); computes which nutrients summed to zero all 3 days; injects `MICRO GAPS (absent 3+ days)` line into Claude context when gaps exist
- **Moved "Age-Specific Framing Copy" from Future Features** to the CONFIRMED BUILT table (the remaining nutrition-page sub-item is now done); item 1 in Goals & Body Setup fully complete

### Phase 88 — Workout Day Hub Full Wiring (6a–6f) — Complete

- **6a (DB migration):** Added `context TEXT CHECK IN ('pre_workout','post_workout','bedtime','standalone')` column to `stretch_logs` — enables exact phase completion detection without time-of-day heuristics
- **6b (plan page dates):** Each day card on My Workout Plan now shows the actual calendar date (e.g. "Monday · Jul 7") next to the day-of-week select; computed from current week's Monday + day index offset
- **6c (Day Hub):** Already fully built — 4-phase journey (Pre-Stretch → Workout → Post-Stretch → Bedtime), phase completion dots, prev session hints, AI coaching card with unread badge, adjacent day nav, rest day variant
- **6d (stretch logging flow):** Rewrote `/life-hub/workouts/stretches/page.js` to support dual mode — Reference mode (no context param = existing browse/filter UI) and Session mode (`?context=pre_workout|post_workout|bedtime` from Day Hub = tap-to-check stretches with sticky "Log Session →" button that POSTs to `/api/workouts/stretch-log` with context + stretch_ids + duration, then returns to `?from=` Day Hub URL); updated all 3 Day Hub "Start X Stretches" links to use `/stretches?context=...&from=/life-hub/workouts/day/${dayIndex}`; wrapped in Suspense for useSearchParams
- **6e (coaching unread badge):** Already built in Day Hub — `coaching_feedback_read_at` column exists, unread badge fires when response is ready but unread, marks read on expand
- **6f (history links):** Already built — history page is week-grouped with "View Day →" links to Day Hub for each session

### Phase 87 — Nutrition 6-Nutrient Snapshot Row (5d) — Complete

- **6 nutrient chips above food log**: Fiber, Iron, Calcium, Vit D, Potassium, Sodium shown as a horizontally scrollable row immediately above the meal slot log (only when `entries.length > 0`)
- **Each chip**: nutrient label, % of DV as a large number, 3px color-coded progress bar
- **Color logic**: green ≥70%, yellow 30–70%, red <30% for all except Sodium; Sodium is inverted (green = low intake, red = over-limit)
- **Personalized DV**: uses `calcMicroTargets(age, sex)` when goals loaded; falls back to hardcoded FDA defaults (fiber 28g, iron 18mg, calcium 1000mg, vit D 20mcg, potassium 4700mg, sodium 2300mg)
- **Horizontally scrollable**: `overflowX: auto`, `scrollbarWidth: none`, `WebkitOverflowScrolling: touch`; each chip `flexShrink: 0` so they never wrap

### Phase 86 — Exercise Modal: Sticky Chat + Collapsible Instructions (5c) — Complete

- **Sticky chat input**: modal restructured to `display: flex; flex-direction: column` — scrollable content area (`flex: 1; overflowY: auto`) above a pinned chat input footer (`flexShrink: 0`); chat is always visible without scrolling regardless of instruction length
- **Collapsible instructions**: "Instructions (N steps)" is now a tap-to-toggle button with ▲/▼ indicator; collapsed by default on mobile (`isMobile` state from `window.innerWidth <= 768`), expanded by default on desktop
- **Mobile bottom sheet**: on mobile the modal slides up from the bottom (`alignItems: flex-end`, `borderRadius: 16px 16px 0 0`, `maxHeight: 92dvh`); image reduced to 160px height to leave more room for content
- **Chat messages moved into scroll area**: messages render in the scrollable section above the sticky input so they're visible as the conversation grows
- `isMobile` + `stepsOpen` state added; `useEffect` with resize listener for responsive updates

### Phase 85 — Study Hub Overview Redesign (5b) — Complete

- **Recommended action moved to top**: worst weak topic shown as the first card below the header — `cert color left border`, cert label + topic name + accuracy % + questions seen; "Practice Now →" button links to `/study-hub/test`
- **Cert cards upgraded**: each card now shows accuracy % (large), predicted exam score chip (weighted formula from domain weights, same as cert detail pages), weak topic count chip, and domains covered count (e.g., "4/6 domains")
- **Predicted score formula**: covers domains with ≥3 questions seen; `sum(weight × accuracy) / sum(weight) × 100`; shown as `~72% predicted` chip in appropriate color (green/yellow/red)
- **Mobile cert card layout**: score area stays prominent; `sh-cert-bar` and `sh-cert-pred` chips hidden on mobile to keep cards compact; card inner uses `flex-direction: row` so cert label + score scan left-to-right
- **Stats row**: labels shortened ("Questions" / "Streak") to fit 2-col mobile grid without overflow
- **DailyStreak moved below stats**: was above cert cards; now below stats so the action cards are seen first
- **Recent tests**: date shortened to `MMM D`, cert displayed in section color

### Phase 84 — Rating Button Tap Targets (5a) — Complete

- **CheckInSheet.js**: Energy + Mood 1–5 buttons — removed unreadable 9px sublabels from inside buttons; replaced with a live label line above each row (right-aligned, shows "tap to rate" until selection, then shows label in selection color e.g. "Energized"); button padding increased to `12px` + `minHeight: 52px` for reliable ≥44px tap targets; emoji scaled to 18px
- **PostWorkoutModal (log/page.js)**: Same pattern applied to Difficulty + Energy rows; added distinct emoji per difficulty level (🌿😌💪🔥💀); section header shortened to "Energy During Workout" to fit on one line
- Both components now show the selected label prominently above the row rather than tiny text crowded inside each button

### Phase 83 — Mobile Bottom Tab Bar for Life Hub (4b) — Complete

- New `src/components/LifeHubBottomNav.js` — fixed bottom nav with 5 tabs: Home (purple), Goals (teal), Health (green), Nutrition (orange), Workouts (blue)
- Only visible on mobile (`display: none` by default; `display: flex` at ≤768px via CSS class)
- Active tab gets its section color + `2px solid` top border indicator; inactive tabs use `var(--text-secondary)`
- `usePathname()` drives active state — exact match for `/life-hub`, prefix match for all sections; Goals match covers `/life-hub/goals/*`, Health covers water page too (sidebar groups it there)
- `padding-bottom: env(safe-area-inset-bottom)` handles iPhone home indicator
- Layout updated: `LifeHubBottomNav` mounted in `life-hub/layout.js`; `.life-hub-main` gets `padding-bottom: 72px` on mobile so content never hides under nav

### Phase 82 — Breadcrumbs on All Life Hub Sub-Pages (4a) — Complete

- Added `← Life Hub` / `← Parent` breadcrumb links above every Life Hub sub-page H1 (consistent style: `color: var(--text-secondary)`, `fontSize: 13px`, `display: inline-block`, `marginBottom: 8px`)
- Pages updated (15 total): `health/page.js`, `health/heart-rate/page.js`, `health/sleep/page.js`, `health/steps/page.js`, `health/water/page.js`, `my-week/page.js`, `monthly-wrap/page.js`, `weekly-wrap/page.js`, `nutrition/page.js`, `nutrition/encyclopedia/page.js`, `workouts/page.js`, `workouts/exercises/page.js`, plus previously done `goals/page.js`, `goals/measurements/page.js`, `goals/supplements/page.js`
- Added `import Link from 'next/link'` to 6 files that were missing it: `water/page.js`, `my-week/page.js`, `monthly-wrap/page.js`, `encyclopedia/page.js`, `workouts/exercises/page.js`, `weekly-wrap/page.js`
- Steps page uses fragment wrapper since `Header` component returned a single root div; weekly-wrap breadcrumb inserted above the prev/next nav row

### Phase 81 — Life Hub Home Redesign (3a/3b/3c) — Complete

- **3a (SVG ring):** Recovery Score replaced the `42px` plain number with an `80px` SVG donut ring — `r=40`, circumference=251.33, `strokeDashoffset` animates from 0–251 based on score; score and `/100` text embedded in SVG; mini bar chart hidden on mobile via `.lh-recovery-bars` CSS class
- **3b (tabbed brief):** Three stacked Daily Brief cards replaced with a single card that has ☀️ Morning / 🌤️ Afternoon / 🌙 Evening tabs; Afternoon tab only visible when a brief exists; Evening tab only visible after 6pm or when brief exists; active tab underlined in section color; dot indicator when a brief is ready; `activeBrief` state with `resolvedKey` fallback guards tab switching
- **3c (zone reorder):** Recovery Score now renders immediately after Zone 1 status pills; Daily Brief tabbed card renders below Recovery Score; Zone 3 section cards and Check-In remain below; page reads top-to-bottom: Status → Recovery → Brief → Sections → Check-In
- **Mobile fix:** Check-in two-column layout (form + heatmap) stacks to single column via `.lh-checkin-cols` CSS class + `@media (max-width: 768px)` in page style block

### Phase 80 — Mobile UI Fixes — Complete

- **Bug 1 (sidebar cutoff):** Both `LifeHubSidebar.js` and `StudyHubSidebar.js` changed from `minHeight: 100vh` to `height: 100dvh` so sidebar fills exact visible viewport height on mobile; added `overflowY: 'auto'` + `WebkitOverflowScrolling: 'touch'`; mobile overlay divs also changed to `100dvh`
- **Bug 2 (Real Exam crash):** Empty question pool guard added in `test/page.js` — throws descriptive error before attempting to render `questions[0]` when template pool is empty
- **2c (Cert Guide tabs):** Tab container now has `overflowX: 'auto'` + `WebkitOverflowScrolling: 'touch'` + `scrollbarWidth: 'none'`; each tab has `whiteSpace: 'nowrap'` + `flexShrink: 0` and reduced padding
- **2a (Test page header):** Mobile header splits into two rows — Row 1 has cert label + 💬 chat button + ⏸ pause button; Row 2 has template bar + scrollable progress dots; desktop layout unchanged
- **2b (ChatPanel bottom sheet):** On mobile ChatPanel renders as `position: fixed` bottom sheet (60vh, slide-up animation, backdrop, ✕ close button) triggered by 💬 button; desktop still shows 320px side panel
- **2d (Study Hub grid):** Cert cards grid `repeat(3,1fr)` → `1fr` on mobile via CSS class; stats row `repeat(4,1fr)` → `repeat(2,1fr)` on mobile
- **2e (Settings tabs):** Tab bar now `overflowX: 'auto'` + `scrollbarWidth: 'none'`; each tab has `minWidth: max-content` + `whiteSpace: 'nowrap'` + `flexShrink: 0`

### Phase Z — Photo-Based Food Logging — Complete

- New API route `src/app/api/nutrition/ai-photo-log/route.js` — `getUser()` + `is_disabled` check; 10/hr rate limit; accepts `image_base64` + `media_type` + optional `description`; calls claude-sonnet-4-6 with vision; returns `{ status, confidence, confidence_note, retake_reason, items[] }`; image never stored
- Client-side image resizer (`resizeImage()`) in `AddFoodModal.js` — Canvas API, max 800px, outputs JPEG at 85% quality; runs before upload to keep payloads under ~600KB
- New 📷 Photo tab in `AddFoodModal.js` — 4 states: idle (Take Photo / Upload buttons), uploading (thumbnail + spinner text), result (photo thumbnail + confidence chip + item cards + Re-analyze hint field), error (message + Try Again)
- Confidence chip colors: green (high) / yellow (medium) / red (low); `confidence_note` shown as explanation sentence
- Each result item has a "+ Log this" button → flows into existing `LogConfirmModal` via `confirmOtherType = 'photo'`
- Re-analyze field shown when confidence is medium or low — user can type a description hint and re-submit the same photo
- "← Try a different photo" button resets state
- `handleConfirmOtherLog` extended with `photo` branch (logs directly, no save-to-library)
- `src/lib/rateLimit.js` updated with `'nutrition/ai-photo-log': 10`
- Server-side guards: 2MB base64 payload cap + magic byte validation (JPEG/PNG/WebP/GIF signatures checked before sending to Anthropic); client-supplied `media_type` is validated but not trusted alone

### Phase Y — Coach Memory Edge Function Upgrade — Complete

**What was built:**
- Added `getMonday()` helper to `supabase/functions/generate-coach-memory/index.ts` for Deno-compatible week start computation
- Added `my_week` query for current week's schedule — injects day type + workout times as `WEEKLY SCHEDULE:` block in Haiku prompt when rows exist
- Added `daily_briefs` query (last 30 days, up to 60 rows) — keyword-counts 8 topics (protein, sleep debt, sleep score, hydration, streak, recovery, fatigue, calorie); topics with ≥4 mentions injected as `RECURRING COACHING THEMES:` counts (not raw text — token-efficient); Haiku instructed to write a dedicated observation when a topic appears
- `my_week.commitments` field selected but not injected into prompt (user free text — excluded per security rule)
- Deployed as version 3

### Phase X — DV% Display Next to Nutrient Values — Complete

**What was built:**
- Added `DV` to import in `src/app/life-hub/nutrition/page.js`
- Added inline `% DV` in faint text next to each micronutrient value in the viewEntry food detail modal — only shown when `DV[k] != null` and value > 0; capped at 999%
- `NutrientBars` component already displayed `totalPct%` — no change needed there
- Food modal components (AddFoodModal, SearchModal, EditFoodModal) handle nutrient entry forms (input side) not read-only display, so no DV% needed there

### Phase U — Workout Auto-Progression — Complete

**What was built:**
- Auto-progression logic in `src/app/life-hub/workouts/page.js` `load()` — queries last 20 workout sessions' working sets, groups by exercise, detects when user hit ≥ top of rep range in 2+ of last 3 sessions
- "Ready to Progress" card rendered on My Workout Plan page (below Progression Notes) listing qualifying exercises with current weight, rep context, and suggested +5 lb bump
- Card hidden when no exercises qualify; footnote explains the progressive overload principle

### Phase W — Goal Velocity Card — Complete

**What was built:**
- Goal Velocity card on Goals page — queries last 28 days of `body_measurements`, computes actual lb/week change, shows on-track status (green/yellow), lbs remaining to goal, and ETA at current pace
- Hidden when fewer than 2 measurements exist or no target weight set

### Phase V — Food Logging Streak — Complete

**What was built:**
- Streak computed in Nutrition page `load()` from `food_log_entries` created_at over last 60 days
- 🔥 N-day streak chip shown in page header when streak > 0; hidden when no consecutive days logged

### Phase T — Sleep Debt Stat Card — Complete

**What was built:**
- Added `computeSleepDebt()` to `/life-hub/health/sleep/page.js` — queries last 7 days of `health_sleep_sessions` (sums stages JSONB, computes deficit vs `goals_profiles.sleep_hours` target, default 8h), falls back to `daily_checkins.sleep_hours` when no watch data
- Added Sleep Debt card below stage summary cards — color-coded (green <1hr, yellow 1–3hrs, red 3+hrs), includes InfoChip, shows "(based on self-reported sleep)" footnote when using checkin fallback, hidden entirely when no data available

### Phase P — Evening Brief + daily_briefs Schema Migration — Complete

**DB Migration (run in Supabase SQL editor — MCP tool lacked permission):**
```sql
ALTER TABLE daily_briefs ADD COLUMN IF NOT EXISTS window TEXT DEFAULT 'morning';
UPDATE daily_briefs SET window = 'morning' WHERE window IS NULL;
ALTER TABLE daily_briefs DROP CONSTRAINT IF EXISTS daily_briefs_user_id_date_key;
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_user_id_date_window_key UNIQUE (user_id, date, window);
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_window_check CHECK (window IN ('morning', 'afternoon', 'evening'));
```

- `src/app/api/life-hub/daily-brief/route.js` — GET: accepts `?window=` param (validated against `['morning','afternoon','evening']`, default `'morning'`), includes `window` in the `.eq()` query. POST: reads `window` from JSON body (default `'morning'`), routes to separate rate-limit key per window (`life-hub/daily-brief-evening` etc.), handles evening window with a dedicated today-data path (food log totals, steps, water, workout, check-in, sleep score → past-tense 3–4 sentence summary, max_tokens 250). All upserts now include `window` and use `onConflict: 'user_id,date,window'`. `VALID_WINDOWS` constant validates all window inputs.
- `src/app/api/checkin/insight/route.js` — after generating check-in insight, upserts `brief_text` into `daily_briefs` with `window: 'afternoon'` as a side effect. No new AI call — the check-in insight IS the afternoon brief.
- `src/app/life-hub/page.js` — brief state changed from single `brief` to `briefs: { morning, afternoon, evening }` object. `briefExpanded` is now per-window. Loading logic fetches all three windows in sequence; evening only fetches/generates after 6pm (client-side hour check). JSX: single brief card replaced with mapped `BRIEF_CONFIG` array (morning=purple, afternoon=yellow #f59e0b, evening=indigo #818cf8); each card collapsible; afternoon shows only if text exists; evening shows if text exists OR currentHour >= 18; morning always shows.

### Phase S2 — Notification Preferences + Per-User Timing — Complete

- DB: `notification_preferences` JSONB column added to `profiles` (default: briefs ON, nudges OFF); migration applied
- pg_cron: removed 3 fixed-time jobs; added `daily-push-check` running every 30 minutes (`*/30 * * * *`)
- `supabase/functions/daily-push/index.ts` (rewritten): per-user window computation from `goals_profiles.wake_time` + `bedtime` (morning=wake_time, midday=wake_time+6h, evening=bedtime−1h; fallbacks 08:00/23:00); checks `notification_preferences` before each send; 10 notification types each with unique window key for dedup; nudge condition checks: hydration (water_logs vs goal), study streak (question_answers count vs daily_goal), workout (my_week lookup + workout_logs check), supplement (stack timing + supplement_logs), weigh-in (body_measurements last date), body measurement (last non-weight measurement), wrap ready (Saturday weekly + 1st-of-month monthly); each user can receive multiple pushes per window (brief + nudge = separate window keys); per-user errors isolated with try/catch
- `src/app/settings/page.js`: new `🔔 Notifications` tab added between Account and Study tabs; `NOTIF_TYPES` constant defines 2 groups (Daily Briefs + Smart Nudges) with 10 items; push enable/disable card moved from Account tab to Notifications tab; preference toggles (pill-style) shown only when subscribed; `handleTogglePref()` immediately PATCHes `profiles.notification_preferences` on each flip; `prefsSaving` indicator; wake_time/bedtime context note shown when subscribed

### Phase S — Push Notifications + Callout Card Removal — Complete

- DB: `push_subscriptions` table (user_id, endpoint, p256dh, auth_key, user_agent; UNIQUE on user_id+endpoint; RLS: user manages own) + `push_notification_log` table (user_id, sent_date TEXT, `"window"` TEXT quoted, title, body, delivered BOOLEAN; UNIQUE on user_id+sent_date+window; RLS: user SELECT only) — both created via Supabase MCP
- `src/app/api/push/subscribe/route.js` (new): POST upserts to `push_subscriptions` (onConflict: user_id,endpoint); DELETE removes by user_id+endpoint; `getUser()` on both; no AI, no is_disabled
- `public/sw.js`: appended `push` event handler (shows notification via `self.registration.showNotification`) + `notificationclick` handler (focuses existing window or opens new one to `event.notification.data.url`)
- `src/app/settings/page.js`: added `🔔 Notifications` card to Account tab — checks `Notification.permission` on mount, shows Enable/Disable/Blocked states; enable calls `requestPermission()` + `pushManager.subscribe()` + POST to subscribe route; disable calls DELETE + `pushManager.unsubscribe()`; VAPID public key from `NEXT_PUBLIC_VAPID_PUBLIC_KEY`
- `supabase/functions/daily-push/index.ts` (new): Deno Edge Function; `verify_jwt: false`; determines window from UTC hour (12=morning, 17=midday, 23=evening); loads all push_subscriptions via service role; checks `push_notification_log` dedup before each send; builds VAPID JWT using Web Crypto; sends push via fetch to each endpoint; handles 410/404 (expired — deletes subscription); logs result to `push_notification_log`
- pg_cron: 3 jobs added — `daily-push-morning` (0 12 UTC), `daily-push-midday` (0 17 UTC), `daily-push-evening` (0 23 UTC) — all use `net.http_post` with no Authorization header (verify_jwt: false)
- **VAPID keys generated:** public key stored as `NEXT_PUBLIC_VAPID_PUBLIC_KEY` in Vercel; private key as `VAPID_PRIVATE_KEY` in Vercel + Supabase Edge Function secrets; subject as `VAPID_SUBJECT`; keys never committed to code
- **Callout cards removed (6 total):**
  - Micronutrient Daily Awareness card — `src/app/life-hub/nutrition/page.js` (suppressed with `false &&`)
  - Post-workout meal window banner — `src/app/life-hub/nutrition/page.js` (block removed)
  - Pre-workout meal reminder banner — `src/app/life-hub/nutrition/page.js` (block removed)
  - Low Energy Today fatigue signal — `src/app/life-hub/workouts/page.js` (block removed)
  - Hydration warning banner — `src/app/life-hub/workouts/log/page.js` (state + JSX removed)
  - Drink timing callout text — `src/app/life-hub/health/water/page.js` (callout message removed; chart kept)

### Phase R — Workout Day Hub — Complete

- **DB migrations:** `stretch_logs.context TEXT CHECK IN ('pre_workout','post_workout','bedtime','standalone')`; `workout_logs.coaching_feedback_read_at TIMESTAMPTZ`
- `src/app/api/workouts/day-hub/route.js` (new): GET `?date=YYYY-MM-DD` — validates date regex, returns `plan_day`, `workout_log`, `workout_sets`, `stretch_logs` (with context), `prev_session` (last same-day-label working sets for hints); `getUser()` only
- `src/app/api/workouts/stretch-log/route.js`: added `context` field to POST insert; validated against `VALID_CONTEXTS` list before insert
- `src/app/life-hub/workouts/day/[dayIndex]/page.js` (new): 4-phase journey (Pre-Stretch → Workout → Post-Stretch → Bedtime); rest day mode; prev session weight hints per exercise; coach feedback card with unread badge + marks read on expand; read-only for past dates; adjacent day prev/next nav; `?date=` param for historical deep links from history page
- `src/app/life-hub/workouts/page.js`: weekly completion bar (X/Y workouts); day cards now show "Open →" link to Day Hub (by sorted dow index); stretching link updated to `/life-hub/workouts/stretches`
- `src/app/life-hub/workouts/history/page.js`: rewritten — week-grouped format (8 weeks/page, Load More); PR section removed; each session row shows "View Day →" linking to Day Hub read-only mode
- `src/app/life-hub/workouts/exercises/page.js`: PR chip in detail modal — `fetchPR(exerciseName)` queries `workout_log_sets` for max working weight; shows "No sets logged yet" when empty
- `src/app/life-hub/workouts/stretches/page.js` (new): moved from `stretching/library/page.js`
- `src/app/life-hub/workouts/stretching/page.js`: deleted (superseded by Day Hub phases)
- `src/components/LifeHubSidebar.js`: removed "Stretching & Mobility" nav item; renamed "Stretch Library" → "Stretch Reference" at new `/life-hub/workouts/stretches` URL

### Phase Q — My Week (Unified Weekly Planning Hub) — Complete

- `src/app/api/life-hub/my-week/route.js` (new): GET `?week=YYYY-MM-DD` returns all rows for that week_start; POST `{ week, day }` upserts one day row (validates day_of_week 0–6, day_type against 4 valid values), syncs day_type back to `goals_profiles.weekly_schedule`; `getMonday()` UTC-safe
- `src/app/life-hub/my-week/page.js` (new): Mon–Sun collapsible day cards; day type pills (active_work=green, desk_work=blue, day_off=purple, travel=orange); expanded detail: meal times (breakfast/lunch/dinner/snacks), workout time+duration, commitments textarea, notes textarea; auto-saves on blur per field via POST; week nav prev/next; "Copy from last week" prefills all fields from prior week's saved data; today highlighted in purple with TODAY badge; quick summary (workout time + breakfast) visible in collapsed state
- `src/components/LifeHubSidebar.js`: "My Week" added under Overview (between Dashboard and Weekly Wrap); "Meal Plan" removed from Nutrition dropdown; `overviewActive` now includes `/life-hub/my-week`
- `src/app/life-hub/goals/page.js`: Weekly Schedule inline edit card replaced with a link card pointing to `/life-hub/my-week`; `scheduleEdit`, `scheduleValue`, `scheduleSaving` state removed; `handleScheduleSave` removed; `GoalsSchedulePicker` component removed
- `src/app/life-hub/nutrition/meal-plan/page.js`: deleted (meal plan UI retired; DB tables and API routes preserved)
- `src/app/api/life-hub/daily-brief/route.js`: `scheduleContext` block now reads `my_week` for today first (falls back to `goals_profiles.weekly_schedule`); injects meal times, workout time, commitments, day_notes into Claude prompt; supplement timing alignment: when `workout_time` is set, computes pre-workout time (−45min) and injects pre-workout supplement timing note
- `src/app/api/life-hub/monthly-wrap/route.js`: fetches `my_week` rows for the month; `scheduleMonthlyContext` uses actual per-day counts from `my_week` when available, falls back to `goals_profiles.weekly_schedule`
- `src/app/api/workouts/generate-plan/route.js`: `async` IIFE reads `my_week` for current week; injects per-day schedule into workout plan prompt; falls back to `goals_profiles.weekly_schedule`
- DB: `my_week` table created with RLS via Supabase MCP tool

### Phase L — Weekly Wrap Page — Complete

- `src/app/api/life-hub/weekly-wrap/route.js` (new): GET returns list of past `week_start` dates or single wrap; POST validates Monday + completed week, gathers 9 tables (checkins, workouts, measurements, goals, water, food, sleep sessions, HR daily, steps hourly), computes 11 summary stats, calls `claude-sonnet-4-6` (max_tokens 350) with required "Next week:" paragraph, upserts to `weekly_wraps`; blocks current week with 400 + `next_monday`; `getUser()` + `is_disabled` check; free text wrapped in `<user_input>` tags
- `src/app/life-hub/weekly-wrap/page.js` (new): prev/next week nav chips, history sidebar (past wrap buttons), "Week in progress" block for current week, AI narrative split into main paragraph + highlighted "Next week:" action block, stat grid (workouts/energy/mood/weight/calories/water/sleep/steps/HR/protein), Generate button for past weeks with no wrap
- `src/components/LifeHubSidebar.js`: added "Weekly Wrap" navLink under Overview section (above Monthly Wrap); `overviewActive` now includes `/life-hub/weekly-wrap`
- DB: `weekly_wraps` table already existed from this session (migration applied earlier)

### Phase N — Background Health Sync Edge Function — Complete

- `supabase/functions/background-health-sync/googleHealth.ts` (new): Deno/TypeScript port of `src/lib/googleHealth.js`; `process.env.X` → `Deno.env.get('X')!`; all 6 exports preserved (`estDateStr`, `getEstHour`, `refreshTokenIfNeeded`, `fetchDataType`, `computeSleepMetrics`, `computeSleepScore`)
- `supabase/functions/background-health-sync/index.ts` (new): service-role Supabase client; queries all `google_health_tokens` rows; processes users **sequentially** with per-user try/catch (isolates failures); full sync logic ported from `POST /api/health/sync/route.js` (steps, intraday HR, 5-min HR, resting HR, HRV, sleep); updates `last_synced_at` after each successful user; returns `{ ok, synced, failed, errors, ts }`
- Deployed to Supabase Edge Functions with `verify_jwt: false` (required for pg_cron — no JWT available)
- pg_cron job added: `cron.schedule('background-health-sync', '0 */2 * * *', ...)` — runs every 2 hours; uses `net.http_post` to call Edge Function URL; schedule ID 2
- **Reminder:** `GOOGLE_HEALTH_CLIENT_ID` and `GOOGLE_HEALTH_CLIENT_SECRET` must be added to Supabase Edge Function secrets (separate from Vercel env vars) for the sync to work

### Phase 80 — Item 22: ℹ️ InfoChip Touchpoints — Complete

- `src/components/InfoChip.js` (new): reusable grey chip component; toggles inline expansion on tap; orange when active; `text` prop rendered in a warm callout box; `label` defaults to "ℹ️"; CSS variables for theme compatibility; works inline next to any label
- 11 touchpoints added across 8 files:
  - `src/app/life-hub/health/sleep/page.js` — Sleep Score (ScoreRing) + Sleep Efficiency % label
  - `src/app/life-hub/health/heart-rate/page.js` — Resting HR + HRV (RMSSD) stat cards
  - `src/app/life-hub/page.js` — Recovery Score subtitle label
  - `src/app/life-hub/goals/measurements/page.js` — Body Composition Signal card header + Navy BF% badge on each history entry
  - `src/app/life-hub/workouts/stretching/page.js` — Dynamic vs Static session type toggle area + Static Stretches section header in standalone mode (before-bed tip)
  - `src/app/life-hub/nutrition/page.js` — "Maintenance (TDEE)" row label
  - `src/app/life-hub/workouts/log/page.js` — "❤️ Heart Rate Zones" heading on workout completion screen

### Phase 79 — Item 21: Micronutrient Daily Awareness — Complete

- `src/app/life-hub/nutrition/page.js` — added `prevDaysEntries` state (yesterday + day-before entries); load() fetches a 3rd day in parallel; unified "🧬 Today's Micro Snapshot" card renders between TDEE card and Food Log tab; two zones: warnings (red/orange/purple) + "✅ Working for you today" (green); warning triggers: over 150% DV (red), under 20% DV after 3pm (orange), absent 3+ consecutive days (purple); good trigger: 70–150% DV shows top 2 by coverage with what the nutrient is actively doing for the body; all copy is static and specific per nutrient (10 micros covered); DVs from `calcMicroTargets(age, sex)` with hardcoded fallbacks; card hidden when nothing to show

### Phase 78 — Item 20: Stretch System Overhaul — Complete

- `src/data/stretches.js` — added `ideal_timing` field to all 38 stretches (`'pre_workout'` / `'post_workout_or_bed'` / `'anytime'`); added `why` field (2–3 sentences per stretch: what muscle/tissue, why it gets tight, consequence if untreated); added `SORE_SPOT_TO_MUSCLE_GROUP` export map (`shoulder→Shoulders`, `hip→Hips`, etc.); updated `getRecommendedStretches()` to use the map for proper group name matching; added `getTimingLabel(ideal_timing)` export returning human-readable guidance
- `src/app/life-hub/workouts/stretching/page.js` — `StretchCard` updated: timing label line below stretch name; "Why?" toggle button reveals `stretch.why` in a purple callout; injury-aware copy block above instructions when `soreSpots.includes(stretch.muscle_group)` ("Your [X] is sore — still do this stretch, but don't push past a 4/10 sensation..."); all `StretchCard` usages now pass `soreSpots` prop
- `src/app/life-hub/workouts/page.js` — imports `getRecommendedStretches`, `getTimingLabel`, `BODY_PART_TO_STRETCH_GROUPS`; fetches `sore_spots` from `daily_checkins` on load; computes `todayBodyParts` from today's plan `day_label`; computes `todayStretches` (top 3 dynamic + top 2 static); renders "🧘 Stretches for Today" card below progression notes — shows stretch chips with timing labels, duration, and "Open →" link to stretching page
- `supabase/functions/generate-coach-memory/index.ts` — added stretch-sleep correlation computation: builds `stretchDates` Set from `stretch_logs`; for each `health_sleep_sessions` row checks if the prior date had a stretch session; computes `avgSleepWithStretch` vs `avgSleepWithoutStretch` (both require ≥3 data points); injects `STRETCH-SLEEP CORRELATION` line into the Haiku data summary so the AI can write a `sleep` category observation when the correlation is notable

### Phase 77 — Feature D + Feature E: Workout Suggestions + Keep Talking — Complete

- DB: `workout_session_overrides` table — `user_id`, `date`, `original_exercise`, `override_exercise`, `reason`, `applied_at`; RLS user-scoped
- `src/app/api/checkin/chat/route.js` (new): POST Keep Talking multi-turn; Haiku; rate-limited 24 turns/day (`checkin-chat-YYYY-MM-DD`); receives frozen `contextSnapshot` from client + `messages[]`; returns `{ message, proposed_actions[] }`; note/context protected by system prompt injection; no DB re-fetch
- `src/components/CheckInSheet.js` updated: after insight displays, shows "💬 Keep Talking" button instead of 5s auto-close; tapping expands to inline chat UI (bubble layout, turn counter, 8-turn max client-enforced); each AI reply may include new `proposed_actions` merged into localStorage `workout_suggestions_${today}`; `contextSnapshotRef` frozen on first save — all chat turns reuse the same snapshot
- `src/app/life-hub/workouts/page.js` updated: reads `workout_suggestions_${today}` from localStorage on load; reads `workout_session_overrides` from DB for already-applied overrides; today's card highlighted with orange border; Suggestions button with orange dot badge appears when pending swaps exist; Suggestions bottom-sheet shows swap cards (original → replacement, reason, Apply/Skip); Apply writes to `workout_session_overrides` + updates `appliedOverrides` state; applied overrides render inline as strikethrough → orange replacement + "Modified" chip
- `src/app/life-hub/workouts/log/page.js` updated: on fresh start (not resume), queries `workout_session_overrides` for today and substitutes exercise names before building the set list — the saved plan is never modified

### Phase 76 — Item 18 + Feature B: Real-Time Check-In Intelligence — Complete

- DB: `afternoon_energy`, `afternoon_mood`, `afternoon_note` columns added to `daily_checkins`; `wake_time` TIME, `bedtime` TIME columns added to `goals_profiles`
- `src/app/api/checkin/insight/route.js` (new): POST, Haiku, rate-limited 2/day (`checkin-insight-YYYY-MM-DD`); saves check-in to `daily_checkins` (morning or afternoon fields); `SORE_CONFLICT_MAP` checks today's planned exercises for conflicts with sore spots; `coach_memory_context` received from client (context snapshot — NOT re-fetched); user note wrapped in `<user_input>` tags; returns `{ insight: "2 sentences", proposed_actions: [{ type, from_exercise, to_exercise, reason }] }`
- `src/components/CheckInSheet.js` (new): bottom-sheet with morning (#f59e0b) and afternoon (#a78bfa) accent colors; energy 1–5 + mood 1–5 raters with emoji/label chips; note textarea; `extractSoreSpots(note)` keyword matcher; on save: 8 parallel Supabase queries assemble context (sleep, yesterday workout, food, water, steps, active plan, 7-day energy history, coach memory); calls `/api/checkin/insight`; shows AI insight for 5s then auto-closes; calls `onInsight(proposed_actions, sore_spots)` callback
- `src/components/LifeHubClientShell.js` updated: fetches `goals_profiles.wake_time` on mount; morning window = within 60min of wake_time (default 7am); afternoon window = wake_time + 7 hours; 30s delay before showing; `hasShownRef` (ref not state — persists across Life Hub navigation); localStorage gate keys `checkin_morning_YYYY-MM-DD` / `checkin_afternoon_YYYY-MM-DD`; dynamically imports CheckInSheet
- `src/app/life-hub/goals/setup/page.js` Step 1: added Wake up + Bedtime `<input type="time">` fields; defaults 07:00/23:00; loaded from profile + saved with upsert

### Phase 75 — Item 17: Persistent Coach Memory — Complete

- DB: `coach_memory` table — `user_id`, `category` (nutrition/sleep/workout/physical/lifestyle/goal_progress), `observation`, `confidence` (1–5), `data_points`, `first_seen_at`, `last_confirmed_at`, `is_active`; RLS: SELECT for own rows only; INSERT/UPDATE service-role only (Edge Function)
- `supabase/functions/generate-coach-memory/index.ts` (new): Deno Edge Function; fetches 90 days of data across 9 tables per user (food_log_entries, daily_checkins, workout_logs, health_sleep_sessions, body_measurements, supplement_stack, stretch_logs, water_logs, goals_profiles); aggregates key stats; one Haiku call with balance instruction (for every negative pattern, find a positive formula); upserts: matching category+prefix → bump confidence+data_points; new → insert; stale (>60 days) → mark is_active=false
- `src/lib/coachMemory.js` (new): `getCoachMemoryContext(supabase, userId)` — fetches top 8 active observations ordered by confidence; returns formatted block or empty string (no overhead when table is empty)
- Injected `getCoachMemoryContext` into 5 routes: `daily-brief/route.js`, `workouts/coaching-response/route.js`, `workouts/exercise-chat/route.js`, `nutrition/meal-insight/route.js` (Phase G's `checkin/insight` will be injected when built)

### Phase 74 — Feature 15: Workout Logger UX Improvements — Complete

- `src/app/life-hub/workouts/log/page.js` — two UX fixes:
  - **Auto-scroll after set completion:** `setRowRefs` Map (keyed `${exIdx}-${setIdx}`) tracks each set row DOM node via ref callback. `userInteractedRef` guards against firing on initial render. After marking a set complete, `toggleComplete` computes the next incomplete set (same exercise first, then next exercise) and calls `scrollIntoView({ behavior: 'smooth', block: 'center' })` after a 50ms delay (allows React to re-render first).
  - **Mid-workout FAB:** Purple `+` circle (zIndex 98, below rest timer bar at 99 and finish bar at 100) fixed bottom-right. Hidden when rest timer is active. Taps open a bottom-sheet picker (grouped by muscle group, same EX_GROUPS as plan page). `addMidWorkoutExercise()` appends to `exercises` state with `added_mid_workout: true` flag; shows a "+ ADDED" purple chip on the exercise card header. Exercise library loaded lazily on mount from Supabase.

### Phase 73 — Feature 16: AI Post-Workout Coaching Response — Complete

- `src/app/api/workouts/coaching-response/route.js` (new): POST, Haiku, rate-limited 1/day via `api_rate_limits` key `coaching-response-YYYY-MM-DD`. Accepts workout stats + context (difficulty, energy, HR zones, pre-workout nutrition, water, morning energy, back-to-back days, workouts this week). If `data_completeness_pct < 60`, instructs Haiku to caveat nutrition observations with "based on what you logged". User note wrapped in `<user_input>` tags. Returns `{ coaching: "2–4 sentences" }`.
- `src/app/life-hub/workouts/log/page.js` — after saving the workout log, fires async coaching fetch (8s timeout, fail silently). Gathers context in parallel: water logs, today's check-in energy, yesterday's workout (back-to-back flag), this week's workout count, today's food entries, calorie target. Shows coaching card above the stats grid on the completion screen — orange left border, 🤖 Coach header, "Analyzing your workout..." loading state while in-flight. Disappears silently if API fails or rate-limited.

### Phase 72 — Item 19: Work/Life Schedule Context — Complete

- DB: `alter table goals_profiles add column if not exists weekly_schedule jsonb;` — stores `{ mon: 'active_work'|'desk_work'|'day_off'|'travel', ... }` per-day
- `src/app/life-hub/goals/setup/page.js` — added `weeklySchedule` state + `WeeklySchedulePicker` component in Step 3 (after sleep hours); saves to `goals_profiles.weekly_schedule` on finish
- `src/app/life-hub/goals/page.js` — added "Weekly Schedule" read-only card with pill grid + Edit → inline picker + Save/Cancel (PATCHes only `weekly_schedule` column)
- `src/app/api/life-hub/daily-brief/route.js` — injects `scheduleContext` (today's type + full week summary); null-safe; filtered via `.filter(Boolean)`
- `src/app/api/life-hub/monthly-wrap/route.js` — injects `scheduleMonthlyContext` (active/desk/off day counts per week); null-safe
- `src/app/api/workouts/generate-plan/route.js` — added `weekly_schedule` to goals_profiles select; injects schedule block into `bodyContext` noting active work days and placement advice for harder sessions

### Phase 71 — Feature 14: Morning Log Review Pop-Up — Complete

- `src/components/nutrition/DailyLogReview.js` (new): client component, fires 5am–noon once per day via `localStorage` key `log_review_YYYY-MM-DD` (keyed to yesterday's date). Fetches yesterday's food log; three states: Normal (≥3 entries, ≥1000 cal) / Sparse / Empty. Renders as a slide-up bottom sheet (fixed overlay, borderRadius 16px top, slide-up animation). Normal: shows top-3 entries + kcal total + "✓ Looks good" / "✏️ Fix something". Sparse: "Yesterday looked light" + 3 dismissal options. Empty: "Nothing logged" + backfill / intentional / skip. "Fix something" / backfill buttons navigate to `/life-hub/nutrition?editDate=YYYY-MM-DD` and set the localStorage flag before navigating.
- `src/components/LifeHubClientShell.js` (new): thin `'use client'` wrapper that dynamically imports `DailyLogReview` (SSR disabled). Mounted in Life Hub layout.
- `src/app/life-hub/layout.js` — imports and renders `LifeHubClientShell` so the popup fires on every Life Hub page in the morning window.
- `src/app/life-hub/nutrition/page.js` — added `useSearchParams` + Suspense wrapper (project pattern). Reads `?editDate=` on mount: if set and not today, fetches that date's entries, sets `viewingDate`, writes sessionStorage JSON, auto-enters editing mode. The `NutritionPage` default export wraps `NutritionPageInner` in `<Suspense>`.

### Phase 70 — Feature 13: Retroactive Log Editing — Complete

- `viewingDate` state (null = today) added to nutrition page
- 7-day date picker chips in food log header: Today / Yesterday / Mon / Tue... up to 6 days back; tapping switches the log view for that date (no editing required); chips are locked while in editing mode
- Selecting a past date calls `loadDateEntries(date)` — fetches `GET /api/nutrition/log?date=YYYY-MM-DD`, replaces entries state
- "✏️ Edit Log" now calls `startEditing(viewingDate)` — accepts optional date so past-day edits start in the correct context
- `startEditing()` updated: stores `{ since, date }` JSON in sessionStorage instead of bare ISO string
- sessionStorage restore in `load()` updated: `JSON.parse()` extracts `since` + `date`, restores `viewingDate` correctly after navigation round-trip
- Bottom bar label: shows "Editing: [Day, Date]" when `viewingDate !== null` instead of session count
- Cancel button: calls `returnToToday()` if `viewingDate` was set (navigates back to today's log)
- `handleFinishEditing()`: calls `returnToToday()` after Done if past-date editing, passes `is_retroactive: true` + `days_ago: N` to meal-insight API
- `+ Add` and empty-slot dashed buttons include `?date=${viewingDate}` in the add-food URL when viewing a past date
- add-food page: reads `?date=` param, injects into log POST payload (`date: dateParam`)
- "Copy from yesterday" button hidden when `viewingDate !== null`
- TDEE calibration card hidden when `viewingDate !== null`

### Phase 69 — Feature 12: Food Log Editing Mode + Session-Scoped Meal Insight — Complete

Two-state nutrition page: read-only dashboard (default) vs editing mode with AI session analysis.

**`src/app/life-hub/nutrition/page.js`:**
- New state: `isEditing`, `sessionEntries`, `insightToast`, `insightLoading`
- `startEditing()`: writes `nutrition_editing_since` ISO timestamp to sessionStorage, resets session state
- `handleFinishEditing()`: clears sessionStorage key, exits editing mode, posts session foods to meal-insight API, shows toast on success
- `handleAddEntry()` upgraded: tracks new entry in `sessionEntries` when `isEditing`
- `handleRemoveEntry()` upgraded: removes from `sessionEntries` too
- Load function: on mount, checks `nutrition_editing_since` in sessionStorage — if present, restores editing mode and populates `sessionEntries` with entries created after that timestamp (survives add-food navigation round-trips)
- "✏️ Edit Log" button added to food log header (orange border, hidden when already editing)
- "Cancel" clears sessionStorage + resets, "Done" fires insight + clears
- Add button (slot header), delete × button, and empty-slot dashed button all hidden in read-only mode
- Fixed bottom bar (zIndex 100): shows session count + Cancel + Done; shows "Analyzing…" while Haiku runs
- Insight toast (zIndex 101): appears above bottom bar, 🤖 header, orange border, dismissable
- Root div gets `paddingBottom: 80px` when editing to prevent content under the fixed bar
- Removed duplicate `viewEntry` modal that existed at both line ~311 and ~797 — kept the first (zIndex 1200), removed the second (zIndex 1000)

**`src/app/api/nutrition/meal-insight/route.js`:** (new file)
- Haiku model, max_tokens 150, rate-limited 6/day via `api_rate_limits`
- `getUser()` + `is_disabled` check
- Accepts: `session_foods`, `slots_touched`, `backfill_minutes_max`, `is_catchup`, `day_totals`, `calorie_target`, `protein_target`, `current_time`
- Detects catch-up logging (backfill > 30 min) and annotates prompt
- Returns: `{ insight: "2-sentence string" }` — first sentence: specific observation; second: actionable suggestion for rest of day

### Phase 68 — Dead Data Audit Fixes — Complete
Seven inputs that were collected but never used downstream wired up in the same session.

**daily-brief/route.js:**
- `mood_level` — was fetched from DB but silently discarded. Now calculates `avgMood` (7-day rolling average) and `lowMoodStreak` (consecutive low-mood days ≤2) and injects both into the brief context. System prompt now has explicit mood rules.
- `post_workout_difficulty/energy/note/hr_zones` — post-workout check-in data was in `workout_logs` but never fetched for the brief. Now fetches `yesterdayWorkout` and injects difficulty, energy, free-text note, and HR zone breakdown (fat_burn/cardio/hard/peak minutes) into the brief context.
- Hydration line upgraded: was just `48oz water`. Now shows `48oz / 80oz goal — 32oz short` so Claude can comment meaningfully on hydration shortfalls vs a blank number.
- `dietary_preferences` — collected in goals_profiles step 3 but never sent to Claude in the brief. Now injected into `personalContext` with instruction to factor into nutrition commentary.
- `calorie_history_note` — user's lived calorie experience (e.g. "I've always had to eat less than TDEE formulas say"). Now injected as ground truth that overrides formula estimates.

**monthly-wrap/route.js:**
- `primary_motivations`, `biggest_obstacles`, `why_goals`, `dietary_preferences` — none of these were in the goals_profiles SELECT query. Now fetched and injected as a PERSONAL CONTEXT block in the wrap narrative. Claude uses them to write a wrap that reflects what this user actually cares about.
- `sleep_hours` (goal target) — fetched but never compared to actual. Now part of personalContextLines for sleep framing.
- `protein_g` per day — food_log aggregation only tracked calories. Now also tracks protein and computes `avgProtein` for the wrap stats.

**workouts/setup/page.js:**
- `workout_days`, `has_pullup_bar`, `has_ab_roller`, `cardio_options`, `dumbbell_pairs` — these 5 fields were collected in the 7-step onboarding but never saved to `workout_profiles`. A "Regenerate Plan" feature could never have reconstructed the user's setup. Fixed by adding all 5 to `profileData` in `handleFinish()`.
- DB migration applied to `workout_profiles` adding the 5 missing columns.

### Security headers — Complete
- `next.config.mjs`: Added HTTP security headers applied to all routes — `X-Frame-Options: DENY` (clickjacking protection), `X-Content-Type-Options: nosniff` (MIME sniffing prevention), `Referrer-Policy: strict-origin-when-cross-origin`, `X-DNS-Prefetch-Control: on`, `Permissions-Policy` (disables camera/mic/geolocation/FLoC), `Strict-Transport-Security` with 2-year max-age + preload (forces HTTPS on all future visits)

### Measurements page redesign — Complete
- `measurements/page.js`: Split single form into two separate sections — "⚖️ Log Weight" (inline row with date + weight field + Save Weight button) and "📏 Log Measurements" (date + 8 tape measurement fields + Save Measurements button), each with its own saving state and messages; removed rolling average from weight chart (now shows raw dots + line only); added "📐 Measurement Trends" chart below weight chart — field selector pill buttons (Waist/Hips/Chest/Neck/Left Arm/Right Arm/Left Thigh/Right Thigh), SVG line chart filtered to non-null entries for selected field, start/end date + value labels, total delta shown in color (down=good for waist/hips, up=good for arms/thighs); fixed `interpretBodyComp` to search history for most-recent-non-null per field independently using `getMostRecentPair(history, field)` instead of comparing hist[0] vs hist[1] directly — fixes signal analysis when weight and tape measurements are logged on different days

### Supplement nutrient entry upgraded to structured chip picker — Complete
- `supplements/page.js`: Replaced freetext nutrient rows (nutrient name + amount + unit dropdown) with chip picker pattern matching EditFoodModal — `NUTRIENT_GROUPS` and `ALL_MICRO_META` constants at module level; `SupplementForm` now accepts `activeNutrients` (Set), `nutrientValues` (object key→string), `showPicker` props; picker panel shows Minerals (blue) / Vitamins (purple) / Other (green) chips; nutrient cards on stack display human-readable labels (`meta.label: val + meta.unit`); nutrients stored as `{ "vitamin_d_mcg": 20 }` numeric format instead of `{ "Vitamin D": "20 mcg" }` text format; `handleAiFill` maps AI response to structured keys; `EditModal` initializes from structured keys; `loadStack` simplified (no longer needs `nutrients_list` translation)
- `encyclopedia/route.js`: Added `STRUCTURED_NUTRIENT_KEYS` Set; supplement aggregation loop checks if key is in the set and val is a number (new format → use directly) before falling back to `matchSuppToNutrient` + `parseSuppAmount` for legacy text format

### Fix — SearchModal manual entry upgraded to chip picker UI — Complete
- `SearchModal.js`: Replaced flat list of all micro fields with EditFoodModal-style chip picker UI — macros shown in 2-col grid, micronutrients added on demand via group picker (Minerals/Vitamins/Other), % DV toggle, per-field remove button, AI Fill button in button bar; added `manualCategory` state for category chip picker; `handleManualMicroFill` replaces the old `handleMicroFill` call for manual mode; `EMPTY_MANUAL`, `NUTRIENT_GROUPS`, `ALL_MICRO_META` constants added at module level

### Fix — Add Supplement form converted to modal overlay — Complete
- `supplements/page.js`: Inline add form was an in-page div with a blue border that visually cut through supplement cards below it; converted to `position: fixed` overlay modal matching the Edit modal pattern

### Fix — Edit Favorite category not saving — Complete
- `my-foods/route.js` PUT handler was missing `is_drink`, `is_ingredient`, `is_snack` fields in the update object; category changes were silently ignored on save

---

## Remaining Build Phases — Complete Sequence

**This is the canonical build order. Every phase must be built in this sequence. Do not reorder without reading the dependency map.**

### Final Design Decisions (locked — do not re-litigate)
| Decision | Choice |
|----------|--------|
| Three-brief UI on Life Hub home | All three shown as separate collapsible cards (morning/afternoon/evening); most recent expanded by default |
| Goals 2.0 | Parked — do not build; Goal Velocity uses current goals_profiles data as-is |
| My Week scope | Replaces both Meal Plan page AND weekly_schedule UI on Goals; all AI routes that read weekly_schedule updated to read from my_week (with fallback to goals_profiles.weekly_schedule for users with no my_week entry) |
| Callout card removal timing | All 6 on-page callout cards removed when Phase S (three-brief system) ships — same session |
| Day Hub vs Push Notifications | Day Hub (Phase R) ships first; push notifications (Phase S) come after |
| Polish features to build | DV% display only; photo-based food logging and food water content deferred |
| My Week + weekly_schedule sync | My Week reads goals_profiles.weekly_schedule as a starting default on first creation; saves to my_week table; also updates goals_profiles.weekly_schedule with day_type values so existing AI routes continue working without changes |

### Dependency Map
```
Phase P (evening brief migration)
  └─ Phase S (three-brief system requires daily_briefs.window column)

Phase Q (My Week)
  ├─ Phase S (daily-brief/route reads my_week for richer context — briefs better with My Week live)
  └─ Phase Y (coach memory upgrade reads My Week context)

Phase R (Day Hub) — independent; no upstream deps
  └─ (auto-progression suggestions from Phase U shown in Day Hub Phase 2 cards — can ship placeholder first)

Phase S (push + three-brief + card removal) — requires Phase P; richer if Q is live first

Phase T (sleep debt stat card) — brief content ships in Phase S; stat card is additive standalone

Phase U (workout volume + auto-progression) — independent; ships any time after Phase R is live
Phase V (food logging streak) — fully independent
Phase W (goal velocity) — fully independent
Phase X (DV% display) — fully independent polish pass
Phase Y (coach memory upgrade) — requires Phase Q (My Week) to be live
```

### Recommended Session Order
```
1. Phase P — Evening Brief + Migration    (short session, critical prerequisite)
2. Phase Q — My Week                      (medium session, unlocks best brief quality)
3. Phase R — Workout Day Hub              (large session, 2 subsessions likely)
4. Phase S — Push + Three-Brief + Cards  (large session)
5. Phase T — Sleep Debt Stat Card        (short session)
6. Phase U — Volume + Auto-Progression   (medium session)
7. Phase V — Food Logging Streak         (short session)
8. Phase W — Goal Velocity               (short session)
9. Phase X — DV% Display                 (medium session — many files)
10. Phase Y — Coach Memory Upgrade        (short session)
```

---

### Phase P — Evening Brief + daily_briefs Schema Migration

**Prerequisite:** Must ship before Phase S. Nothing in Phase S works without the `window` column.

**The breaking migration (run all 5 steps as one atomic migration):**
```sql
ALTER TABLE daily_briefs ADD COLUMN window TEXT DEFAULT 'morning';
UPDATE daily_briefs SET window = 'morning';
ALTER TABLE daily_briefs DROP CONSTRAINT IF EXISTS daily_briefs_user_id_date_key;
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_user_id_date_window_key UNIQUE (user_id, date, window);
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_window_check CHECK (window IN ('morning', 'afternoon', 'evening'));
```
Verify the old constraint name before running: `SELECT constraint_name FROM information_schema.table_constraints WHERE table_name = 'daily_briefs';` — if it was named differently at creation, `DROP CONSTRAINT IF EXISTS` will silently succeed regardless. Safe to run as-is.

**Files to create/modify:**

| File | Change |
|------|--------|
| `src/app/api/life-hub/daily-brief/route.js` | GET: add `?window=` param (default `'morning'`), include in `.eq('window', window)`. POST: accept `window` in body (default `'morning'`), include in upsert with `onConflict: 'user_id,date,window'`. All existing morning logic unchanged — just thread `window` through. |
| `src/app/life-hub/page.js` | Update morning brief fetch to include `?window=morning`. Add fetch for `?window=evening` for the evening brief card (shown after 6pm client-side). |
| `src/app/api/life-hub/daily-brief/route.js` (evening POST) | New logic when `window === 'evening'`: query TODAY's full food log totals, steps, workout, stretch log, water, check-in. Past-tense framing. Max tokens 250. Rate limit key: `'life-hub/daily-brief-evening'` (1/day). |

**Evening brief data queries (distinct from morning — queries TODAY not yesterday):**
```js
// Today's data only
const today = estDateStr()
const [foodLog, workout, checkin, steps, water, sleepCtx] = await Promise.all([
  supabase.from('food_log_entries').select('calories,protein_g,carbs_g,fat_g,water_g').eq('user_id', userId).eq('date', today),
  supabase.from('workout_logs').select('duration_seconds,post_workout_difficulty,post_workout_energy,post_workout_note,hr_zones').eq('user_id', userId).gte('created_at', `${today}T00:00:00`).maybeSingle(),
  supabase.from('daily_checkins').select('energy_level,mood_level,afternoon_energy,afternoon_mood,sore_spots').eq('user_id', userId).eq('date', today).maybeSingle(),
  supabase.from('health_steps_hourly').select('steps').eq('user_id', userId).eq('date', today),
  supabase.from('water_logs').select('amount_oz').eq('user_id', userId).eq('date', today),
  supabase.from('health_sleep_sessions').select('sleep_score,total_duration_minutes').eq('user_id', userId).eq('date', today).maybeSingle(),
])
```

**Afternoon brief (no new AI call — uses check-in insight):**
The existing `checkin/insight/route.js` already generates a 2-sentence insight. After generating, upsert that text into `daily_briefs` with `window: 'afternoon'`. Change is in `checkin/insight/route.js` — after the Haiku response, add:
```js
await supabase.from('daily_briefs').upsert({ user_id: userId, date: today, window: 'afternoon', brief_text: insight }, { onConflict: 'user_id,date,window' })
```
No new AI call, no new rate limit — the check-in insight IS the afternoon brief.

**Security:**
- `getUser()` + `is_disabled` check on evening POST (same as morning)
- Rate limit evening to 1/day; morning stays at 1/day; no rate limit on afternoon (it's a side-effect of the check-in, which is already rate-limited at 2/day)
- No user-supplied free text injected into evening brief (all data is from DB/APIs)
- `?window=` param: validate against `['morning', 'afternoon', 'evening']` — reject any other value with 400

**Watch out for:**
1. **Constraint name**: The `DROP CONSTRAINT IF EXISTS` must use the exact name Supabase assigned. Safest to check first via the SQL editor before running in migration. Alternatively, use `IF EXISTS` as written — it will silently no-op if the name doesn't match, but then step 4 will fail on duplicate UNIQUE. Test in a branch environment first if possible.
2. **Existing callers**: The GET route defaulting to `'morning'` means all existing callers (Life Hub home page, etc.) continue to work with no changes until they explicitly pass `?window=afternoon` or `?window=evening`.
3. **Evening brief timing**: The brief is generated on-demand (when the user visits Life Hub in the evening) until Phase S ships pg_cron. Use a client-side check: if `Date().getHours() >= 18`, show evening card + trigger POST if not yet generated. Before 6pm: show "Evening summary available after 6pm" placeholder.
4. **Don't regenerate same-day**: POST handler must check for existing `(user_id, date, window)` row before calling Claude. The `upsert` with `onConflict` handles this — it won't regenerate if row exists. But the client should also check the GET response first before firing POST.

---

### Phase Q — My Week (Unified Weekly Planning Hub)

**Purpose:** Replace the Meal Plan page and the Goals weekly_schedule card with a single, richer weekly planning surface. AI routes that previously read `goals_profiles.weekly_schedule` are updated to read from `my_week` instead.

**DB migration:**
```sql
CREATE TABLE my_week (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  week_start DATE NOT NULL,
  day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  day_type TEXT CHECK (day_type IN ('active_work', 'desk_work', 'day_off', 'travel')),
  breakfast_time TIME,
  lunch_time TIME,
  dinner_time TIME,
  snack_times TEXT,
  workout_time TIME,
  workout_duration_min SMALLINT,
  commitments TEXT,
  day_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, week_start, day_of_week)
);
ALTER TABLE my_week ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_own" ON my_week FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
```
Note: `week_start` must always be a Monday — enforce at API level, not DB level (DB doesn't have day-of-week constraint on date columns without a trigger).

**API routes:**
- `GET /api/life-hub/my-week?week=YYYY-MM-DD` — returns all 7 rows for that week_start. If no rows exist, returns empty array (not 404 — client shows empty grid that can be filled in).
- `POST /api/life-hub/my-week` — body: `{ week: 'YYYY-MM-DD', days: [{ day_of_week, day_type, breakfast_time, ... }] }`. Validates week is a Monday. Upserts all 7 rows. Also syncs day_type values back to `goals_profiles.weekly_schedule` (see sync logic below).
- Both routes: `getUser()` + no `is_disabled` check (no AI call here).

**Sync to goals_profiles.weekly_schedule:**
When POST saves a My Week entry, also PATCH `goals_profiles.weekly_schedule` with the new day_type values:
```js
const scheduleMap = { 0: 'mon', 1: 'tue', 2: 'wed', 3: 'thu', 4: 'fri', 5: 'sat', 6: 'sun' }
const weekly_schedule = {}
days.forEach(d => { weekly_schedule[scheduleMap[d.day_of_week]] = d.day_type })
await supabase.from('goals_profiles').update({ weekly_schedule }).eq('user_id', userId)
```
This keeps existing AI routes working without changes. The `goals_profiles.weekly_schedule` becomes the "last saved My Week day types" — a shadow copy for backward compatibility.

**Pre-fill from existing weekly_schedule:**
When user opens My Week for a week with no existing entries, fetch `goals_profiles.weekly_schedule` and pre-populate the day_type pills. User sees their existing schedule rather than blank fields. Meal times and other fields start empty.

**Page: `/life-hub/my-week/page.js`**

Layout: A horizontal Mon–Sun grid with a date header per column (e.g. "Mon · Jul 7"). Each column has collapsible sections:

```
MON · Jul 7          TUE · Jul 8          ...
─────────────────    ─────────────────
[DAY TYPE PILL]      [DAY TYPE PILL]
  ○ active_work        ● desk_work
  ○ desk_work          ...
  ○ day_off
  ○ travel
─────────────────
⏰ MEALS
  Breakfast: [07:00]
  Lunch:     [12:00]
  Dinner:    [18:30]
  Snacks:    [text]
─────────────────
🏋️ WORKOUT
  Time:     [18:00]
  Duration: [60] min
─────────────────
📅 COMMITMENTS
  [text area]
─────────────────
📝 NOTES
  [text area]
```

On mobile: vertical stack of day cards (Mon → Sun). Each day card is collapsible. Tapping the header expands the sections.

"Copy from last week" button: fills current week grid from previous week's my_week entries. If no previous week entries exist, button is hidden.

Auto-save: each field saves on blur (not a full form submit). Each day row upserts independently on change. No "Save" button needed for the whole page.

**Sidebar changes:**
- Remove "Meal Plan" from Nutrition dropdown in `LifeHubSidebar.js`
- Add "My Week" under Overview section (after Dashboard, before Weekly Wrap)
- Update `overviewActive` condition to include `/life-hub/my-week`

**Goals page changes:**
- Remove "Weekly Schedule" card + inline edit widget from `src/app/life-hub/goals/page.js`
- Add a small "Manage your weekly schedule in My Week →" link card in its place pointing to `/life-hub/my-week`

**Retire meal plan page:**
- Delete `src/app/life-hub/nutrition/meal-plan/page.js`
- Keep `meal_plans` + `meal_plan_entries` tables and API routes (data preserved, just UI removed)
- Remove "Meal Plan" reset row from Settings if present
- Update CLAUDE.md directory structure

**Update AI routes to read from my_week:**

*`daily-brief/route.js`:*
```js
// Replace existing goals_profiles.weekly_schedule read with:
const today = estDateStr()
const monday = getMonday(today)
const { data: myWeekRows } = await supabase
  .from('my_week')
  .select('*')
  .eq('user_id', userId)
  .eq('week_start', monday)

const todayDayOfWeek = (new Date(today).getDay() + 6) % 7 // Mon=0
const todayMyWeek = myWeekRows?.find(r => r.day_of_week === todayDayOfWeek)

// Build scheduleContext from myWeekRows (if exists) or fall back to goals_profiles.weekly_schedule
if (todayMyWeek) {
  scheduleContext = [
    `Today (${dayLabel}): ${todayMyWeek.day_type}`,
    todayMyWeek.breakfast_time ? `Breakfast scheduled: ${todayMyWeek.breakfast_time}` : null,
    todayMyWeek.lunch_time ? `Lunch scheduled: ${todayMyWeek.lunch_time}` : null,
    todayMyWeek.dinner_time ? `Dinner scheduled: ${todayMyWeek.dinner_time}` : null,
    todayMyWeek.workout_time ? `Workout scheduled: ${todayMyWeek.workout_time} (${todayMyWeek.workout_duration_min ?? '?'} min)` : null,
    todayMyWeek.commitments ? `Today's commitments: <user_input>${todayMyWeek.commitments}</user_input>` : null,
    todayMyWeek.day_notes ? `Notes: <user_input>${todayMyWeek.day_notes}</user_input>` : null,
  ].filter(Boolean).join('\n')
} else if (goalsProfile?.weekly_schedule) {
  // legacy fallback
  const dayKeys = ['mon','tue','wed','thu','fri','sat','sun']
  const dayType = goalsProfile.weekly_schedule[dayKeys[todayDayOfWeek]]
  scheduleContext = dayType ? `Today: ${dayType} (no My Week entry for this week)` : null
}

// Supplement timing alignment when workout_time is set:
if (todayMyWeek?.workout_time) {
  const [h, m] = todayMyWeek.workout_time.split(':').map(Number)
  const preTime = `${String(h === 0 ? 23 : h - 1).padStart(2,'0')}:${String(m).padStart(2,'0')}`
  suppContext = supplements.filter(s => s.timing === 'pre_workout').map(s =>
    `${s.name} (${s.dose}) — take at ${preTime} (45min before ${todayMyWeek.workout_time} workout)`
  ).join('\n')
}
```

*`monthly-wrap/route.js`:*
```js
// Replace goals_profiles.weekly_schedule read with my_week aggregate for the month
const { data: myWeekMonth } = await supabase
  .from('my_week')
  .select('day_type, day_of_week')
  .eq('user_id', userId)
  .gte('week_start', `${month}-01`)
  .lte('week_start', monthEnd)

const dayTypeCounts = { active_work: 0, desk_work: 0, day_off: 0, travel: 0 }
myWeekMonth?.forEach(r => dayTypeCounts[r.day_type]++)
scheduleMonthlyContext = myWeekMonth?.length > 0
  ? `Monthly schedule: ${dayTypeCounts.active_work} active_work, ${dayTypeCounts.desk_work} desk_work, ${dayTypeCounts.day_off} day_off, ${dayTypeCounts.travel} travel days`
  : goalsProfile?.weekly_schedule ? `Default schedule (from goals): ${JSON.stringify(goalsProfile.weekly_schedule)}` : null
```

*`generate-plan/route.js`:*
```js
// Replace goals_profiles.weekly_schedule read with:
const monday = getMonday(new Date().toISOString().split('T')[0])
const { data: myWeekRows } = await supabase.from('my_week').select('day_of_week, day_type').eq('user_id', userId).eq('week_start', monday)
const dayTypeByIndex = {}
myWeekRows?.forEach(r => { dayTypeByIndex[r.day_of_week] = r.day_type })
// Falls back to goals_profiles.weekly_schedule if myWeekRows is empty (handled in AI prompt)
```

**Security:**
- `commitments` and `day_notes` are user free text → always wrap in `<user_input>` tags in every AI prompt injection (shown above for daily-brief)
- `week_start` validation: `const d = new Date(week); if (d.getDay() !== 1) return NextResponse.json({ error: 'week_start must be a Monday' }, { status: 400 })` — Monday = day index 1
- `day_of_week` validation: reject values outside 0–6
- `day_type` validation: reject values outside the 4 allowed strings (DB CHECK constraint covers this, but also validate at API level before hitting DB for clear error messages)
- PATCH to `goals_profiles.weekly_schedule` must only update that one column — never re-save full goals_profiles row (risk of overwriting other user data)
- RLS on `my_week`: `user_id = auth.uid()` — standard pattern

**Watch out for:**
1. The `getMonday()` function must handle timezone correctly. `new Date('2025-07-08').getDay()` gives UTC day, which could be wrong for EST users. Use a consistent timezone-safe Monday calculation: `const d = new Date(dateStr); d.setUTCHours(0,0,0,0); const day = d.getUTCDay(); d.setUTCDate(d.getUTCDate() - (day === 0 ? 6 : day - 1)); return d.toISOString().split('T')[0]`
2. Auto-save on blur: if the user fills breakfast time and immediately tabs to lunch without touching anything else, only the breakfast field upserts. The day row may not exist yet — the upsert must INSERT if no row exists for that `(user_id, week_start, day_of_week)` combination.
3. "Copy from last week": compute last week's Monday as `current Monday - 7 days`. If no data exists, show "No previous week to copy" state.
4. The Goals page still shows the lifestyle card (activity level, daily steps, timeline) — that's separate from the weekly schedule card being removed. Only the "Weekly Schedule" card with the 7-day grid is removed.
5. Supplement timing in the brief: `workout_time` is a Postgres TIME column stored as "HH:MM:SS". Parse as `split(':')` → `[h, m]`. The pre-workout time calculation must handle midnight boundary (workout at 00:30 → pre-workout at 23:45 previous day — edge case, just show "take [X] minutes before your workout" without computing a specific time if the result crosses midnight).

---

### Phase R — Workout Day Hub (Full Architecture)

**Prerequisite:** None. Independent build. Auto-progression content (Phase U) can be added to Phase 2 cards after Phase U ships — Day Hub ships with placeholder ("Progression suggestions coming soon") if U isn't done yet.

This phase is fully specced in the Future Features section under "22. Workout Day Hub." This section adds the missing security specs, connection points, and exact file list.

**DB migrations required (in same session):**
```sql
-- 1. Add context field to stretch_logs
ALTER TABLE stretch_logs ADD COLUMN context TEXT CHECK (context IN ('pre_workout', 'post_workout', 'bedtime', 'standalone'));

-- 2. Add coaching_feedback_read_at to workout_logs
ALTER TABLE workout_logs ADD COLUMN coaching_feedback_read_at TIMESTAMPTZ;

-- 3. No new table needed — Day Hub reads from existing: workout_plans, workout_logs, workout_log_sets, stretch_logs, exercises
```

**New route:**
`GET /api/workouts/day-hub?date=YYYY-MM-DD` — returns:
- Today's plan day (exercises, sets, rep_ranges, context_notes from plan JSONB)
- workout_logs entry for today (if any) — completion status, HR zones, duration
- workout_log_sets for today's workout (for "previous session hints" fallback — pull last session for same day_label)
- stretch_logs for today (session_type + context)
- coaching response from workout_logs.ai_coaching_response (if exists)
- `proposed_actions` from localStorage — client-side only (not from this route)
`getUser()` — no is_disabled check (no AI call in this route itself).

**New page: `/life-hub/workouts/day/[dayIndex]/page.js`**
URL: `/life-hub/workouts/day/0` = Monday, `/life-hub/workouts/day/4` = Friday.
Optional `?date=YYYY-MM-DD` for historical read-only mode.

Active vs read-only mode: if `date` param is in the past → read-only. All "Start" buttons hidden. Phase status shown as final state.

**Updates to existing files:**
- `src/app/life-hub/workouts/page.js` — add date under each day card heading; tap on day card navigates to `/life-hub/workouts/day/[index]` instead of inline expand; add 4-dot phase progress indicator per day card; add weekly completion bar at top of page
- `src/app/life-hub/workouts/history/page.js` — restructure to week-grouped format; remove PR section; add "View Day →" links to Day Hub read-only mode
- `src/app/life-hub/workouts/exercises/page.js` — add "Your PR" section to detail modal: query `workout_log_sets` for max working set weight per selected exercise
- `src/components/LifeHubSidebar.js` — update Workouts dropdown: My Plan / History / Exercise Library / Stretch Reference (4 items, remove "Stretching & Mobility")
- `src/app/api/workouts/generate-plan/route.js` — add `context_note` per exercise to the generation prompt output format; stored in plan JSONB
- Retire `src/app/life-hub/workouts/stretching/page.js` (delete)
- Rename Stretch Library: `src/app/life-hub/workouts/stretching/library/page.js` → `src/app/life-hub/workouts/stretches/page.js`

**Security:**
- `?date=YYYY-MM-DD` param: validate format with `/^\d{4}-\d{2}-\d{2}$/` before any DB query. Reject malformed dates with 400.
- Historical Day Hub (read-only): the API route must verify ownership via `getUser()` and only return data for that user — no way to see another user's day by changing the date param
- `coaching_feedback_read_at`: only the row owner can update — protected by workout_logs RLS (`user_id = auth.uid()`)
- `context` column on stretch_logs: DB CHECK constraint enforces valid values; API also validates before insert
- `context_note` in plan JSONB: generated by AI (Claude), not user-supplied. Does NOT need `<user_input>` wrapping. It IS AI-generated content.

**Watch out for:**
1. Day index → date calculation: Monday of current week + `dayIndex` days. Must handle DST-safe. Use UTC date arithmetic.
2. `coaching_feedback_read_at` badge: only mark as read when the collapsible panel is opened in expanded state (not just when the page renders). Use an IntersectionObserver or a manual "expand" handler that fires the PATCH.
3. The "4-dot progress indicator" on the plan page reads from `stretch_logs` + `workout_logs`. This adds 2 extra queries per page load on the plan page. Batch them: single query `SELECT date, session_type, context FROM stretch_logs WHERE user_id = X AND date = today` covers all 4 stretch phases.
4. Phase 4 (bedtime stretches) completion: `stretch_logs` entry with `context = 'bedtime'` for today. The "Start Bedtime Stretches" button must pass `context=bedtime` as a query param to the stretch flow, and the stretch POST must include `context: 'bedtime'` in the insert.
5. Rest day Day Hub: the plan has rest days (`exercises: []`). Day Hub in rest-day mode shows a recovery note (static, not AI), light movement suggestion, and Phase 4 (bedtime stretches) only. No Phase 1/2/3.
6. History page restructure: week-grouping requires fetching all `workout_logs` (could be many rows). Paginate by fetching 8 weeks at a time. "Load more" button for older history.
7. Retiring the stretching page: any links within the app to `/life-hub/workouts/stretching` must be updated to the new Day Hub Phase 1/3 buttons. Search the codebase before deleting: `grep -r "workouts/stretching" src/`.
8. PR query in Exercise Library: `SELECT exercise_name, MAX(weight_lbs) as max_weight, MAX(created_at) as set_date FROM workout_log_sets WHERE user_id = X AND set_type = 'working' AND exercise_name = $1 GROUP BY exercise_name`. Weight of 0 (bodyweight) → show "Bodyweight" instead of "0 lbs".

---

### Phase S — Push Notifications + Three-Brief System + Callout Card Removal

**Prerequisites:** Phase P (daily_briefs.window column must exist). Phase Q ideally live first (brief quality).

**The three-brief UI on Life Hub home:**
Replace the current single brief card with three cards. State: whichever windows have generated today show their content; windows not yet generated show a placeholder.

```jsx
// Morning card — always show if generated, else show placeholder
<BriefCard
  window="morning"
  brief={briefs.morning}
  placeholder={`Morning brief generates at ${formatTime(wakeTime)}`}
  defaultExpanded={mostRecentWindow === 'morning'}
  accentColor="var(--accent-purple)"
  icon="☀️"
/>
// Afternoon card — show after wake_time + 7hr
{shouldShowAfternoon && (
  <BriefCard window="afternoon" brief={briefs.afternoon} ... />
)}
// Evening card — show after 6pm client-side
{currentHour >= 18 && (
  <BriefCard window="evening" brief={briefs.evening} ... />
)}
```

`BriefCard` component: collapsible, left border in window accent color (morning=purple, afternoon=yellow, evening=indigo), shows brief_text when expanded, "generated at X:XX" timestamp in footer, manual "🔄 Refresh" button fires POST on demand (1/day limit per window).

`mostRecentWindow`: determined by which brief was generated most recently (check `created_at` across the three rows). That window starts expanded; others start collapsed.

**Phase M technical spec:** Already fully documented in the "Phase M" section of the Master Build Plan above. Refer to that for VAPID keys, push_subscriptions table, service worker handlers, Edge Function logic, pg_cron schedules, and security design. This section adds only what's missing from that spec.

**Missing spec additions for Phase M:**

*`push_notification_log` table tweak:*
The existing spec shows `UNIQUE on (user_id, date(sent_at), window)`. Use TEXT date not `date()` function to avoid timezone issues: `UNIQUE(user_id, sent_date TEXT, window TEXT)`. Insert: `{ user_id, sent_date: estDateStr(), window: 'morning' }`.

*Three-brief pg_cron schedule (EST):*
```sql
SELECT cron.schedule('morning-brief', '0 13 * * *', $$SELECT net.http_post(...)$$); -- 8am EST (UTC-5 winter)
-- Afternoon brief: handled by check-in insight route → no pg_cron needed
SELECT cron.schedule('evening-brief', '0 0 * * *', $$SELECT net.http_post(...)$$);  -- 7pm EST
```
The Edge Function checks `goals_profiles.wake_time` and only generates if "now" is within 30 minutes of the user's personal window.

*Personalized timing check in Edge Function:*
```ts
const wakeHour = parseInt(wakeTime?.split(':')[0] ?? '7')
const currentHour = new Date().getUTCHours() - 5  // EST offset (simplified)
// Morning: generate if currentHour is within 1hr of wakeHour
// Evening: generate if currentHour is within 1hr of (bedtimeHour - 2)
```

**Callout cards to remove in this same session:**

| Card | File | Lines (approx) | Replacement |
|------|------|----------------|-------------|
| Micronutrient awareness card | `src/app/life-hub/nutrition/page.js` | ~120 lines | Absorbed into morning brief micronutrient section |
| Pre-workout meal advisor banner | `src/app/life-hub/nutrition/page.js` | ~30 lines | Afternoon brief fuel window section |
| Post-workout meal advisor banner | `src/app/life-hub/nutrition/page.js` | ~30 lines | Evening brief protein synthesis window section |
| Fatigue signal callout | `src/app/life-hub/workouts/page.js` | ~20 lines | Morning brief energy + recovery section |
| Hydration reminder banner | `src/app/life-hub/workouts/log/page.js` | ~25 lines | Afternoon brief hydration step-count section |
| Drink timing callout | `src/app/life-hub/health/water/page.js` | ~40 lines | Afternoon brief hydration timing section |

When removing: delete the JSX render, delete the associated state variables, delete the logic that computes whether to show them (e.g. `hydrationWarning` state + its fetch logic in `log/page.js`). Do NOT remove the underlying data fetches if the same data is used elsewhere on the page.

**Security (additions to Phase M spec):**
- Service worker: handle HTTP 410 Gone from push endpoint → DELETE from `push_subscriptions` table via a POST to `/api/push/subscribe` with method DELETE
- Handle HTTP 429 Too Many Requests from push service → log to `push_notification_log` with `delivered: false`, don't retry
- VAPID keys: document clearly in env var setup that `NEXT_PUBLIC_VAPID_PUBLIC_KEY` is safe to expose; `VAPID_PRIVATE_KEY` is secret and must be in BOTH Vercel env vars and Supabase Edge Function secrets
- Brief text generated by Claude for push notification body: truncate to 90 characters max (lock screen display limit). Extract first sentence from `brief_text`.
- iOS Safari push: only works if installed as PWA ("Add to Home Screen"). Show this explicitly in the Settings notification UI: "On iOS, push notifications require installing the app from Safari → Share → Add to Home Screen."
- Brief manual refresh: rate limit the manual "🔄 Refresh" to 1/day per window (separate from scheduled generation). Track in `api_rate_limits` with key `'daily-brief-refresh-morning'` / `'daily-brief-refresh-evening'`.

**Watch out for:**
1. The afternoon brief (check-in insight upserted to daily_briefs) may fire at different times for different days — morning users at 3:30am have their "afternoon" check-in around 10:30am. The brief card must check the `created_at` timestamp, not assume 1pm.
2. pg_cron + DST: UTC-5 in winter, UTC-4 in summer. Fixed UTC times means morning brief shifts 1 hour. Acceptable — document this. Alternatively, use `AT TIME ZONE 'America/New_York'` in the Edge Function timestamp comparison.
3. Multiple devices: when a user has 2 subscriptions (phone + tablet), the Edge Function loops both and sends to both. Both will show the notification. This is correct behavior — user gets it on whichever device they have.
4. Service worker update: if `public/sw.js` already exists (it does — installed as PWA), APPEND the push handlers. Don't replace the file. Read it first, verify no duplicate `push` event listener before adding.

---

### Phase T — Sleep Debt Stat Card

**Prerequisites:** None (brief content for sleep debt is baked into Phase S brief prompts; this phase adds the visual card to the Sleep Tracker page).

**What to build:**
- Single stat card on `/life-hub/health/sleep/page.js` — add as a 4th stat card alongside "Total Sleep," "Deep Sleep," "REM"
- Card label: "Sleep Debt" · Value: e.g. "3.5 hrs" · Color: green (0–1hr), yellow (1–3hrs), red (3+hrs)
- Formula: `SUM(target_sleep_hours - actual_sleep_hours)` for last 7 days, floored at 0. `actual` = `total_duration_minutes / 60` from `health_sleep_sessions`. `target` = `goals_profiles.sleep_hours` (default 8 if null).
- Fallback for non-Health users: sum `(target - daily_checkins.sleep_hours)` for last 7 days. If both sources null → hide card entirely.
- ℹ️ chip on the card: "Short-term sleep debt accumulates over 7 days. 2–3 nights of full sleep typically clears most of it — recovery is faster than the debt built up."

**Security:** No AI call, no user-supplied input, no new DB table. Pure read of existing data. Standard `getUser()` at route level (if this becomes a route) or handled client-side (preferred — same Supabase client already initialized on the page).

**Watch out for:**
- If `health_sleep_sessions` has no data for some days within the 7-day window (user didn't wear watch), those days contribute their full target to the debt calculation — that overstates the debt. Better to only include days where data EXISTS. Formula: `SUM(target - actual) WHERE actual IS NOT NULL`, capped at 7 days.
- `sleep_hours` from `daily_checkins` is self-reported — less accurate than Health data. Show a footnote "(based on self-reported sleep)" when using the checkin fallback.

---

### Phase U — Workout Volume Tracking + Auto-Progression

**Build together — same `workout_log_sets` data, same session.**

**Volume Tracking:**
- New function in the Weekly Wrap API (`weekly-wrap/route.js`): compute total volume load per muscle group for the week. Formula: `SUM(weight_lbs × reps) WHERE set_type = 'working'` joined to `exercises` on `exercise_name` for `body_part`. Add to `report_data` JSONB as `volume_by_muscle`.
- Volume chart on History page (after Day Hub is built): simple grouped bar chart (chest/back/legs/shoulders/arms) showing current week vs 4-week average. Inline in the history page weekly group header.
- coach_memory Edge Function addition: add volume computation to the 90-day data query. Write observations about persistent imbalances.

**Auto-Progression:**

New helper function in the workout log page or a shared utility: `computeProgressionSuggestions(exerciseName, lastTwoSessions)`

```js
function computeProgressionSuggestions(exerciseName, sessionA, sessionB) {
  // sessionA = older, sessionB = more recent
  const workingSetsA = sessionA.filter(s => s.set_type === 'working' && s.exercise_name === exerciseName)
  const workingSetsB = sessionB.filter(s => s.set_type === 'working' && s.exercise_name === exerciseName)
  if (!workingSetsA.length || !workingSetsB.length) return null
  
  const weight = workingSetsB[0]?.weight_lbs
  const repRangeParts = (workingSetsB[0]?.rep_range ?? '').split('-')
  const topOfRange = parseInt(repRangeParts[1] ?? repRangeParts[0])
  if (isNaN(topOfRange)) return null
  
  const cleanB = workingSetsB.every(s => s.reps >= topOfRange)
  const cleanA = workingSetsA.every(s => s.reps >= topOfRange) && workingSetsA[0].weight_lbs === weight
  
  if (!cleanA || !cleanB) return null
  
  const increment = ['legs', 'glutes', 'hamstrings'].includes(bodyPart) ? 10 : 5
  return { exerciseName, currentWeight: weight, suggestedWeight: weight + increment, readySince: sessionA.date }
}
```

**Where suggestions surface:**
1. Day Hub Phase 2 (workout phase) — each exercise card shows a small "↑ Try [X]lbs" chip if a progression suggestion exists. Chip is tappable to see explanation.
2. Morning brief on training days — coach_memory includes the progression observation (generated by weekly Edge Function); brief cites it.
3. Post-workout completion screen — if any exercise was progression-ready AND the user matched or exceeded the suggested weight, note it: "Barbell rows at 190lbs — that's your first session at the new weight."

**Data fetch for suggestions:**
On Day Hub load, fetch the last 2 `workout_logs` entries for the same `day_label` (e.g. last 2 "Pull Day" sessions). Join with `workout_log_sets` for both sessions. Run `computeProgressionSuggestions` for each exercise in today's plan. Store results in component state.

**Security:**
- Rep range string parsing: `split('-')`, `parseInt()` — both must handle null/undefined gracefully with `?? ''` and `isNaN()` guards
- Progression suggestions never write to `workout_plans` — component state only
- Volume computation in Weekly Wrap: bodyweight exercises (`weight_lbs = 0`) tracked separately as rep count, not included in lbs-based volume total

**Watch out for:**
1. "2 consecutive sessions for the SAME exercise" — not 2 calendar sessions. Must filter `workout_log_sets` by `exercise_name` AND by the `day_label` that includes that exercise. A user who trains Push twice a week needs 2 Push sessions, not just any 2 sessions.
2. Weight comparison between sessionA and sessionB: sessions only count as "consecutive at the same weight" if `workingSetsA[0].weight_lbs === workingSetsB[0].weight_lbs`. A user who already went up in weight between the two sessions doesn't need another nudge.
3. Volume chart must handle exercises with no matching `exercises` table entry (custom exercises added mid-workout). Group these as "Other" in the volume breakdown rather than crashing.

---

### Phase V — Food Logging Streak

**Independent. Short build — no new DB table, no AI.**

**Implementation:**
- On nutrition page load, client fetches `SELECT DISTINCT date FROM food_log_entries WHERE user_id = X ORDER BY date DESC LIMIT 60` via existing Supabase client
- Walk backward from today counting consecutive days where log appears (existence check — any entry that day counts)
- "Logged" definition: `date appears in the result set`. Simple — no calorie threshold needed (even logging one coffee counts as "active day"). This avoids punishing users who had a light day.
- Display: small "🔥 [N] day streak" chip in the nutrition page header, next to the date picker
- Personal best: `localStorage.getItem('food_log_streak_best')`. Compare on load. If current > stored, update + show a one-time toast: "🏆 New record — [N] days straight"
- If streak = 0 or 1: don't show the chip (no need to call attention to no streak)
- If streak ≥ 3: show the chip

**Brief/coach_memory integration:**
The weekly coach_memory Edge Function already reads `food_log_entries`. Add: count distinct logging days per week, split weekday vs weekend. Write observation if pattern is clear (e.g. "Logs consistently Mon–Fri but rarely Sat–Sun — weekend data is likely incomplete").

**Security:** No user input, no AI call, no new DB writes. Client-side `localStorage` for personal best — not sensitive. Standard `getUser()` at page level already applies.

**Watch out for:**
- "Today" must be EST date, not UTC. Use the existing `estDateStr()` pattern.
- The DISTINCT date query should include a date range filter (last 60 days) to prevent O(n) scans on large `food_log_entries` tables.
- Don't show "streak broken" text. Simply show the current streak number. Absence is neutral.

---

### Phase W — Goal Velocity

**Independent. Does not require Goals 2.0 — uses existing goals_profiles data.**

**What to build:**
New card on `/life-hub/goals/measurements/page.js` below the weight chart, titled "📈 Weight Trajectory."

**Data required:**
- `body_measurements`: `weight_lbs` + `date`, last 90 days, ordered by date ASC
- `goals_profiles`: `target_weight_lbs`, `goals[]` (to check if weight goal applies)

**Display logic:**
```
≤ 3 data points: "Log your weight a few more times to see your trajectory"
No target_weight_lbs set: "Set a target weight in Goals Setup to see your trajectory"
goals[] doesn't include weight-related goal: don't show this card
```

**Trajectory calculation (linear regression):**
```js
function linearRegression(points) { // points = [{ x: dayIndex, y: weight }]
  const n = points.length
  const sumX = points.reduce((s, p) => s + p.x, 0)
  const sumY = points.reduce((s, p) => s + p.y, 0)
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0)
  const sumXX = points.reduce((s, p) => s + p.x * p.x, 0)
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX)  // lbs/day
  const intercept = (sumY - slope * sumX) / n
  return { slope, intercept }
}

const lbsPerWeek = slope * 7
const currentWeight = latestMeasurement.weight_lbs
const weeksToGoal = Math.abs(currentWeight - targetWeight) / Math.abs(lbsPerWeek)
const estimatedDate = new Date(Date.now() + weeksToGoal * 7 * 24 * 60 * 60 * 1000)
```

**Card content:**
- Current pace: "[+/-]X.Xlbs/week over the last [N] weeks"
- Projection: "At this pace, you'll reach [targetWeight]lbs by approximately [Month Year]"
- If pace going wrong direction: "Your weight is trending in the opposite direction of your goal. Recent data is [X measurements] — if this is accurate, reviewing your nutrition targets may help."
- Never say "you're behind" — reframe as "the trend tells us you'll get there in [N] weeks at current pace"
- If `lbsPerWeek` near 0 (< 0.1 abs): "Your weight has been stable over the last [N] weeks — recomposition may be happening (muscle gain offsetting fat loss). Check your measurements for more signal."

**Security:**
- Weight data is personal health data — never log to console
- Linear regression is client-side math — no AI call, no DB write
- Minimum data guard: `if (weights.length < 4) return <placeholder />` — prevents meaningless projections from 1–2 data points

**Watch out for:**
1. Outlier measurements (e.g. 195lbs one day, 165lbs next from a typo) massively distort linear regression. Apply a simple outlier filter: exclude any measurement more than 10 lbs from the 7-day rolling average before regressing. Or just use median-based smoothing.
2. The projection breaks when `lbsPerWeek` is near 0 (division by near-zero). Guard: if `Math.abs(lbsPerWeek) < 0.05`, show the "weight stable" message instead of projecting.
3. Weight goals: check `goals_profiles.goals` array for values like `'lose_weight'`, `'gain_weight'`, `'maintain'`. The card is irrelevant for `'maintain'` (no target to project toward) — hide it.
4. Recomp signal: if waist measurement is trending down AND weight is flat → show "Recomposition signal: your waist is shrinking while weight holds. This is the goal working — muscle is replacing fat." This is higher value than a velocity projection in this case.

---

---

### Cross-Phase Security Audit

Items that apply across ALL remaining phases:

| Rule | Applied to |
|------|-----------|
| `getUser()` not `getSession()` on all routes | Phase P (evening brief), Phase Q (my-week API), Phase R (day-hub API), Phase S (push/subscribe) |
| `is_disabled` check before any AI call | Phase P (evening brief POST), Phase S (brief Edge Functions — check before generating) |
| User free text in `<user_input>` tags | Phase Q (commitments, day_notes in all brief injections), Phase Y (my_week commitments in Edge Function) |
| New DB table = RLS in same migration | Phase Q (my_week), Phase S (push_subscriptions, push_notification_log) |
| Rate limit on all AI routes | Phase P (1/day per window), Phase S (1/day per window for manual refresh) |
| No `SELECT *` in production queries | Phase R (day-hub route), Phase U (workout_log_sets query) — select only needed columns |
| Validate URL params before DB use | Phase R (`?date=` param), Phase Q (`?week=` param) |
| Never log health data to console | All phases — no `console.log(weight, steps, sleep_score, hrv)` |

### Post-Build: CLAUDE.md and build-notes.md Updates Required Per Phase

Each phase must update both files in the same commit:

| Phase | CLAUDE.md changes | build-notes.md changes |
|-------|------------------|----------------------|
| P | Update `daily-brief/route.js` description (add window param) | Move Phase O spec to Phase Log |
| Q | Add `my_week` table to DB Tables section; add `/life-hub/my-week/page.js` to directory; remove meal-plan/page.js; update sidebar description; remove weekly_schedule UI from goals/page.js note | Add `my_week` to Database Tables; move My Week spec to Phase Log; update Future Features (remove Meal Plan references) |
| R | Update workouts section (Day Hub page, stretches URL, sidebar 4 items); mark stretching/page.js as retired | Move Day Hub spec to Phase Log; update workout_logs table (coaching_feedback_read_at); update stretch_logs table (context column) |
| S | Add push_subscriptions + push_notification_log to DB Tables; add daily-push Edge Function; update daily_briefs table description (window column) | Move Phase M spec to Phase Log; update daily_briefs table description; update Security Status table (add push notification security rows) |
| T | Update sleep/page.js description | Phase Log entry |
| U | Update weekly-wrap/route.js description; update history/page.js description | Phase Log entry |
| V | Update nutrition/page.js description (streak chip) | Phase Log entry |
| W | Update measurements/page.js description (trajectory card) | Phase Log entry |
| X | Update nutritionUtils.js exports (NUTRIENT_UNITS, formatNutrientWithDV) | Phase Log entry |
| Y | Update generate-coach-memory Edge Function description | Phase Log entry |

**Standing Rule (enforced every session):** Before finalizing any new feature spec, scan ALL existing Future Features items and the extended queue below. If a new idea correlates with, conflicts with, duplicates, or depends on anything already specced → STOP. Ask the user before writing anything new. This prevents designing features in isolation that later fight each other or unknowingly duplicate work.

---

### Step 21 — Goal Progress Velocity (G)

**Status:** 💬 Discussed — Design session required before building. See design notes below.

**The core value:** Right now, goals are labels ("lose weight"). The user picks a goal, sees a TDEE number, and has no visibility into whether they're on pace, off pace, or pointed at the wrong target entirely. Goal velocity turns that label into a live trajectory: "At your current rate, you'll reach your target weight in 19 weeks. You're 3 weeks ahead of schedule."

**The problem that must be solved first — Goals 2.0:**
Current goals setup captures labels, not computational targets. "Lose weight" with a target weight of 180lbs set 6 months ago may no longer reflect what the user actually wants. Before projecting velocity toward a goal, the goal itself must be well-defined, understood by the user, and confirmed by the AI.

**Why a separate design session is required before building:**
- Users often set a goal without understanding what it implies (1lb/week loss = 500 cal deficit/day permanently)
- Users who don't have tracking tools (food scale, tape measure, smart watch) may have goals that require data they can't produce
- AI-assisted goal confirmation is the right UX but needs careful design — see Goals 2.0 notes below

**What Goal Velocity includes (once Goals 2.0 is ready):**
1. **Weight trajectory card** on the Goals/Measurements page: plot actual weight measurements against a projected trend line toward target weight. Show weeks ahead/behind. If no weight data for 14+ days, show "Update your weight to see your trajectory" prompt.
2. **Pace signal in Daily Brief:** "You're averaging -0.6lbs/week over the last 4 weeks. Your target is -1.0lbs/week. Closing the gap is a protein + deficit alignment issue — you're hitting your calorie target but protein often falls short, which affects muscle retention during loss."
3. **Recomp signal:** If waist is trending down AND arms are trending up AND weight is flat → "You're in active recomposition. Don't chase the scale right now — this is the goal working."
4. **Velocity formula:** Use last 28 days of weight measurements (minimum 4 data points). Linear regression gives lbs/week rate. `weeksToGoal = (currentWeight - targetWeight) / rate`. Show as range (min/max based on variance in the trend).

**Watch out for:**
- Negative velocity framing: never show "you're 8 weeks behind" without context. Always explain why (data gap, plateau, diet adherence pattern) and what one action closes the gap.
- Missing data: if user has 0–3 weight measurements, don't project — show "log weight a few more times to see your trajectory."
- Users not on a weight goal: velocity doesn't apply to "build strength" or "run a 5k" goals — skip the weight trajectory card entirely for those users. Show a strength velocity metric instead (PR progression rate for main lifts).

---

### Goals 2.0 Design Notes (prerequisite to Step 21 + long-term foundation)

**Status:** 💬 Design discussion required. Do not build Goal Velocity until this is resolved.

**The problem with current goals setup:**
- User picks "lose weight" + enters a target weight → system computes TDEE − deficit → done
- No confirmation that the user understands what that deficit means in practice
- No account for users who don't have the tools to track progress accurately
- No clarifying questions — user says "lose weight" and AI accepts it as a complete goal
- Goals can be set once and become stale (target set 6 months ago at a different weight)

**What Goals 2.0 must solve:**

*1. AI-assisted goal clarification (chat interface):*
Instead of dropdowns → user types a free-form goal statement in a text field: "I want to lose belly fat and get stronger."
AI responds with clarifying questions:
- "When you say lose belly fat, are you focused on the scale going down, or more on your waist measurement shrinking? These are related but the best strategy differs slightly."
- "You mentioned getting stronger — are you currently lifting weights, or would you be starting from scratch?"
User answers each question conversationally. AI synthesizes answers into computational targets before saving.
Before saving, AI shows a confirmation card: "Based on what you told me: [exact strategy]. Does this match what you're going for?"
User confirms → goals_profiles updated. User corrects → AI asks one more follow-up.

*2. Equipment/access awareness:*
AI must ask: "Do you have a food scale to weigh portions?" → If no → calorie targets are estimates; logging accuracy will be lower; AI must caveat nutrition commentary accordingly and not make precise statements about deficits.
"Do you have a tape measure?" → If no → body measurement goals can't be tracked; AI must note this and suggest proxy measures (how clothes fit, photos).
"Do you have a bathroom scale?" → If no → weight trajectory (Step 21) is impossible; AI must route around it.
Store these as boolean fields on `goals_profiles`: `has_food_scale`, `has_tape_measure`, `has_bathroom_scale`. All three default to `true` for existing users (assume they have the basics). AI commentary adjusts based on these flags throughout the app.

*3. Regular goal re-confirmation:*
Once per month (or triggered by significant weight change), the Daily Brief (or a separate prompt) should ask: "You set your goal 6 weeks ago to reach 175lbs by April. You're at 181lbs now — do you want to update your target or timeline?"
This is a brief-level check-in, not a full setup re-run. One question, one answer, one DB update.

*4. Concern documented — users not understanding implications:*
When a user says "I want to lose 20lbs in 3 months," AI must be honest: "That's about 1.7lbs/week, which requires a ~850 calorie/day deficit. Most people find that difficult to sustain without hitting hunger. A more comfortable pace is 0.5–1.0lbs/week — would you prefer a longer timeline at a less aggressive deficit?" Let user decide but make the math visible.

**Not building yet.** Before Goals 2.0 is built, plan a dedicated design session covering the exact conversation flow, the data model changes, and how it integrates with the existing 5-step setup page.

---

### Step 22 — Sleep Debt Tracking (E)

**Status:** 📋 Specced, ready to build after Phase O (evening brief + daily_briefs migration)

**What it does:**
Accumulates a running "sleep debt" balance based on actual sleep vs the user's target (`goals_profiles.sleep_hours`). Displays it in the morning brief and optionally on the Sleep Tracker page.

**Formula:**
```
sleepDebtTonight = target_sleep_hours - actual_sleep_hours (last night)
rollingDebt7Day = sum of (target - actual) for last 7 days, floored at 0
```
A debt of 0 means the user is caught up or ahead. A debt of 5 hours means they've averaged 42 minutes short per night this week.

**Data source:** `health_sleep_sessions` for users with Google Health connected. `goals_profiles.sleep_hours` as the target. For users without Google Health: use the `sleep_hours` field from `daily_checkins` (manual entry). If both are null, skip sleep debt calculation entirely.

**Where it surfaces:**

*Morning brief:*
- Debt < 1 hour: mention briefly if relevant to low energy check-in. "Your sleep has been on target this week."
- Debt 1–3 hours: "You're carrying about [X] hours of sleep debt from the past week. This tends to compound — energy and focus dip more each day it accumulates."
- Debt > 3 hours: leads the morning section. "You're carrying [X] hours of sleep debt from this week. That's the main driver of how you're likely feeling right now. One night of good sleep recovers about 25–30% of short-term debt — tonight matters more than usual."

*Missing check-in data (no morning energy rating):*
If it's past noon and no morning check-in was logged AND sleep debt > 2 hours, the afternoon brief should note: "I noticed you didn't do a morning check-in — if today has felt off, that's likely the sleep debt talking."
**Do not show a prompt asking for the missed morning check-in.** That's annoying. Just acknowledge it in the afternoon brief naturally.

*Sleep Tracker page:*
Add a "Sleep Debt" stat card showing `rollingDebt7Day` with a color indicator: green (0–1hr), yellow (1–3hrs), red (3+hrs). Include a one-line ℹ explanation: "Short-term sleep debt (accumulated over 7 days) affects reaction time, hunger hormones, and recovery. It recovers faster than chronic debt — 2–3 nights of full sleep typically clears it."

**Watch out for:**
- `sleep_hours` from `daily_checkins` is the user's self-reported actual sleep — it's already in hours (NUMERIC 4,1). `health_sleep_sessions` stores total_duration_minutes. Convert: `actual_hours = total_duration_minutes / 60`.
- Don't inject sleep debt into every AI route — it only belongs in the morning brief, afternoon brief (debt > 2 hours), and evening brief (debt > 3 hours, because tonight matters). Don't inject into nutrition commentary, workout coaching, etc.
- HRV is bonus data for sleep quality context but sleep debt calculation uses duration only. HRV can accompany the callout but is not part of the debt formula.

---

### Step 23 — Workout Volume Tracking (A)

**Status:** 📋 Specced, ready to build after Day Hub (Step 22 in existing queue)

**The problem:** Current workout history shows sessions and PRs but has no concept of volume over time. A user training harder this month than last month has no visibility into that — the data is there but unread.

**What it adds:**
1. **Weekly volume metric:** Total sets × weight × reps (volume load) per muscle group per week. Stored in coach_memory as a baseline ("User's baseline weekly back volume is ~12,000 lbs — current week is 14,200 lbs, tracking 18% above baseline").
2. **Volume trend in Weekly Wrap:** "Your total training volume this week was 42,000 lbs across all exercises — up 15% from your 4-week average. That's a meaningful increase; watch recovery signals this week." Requires `workout_log_sets` data already collected.
3. **Volume-by-muscle-group chart on history page:** Simple bar chart — chest/back/legs/shoulders/arms per week, 4-week comparison. Shows if the user is consistently under-training a group.
4. **Coach Memory integration:** The weekly Edge Function reads `workout_log_sets` and computes per-muscle-group volume. Writes observations like "Leg volume (12,000 lbs avg) is consistently 40% lower than push volume (20,000 lbs avg) — potential imbalance building." This feeds into Daily Brief and weekly wrap commentary.

**Data already collected:** `workout_log_sets` has `exercise_name`, `weight_lbs`, `reps`, `set_type`. Volume formula: `SUM(weight_lbs × reps) WHERE set_type = 'working'` per muscle group per week. Muscle group can be derived from joining to `exercises` table on `exercise_name`.

**Watch out for:**
- Bodyweight exercises have `weight_lbs = 0`. Volume for push-ups = 0 × reps = meaningless. Use rep count as a proxy for bodyweight exercises: track reps only, don't mix with weighted volume in the same chart.
- Exercise names in `workout_log_sets` are denormalized strings. The join to `exercises` table must handle name mismatches (mid-workout added exercises, custom names). Best approach: fuzzy match or just skip unmatched exercises rather than crash.

---

### Step 24 — Workout Plan Auto-Progression (C)

**Status:** 📋 Specced, ready to build in same session as Step 23 (they share data patterns)

**Design principle:** Auto-progression must be a suggestion, never automatic. The user controls their plan. The AI notices when progression may be appropriate and presents it on the Day Hub completion screen or in the morning brief.

**Rep consistency signal (the correct readiness indicator):**
- Do NOT use post-workout difficulty rating to judge individual exercise readiness. Difficulty is workout-level (how the whole session felt), not exercise-level.
- Instead: track completion rate per exercise across the last 2 sessions.
- "Clean completion" = user hit the TOP of the rep range on ALL working sets for that exercise in that session.
- "Near completion" = hit the top on 2/3 or more working sets.

**Progression rules:**
```
2 consecutive clean completions at current weight → suggest adding weight (5lbs for upper body, 10lbs for lower body as defaults)
2 consecutive clean completions + post-workout difficulty was 5/5 (max effort) → suggest progression but note "you know it's possible — hold one more session to confirm it's repeatable, not a peak day"
Rep count declined across sets within a session (e.g. 12 → 10 → 8) → not ready; hold current weight
Rep count inconsistent across sessions → not ready; hold
```

**Where the suggestion surfaces:**
1. **Morning brief (training day):** "Yesterday's bench press — you hit 12 reps on all 3 sets at 135lbs. That's two consecutive clean completions. You may be ready to move to 140lbs."
2. **Day Hub workout phase:** Each exercise card shows "Suggested: ↑ to 140lbs" chip next to the exercise name on progression-ready exercises. This is the primary surface — it's right where the user plans their sets.
3. **Post-workout completion screen:** "You hit 12/12 on all bench sets again. Moving to 140lbs next session looks right."

**The suggestion is the deliverable — not an auto-update.** Suggestions live in component state. If the user wants to apply it permanently, they use the existing "Edit Plan" flow or regenerate a plan section. The suggestion does NOT write to `workout_plans`.

**Data needed:**
- `workout_log_sets`: last 2 sessions per exercise, set_type='working', weight_lbs, reps, rep_range
- Parse `rep_range` (stored as "8-12" format) to get `topOfRange`
- Clean completion: all working sets have `reps >= topOfRange`

**Coach Memory integration:**
When a progression suggestion is generated, the weekly Edge Function writes it to coach_memory: "User has hit clean completions on barbell rows at 185lbs for 2 sessions. Progression to 190lbs is recommended." This way the morning brief can reference it without recomputing from raw set data each time.

**Watch out for:**
- Rep range parsing: "8-12" → `parseInt('12')`. Handle edge cases ("8" single number, "AMRAP", null).
- "2 consecutive sessions" means 2 training days for that specific exercise — not 2 calendar days. An exercise trained once/week needs 2 training weeks.
- Deload weeks: if coach_memory notes user is fatigued or sleep debt is > 3 hours, suppress progression suggestions for that day even if the rep data says ready.

---

### Step 25 — Food Logging Streak (I)

**Status:** 📋 Specced, low complexity, high motivation value

**The problem:** There's no positive feedback loop for consistent logging. Users who log 5 days straight have no visibility into that consistency, and no gentle signal when the streak breaks.

**What it adds:**
1. **Logging streak counter** on the Nutrition page (near the page header or under the calorie ring): "🔥 7-day logging streak." Definition: "logged" = 3+ food entries OR 1,200+ calories logged for that day. Not punitive — one missed day breaks the streak but doesn't erase history.
2. **Personal best badge:** "🏆 New record — 21 days straight" when user beats their previous longest streak. Shown once per new record as a brief toast.
3. **Streak context in coach_memory:** The weekly Edge Function notes logging consistency patterns. "User logs consistently on weekdays (87% of days) but drops to 23% on weekends. Weekend log gaps mean weekend nutrition data is unreliable." This gets injected into Daily Brief and Monthly Wrap automatically.
4. **Daily Brief nudge (when streak at risk):** If it's 7pm and no food logged today AND user has a 5+ day streak, the evening brief includes: "You haven't logged yet today — worth a quick backfill if you're tracking. Your [N]-day streak is still active until midnight."

**Implementation:**
- Streak computed client-side from `food_log_entries` query on nutrition page load: `SELECT DISTINCT date FROM food_log_entries WHERE user_id = X ORDER BY date DESC`. Walk backwards from today counting consecutive days where `entries.length >= 3 OR total_calories >= 1200`.
- Personal best: store in `localStorage` as `food_log_streak_best` (an integer). On each load, compare current streak to stored best. If current > stored best → update localStorage + show toast.
- No new DB table needed. Streak is computed from existing data.

**Watch out for:**
- Timezone: `date` in `food_log_entries` is the user's local date (EST stored as text). Comparing "today" to the most recent logged date must use the same timezone reference.
- Don't show "streak broken" as a negative message. Simply reset the counter. The streak is a positive signal; its absence is just neutral.

---

### Step 26 — Phase M: Push Notifications + Three-Brief System

**Status:** 📋 Fully Specced (see Master Build Plan Phase M above for complete technical spec)

**Prerequisites before building:**
1. Phase O must be built first — `daily_briefs` UNIQUE constraint migration from `(user_id, date)` to `(user_id, date, window)`. This is a breaking change.
2. Evening brief route and content must exist before M-B wires push into it.

**Phase M-0 — daily_briefs schema migration (prerequisite):**

```sql
-- Step 1: add column with default (safe — no constraint yet)
ALTER TABLE daily_briefs ADD COLUMN window TEXT DEFAULT 'morning';

-- Step 2: backfill all existing rows
UPDATE daily_briefs SET window = 'morning';

-- Step 3: drop old unique constraint
ALTER TABLE daily_briefs DROP CONSTRAINT IF EXISTS daily_briefs_user_id_date_key;

-- Step 4: add new unique constraint
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_user_id_date_window_key UNIQUE (user_id, date, window);

-- Step 5: add check constraint
ALTER TABLE daily_briefs ADD CONSTRAINT daily_briefs_window_check CHECK (window IN ('morning', 'afternoon', 'evening'));
```

All 5 steps in ONE migration — never split them (step 4 fails if step 2 didn't run first).

**Files that touch `daily_briefs` and must be updated in the same migration commit:**
- `src/app/api/life-hub/daily-brief/route.js` — GET: add `?window=` param (default 'morning'); POST: accept `window` in body, include in upsert with new `onConflict: 'user_id,date,window'`
- `src/app/life-hub/page.js` — add `?window=morning` to brief fetch
- Any future evening/afternoon brief generators inherit the new schema automatically

**Summary of remaining Phase M work:** See the full Phase M spec in the Master Build Plan section above. It covers M-A (VAPID keys, push_subscriptions table, subscribe route, Settings UI, service worker), M-B (wiring push sends into brief generators), and M-C (nudge Edge Function). All of that spec stands — the Phase M-0 migration documented here is the additional prerequisite discovered when designing the three-brief system.

---

### Step 27 — Coach Memory Edge Function Upgrade

**Status:** 💬 Discussed, spec in progress

**Current state:** The `generate-coach-memory` Edge Function runs weekly and generates 5–10 observations. It works but doesn't yet benefit from My Week data (Step 28) or the extended brief system (Step 26).

**What this step adds:**

*A. My Week context injection:*
Once My Week (Step 28 below) is built, the Edge Function should read the user's My Week entry for the current week and inject it as additional context. This allows observations like: "User's My Week shows they have commuting commitments on Tuesday and Thursday — their workout logging gaps on those days are schedule-driven, not motivation gaps."

*B. Brief pattern analysis:*
After 4+ weeks of morning briefs existing, the Edge Function should analyze patterns in what the brief has been noting repeatedly. If the morning brief has mentioned "protein under target" 12 of the last 14 days, that's a persistent pattern worth a coach_memory observation. The Edge Function currently doesn't read `daily_briefs` — add it to the 90-day data pull.

*C. Conversation signal integration:*
When the Keep Talking chat feature (Phase H) has accumulated conversation data, the Edge Function should read any signals stored from those conversations (applied suggestions, push-backs, body part mentions). This bridges ephemeral conversations into long-term memory. Requires a `conversation_signals` table or similar — defer this part until Phase H has been live for a few weeks.

---

### Step 28 — My Week Page (replaces existing Meal Plan page)

**Status:** 💬 Discussed, design complete, ready to spec for building

**Decision:** The existing `/life-hub/nutrition/meal-plan` page (food-only weekly planning grid) is retired entirely and replaced by "My Week" — a broader weekly context hub that becomes the primary input for all brief windows. This is not an upgrade to meal plan; it is a different feature with a different purpose.

**What My Week is:**
A place where the user tells the AI what their week looks like BEFORE it happens. Not after-the-fact logging — forward-looking context. The AI uses this as the primary context lens for all three brief windows throughout the week.

**What users enter in My Week:**

```
For each day of the week:
  - Estimated meal times (breakfast: 7am, lunch: 12pm, dinner: 6:30pm)
  - Workout time (if workout day): specific time + duration estimate
  - Work schedule: which activity type (from existing weekly_schedule field — pulls in automatically)
  - Other commitments: short text field ("dentist at 2pm", "kids' soccer at 5pm", "long commute Tuesdays")
  - Notes/context: anything else the AI should know ("planning to eat out for dinner Wednesday", "might be traveling Friday")
```

**Why this matters for AI quality:**
Without My Week:
- Morning brief: "You have a workout today."
- With My Week: "Your workout is at 6pm today. You have a dentist at 2pm and dinner planned out. That means your pre-workout fuel window is 3:30–4:30pm — you want 30–40g carbs in that window. Your dental appointment is before that, so eat before 1pm."

The specificity difference is the difference between a generic AI response and a genuine personal assistant.

**How briefs use My Week data:**
My Week entry for the day is fetched alongside all other brief context. Every brief window gets:
- `scheduled_meal_times` (breakfast/lunch/dinner as HH:MM strings)
- `workout_scheduled_at` (HH:MM or null)
- `commitments` (free text)
- `day_notes` (free text)

These are injected into the brief system prompt as: "TODAY'S SCHEDULE (user-provided): [formatted schedule block]"

**UI design:**
- Week view (Mon–Sun columns) with date headers
- Each day column has expandable sections: ⏰ Meal Times, 🏋️ Workout, 📅 Commitments, 📝 Notes
- Quick-fill patterns: "Same as last week" button copies previous week's entry
- Workout time auto-populates from today if a workout was logged at that time last week (learning pattern)
- Overview card at the top of Life Hub home: "This week at a glance" — shows committed times and any notes for today

**DB:**
```sql
CREATE TABLE my_week (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  week_start DATE NOT NULL,  -- always Monday
  day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),  -- 0=Mon
  breakfast_time TIME,
  lunch_time TIME,
  dinner_time TIME,
  workout_time TIME,
  workout_duration_min SMALLINT,
  commitments TEXT,
  day_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, week_start, day_of_week)
);
ALTER TABLE my_week ENABLE ROW LEVEL SECURITY;
CREATE POLICY "user_own" ON my_week USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
```

**Sidebar placement:** Under Overview section (alongside Dashboard, Weekly Wrap, Monthly Wrap). Remove "Meal Plan" from Nutrition dropdown entirely (the page is retired).

**Existing meal_plans + meal_plan_entries tables:** Keep them for now (don't drop). The food-level meal planning that was on that page is not being migrated anywhere — it's just retired. If users want food planning, they use the Nutrition → Food Log. The meal plan data remains in the DB but the UI is removed.

**Watch out for:**
- `week_start` must always be Monday. Use the same `getMonday()` helper already in the weekly-wrap route.
- My Week data becomes stale quickly (what you planned Monday may change by Wednesday). The brief should read it but never present it as "what happened" — always frame it as "what you had planned." Distinguish: "You had dinner scheduled for 6:30pm — if you ate around then, that timing is solid for muscle protein synthesis overnight."
- The food-level meal plan grid (the part being retired) will break if anything still imports from `meal_plans` or `meal_plan_entries`. Audit before removing the page.
- `commitments` and `day_notes` are user-supplied free text → wrap in `<user_input>` tags in all AI prompts.

---

### Brief Format Spec — Extended Depth Guidelines

**Status:** 📋 Design approved. Apply when building Phase M (three-brief system) and any brief content upgrades.

**Approved length targets:**
- Morning brief: ~500–700 words (substantially longer than the current single-paragraph format)
- Afternoon brief: ~400–500 words
- Evening brief: ~400–500 words

The existing brief is too conservative — the AI has access to rich data but underuses it. The goal is a brief that feels like reading a note from a coach who actually studied your week, not a quick summary card.

**What each window must include:**

**Morning brief — required sections (in this order):**

1. *Sleep + recovery opening:* Sleep score, resting HR, HRV if available. Translate these into plain English: "Last night was a 68 — your body got solid deep sleep (72 minutes) which is above your average. HRV held at 44ms, which is in your normal range. Recovery looks good."
2. *Sleep debt context (if accumulated):* Reference Step 22. "You've had a tough sleep week — cumulative debt around 3.5 hours since Monday. Today will likely feel better than yesterday but not your sharpest."
3. *Work schedule context:* Read `weekly_schedule` for today's day. "You've got desk work today — your occupational steps will be low. That means your intentional movement matters more today than on your active work days."
4. *Today's nutrition plan:* Estimated calorie target, protein target, meal timing from My Week if set. "Your eating window looks like breakfast at 7am, lunch at noon, dinner at 6:30. With that schedule, hitting 160g protein means roughly 40g at each meal plus a mid-afternoon snack."
5. *Yesterday's nutrition close-out (brief):* "Yesterday you landed at 1,850 calories and 112g protein — 48g under target on protein. That gap is worth closing today."
6. *Hydration target:* Personalized based on day type and step forecast. "Desk day at normal activity — 80oz is your baseline. If you hit the gym this afternoon as planned, add another 16oz."
7. *Step-count-based hydration adjustment (key new spec):* When step patterns suggest higher activity, brief must call it out specifically. Example: "I can see from yesterday's intraday data that you gained 6,000 steps between 9am and 11am — that kind of occupational activity at work warrants being at 60oz of water by noon. Today looks similar based on your schedule, so front-load water in the morning."
8. *Supplement timing:* When My Week has a workout time set, supplement pre_workout timing aligns to that window. "Your workout is at 6pm. Pre-workout supplements (creatine, caffeine if you use it) are best taken 30–45 minutes before — so around 5:15pm."
9. *Workout context + auto-progression suggestion (if applicable):* What's on the plan today, any progression suggestions from Step 24. "You have a push day today — bench, overhead press, lateral raises. From your last two sessions, your bench press has hit 12 reps on all 3 sets at 135lbs. That's two clean completions. Today might be the day to try 140lbs on your first set and see how it feels."
10. *Stretch recommendations:* What dynamic stretches are recommended pre-workout and why. "Before starting, 10 minutes of dynamic upper body — chest openers, shoulder circles, scapular wall slides. Your shoulders are the primary joint in today's push movements — opening them reduces impingement risk."
11. *Forward-looking close:* One thing to watch today. "Today's main priority: close the protein gap from yesterday. If lunch and dinner each hit 50g, you're there."

**Afternoon brief — required sections:**

1. *Pace check:* Where are calories, protein, and water right now vs target. "You're at 1,100 calories and 68g protein by 1pm. Pace is slightly behind on protein but manageable — dinner can close it."
2. *Step-count hydration adjustment:* Current step count + hydration recommendation. "You're at 7,200 steps by 1pm — that's more movement than your desk-work days usually show at this time. Bump your water target to 96oz today and aim to be at 64oz by now."
3. *Work context (if active_work day):* "Those 7,200 steps have mostly been occupational — warehouse work, on your feet since 8am. That's real exertion. Your body is burning more than your TDEE formula assumes. If you feel hungrier than usual, that's accurate — you've earned extra fuel today."
4. *Pre-workout fuel window (if workout scheduled today):* What to eat, when, how much. Specific — not generic. "Your workout is at 6pm. Your fuel window is 3:30–4:30pm. You want 30–40g carbs (a banana + rice cake, or Greek yogurt + granola) and 20–30g protein. Don't eat anything heavy after 4:30pm — digestion competes with workout performance."
5. *Energy check-in context:* If morning check-in was logged, reference it. "You were at a 3/5 this morning — that typically means an energy dip around 2–3pm for you. A small carb snack before that window helps bridge it."
6. *One actionable close:* The single most important thing to do in the next 2 hours.

**Evening brief — required sections:**

1. *Day close-out:* Final calorie + protein count, water total, steps total. Tone: neutral-positive, never scolding. "Today came in at 2,180 calories and 138g protein — 22g short on protein. Steps at 9,400 — solid for a desk day."
2. *Workout close-out (if workout happened):* Quick summary of what was logged, coaching note if available. "Push day done — 52 minutes, you hit all your main sets. Coaching feedback suggests [X]."
3. *Sleep debt context (if relevant):* "You've got about 2 hours of sleep debt from this week. Tonight is important. Aim for 8 hours if you can."
4. *Recovery setup:* Specific evening actions. "Magnesium at 9pm — it takes 45 minutes to work. If you had a heavy leg day, L-theanine also helps with sleep onset. No caffeine after 2pm was a good call today based on what you logged."
5. *Bedtime stretch reminder:* "10 minutes of static stretching before bed — hip flexors and thoracic spine especially if you were at a desk all day. That'll activate your parasympathetic system and shorten your sleep onset."
6. *Tomorrow's preview (one sentence):* "Tomorrow is a rest day — your brief will focus on recovery signals and preparation for Thursday's leg day."

**Key voice principles for all windows:**
- Name real numbers. "You logged 68g protein" not "you had some protein today."
- Name real foods when available. "The chicken at lunch" not "your meal."
- Acknowledge work activity when step data shows occupational spikes. "I can see you've been on your feet at work — those 8,000 steps by 10am aren't gym steps, they're workday steps, and they count for hydration and energy needs."
- Never say anything is "great" generically. Either cite why it's great or skip the adjective.
- The supplement timing must align to My Week workout time, not a generic "pre-workout window."
- Always include a stretch section in morning (pre-workout recommendations) and evening (bedtime routine).

---

### Callout Card Consolidation Plan

**Status:** 📋 Design approved. Implement as part of the three-brief system build (Phase M + Step 26).

**Cards to MOVE to briefs (remove from pages):**
These cards currently appear on-page as floating callouts. They create visual clutter and duplicate information that should live in the AI coach's voice. Move their logic into the brief generation system and remove the on-page cards.

| Card | Current Location | Move to |
|------|-----------------|---------|
| Micronutrient awareness card (over 150% DV, under 20% by 3pm, absent 3+ days) | `src/app/life-hub/nutrition/page.js` | Morning brief (persistent patterns) + Afternoon brief (time-sensitive) |
| Pre-workout meal advisor banner | `src/app/life-hub/nutrition/page.js` | Afternoon brief (fuel window timing) |
| Post-workout meal advisor banner | `src/app/life-hub/nutrition/page.js` | Evening brief (protein synthesis window) |
| Fatigue signal callout | `src/app/life-hub/workouts/page.js` | Morning brief (energy check-in context) |
| Hydration reminder banner | `src/app/life-hub/workouts/log/page.js` | Afternoon brief (step-count hydration adjustment) |
| Drink timing callout | `src/app/life-hub/health/water/page.js` | Afternoon brief (hydration timing) |

**Cards to KEEP on-page (these require direct user action and don't belong in briefs):**

| Card | Location | Why it stays |
|------|----------|-------------|
| TDEE calibration card | Nutrition page | Requires user to Accept or Dismiss — an action that can't happen in a brief |
| Dietary warning chips | Food search/log | Must appear inline with food choices at decision time |
| Monthly Wrap "available" notification | Life Hub sidebar/home | Navigation link — not a coaching insight |
| Recovery Score widget | Life Hub home | Primary data display, always-on |
| Post-workout coaching card (completion screen) | Workout log page | Tied to the post-workout moment; brief is too late |
| Check-in insight toast | Check-in sheet | Fires at check-in time, not brief time |
| Stack Interactions card | Supplements page | Reference content, user-controlled |
| DailyLogReview popup | Morning (layout) | Interactive retrospective with action buttons — can't be a brief |

**Implementation note:** When removing on-page callout cards, don't delete the data computation logic — move it to the brief generation route where it belongs. The computations are correct; just the display surface changes.

---

### HRV Treatment Policy

**Status:** Established fact — all new features must follow this.

**The situation:** HRV infrastructure in the app is correct. `sync/route.js` fetches `daily-heart-rate-variability` from Google Health API and writes `hrv_rmssd` to `health_heart_rate_daily`. The issue is device-level: Pixel Watch and most Wear OS devices do not expose HRV to the Google Health API even if the watch's own app shows it. This is a Google/OEM limitation, not a code bug.

**Policy for all new features:**
1. Always null-handle HRV. `hrv_rmssd` may be null for any user at any time — never assume it has a value.
2. When HRV is null, show `—` in the UI (not 0, not "N/A" — just a dash).
3. When HRV is null in AI context, omit it from the prompt entirely rather than injecting "HRV: null" which confuses AI output.
4. When HRV is available (non-null), use it as bonus context — it's high signal but not required signal.
5. Never build a feature where HRV is a required input. It must always be optional.
6. Inform users with a subtle label: "HRV requires a compatible smartwatch." Do not imply HRV absence is a setup error.

---

### Supplement Timing Alignment (My Week Integration)

When My Week (Step 28) is built and includes `workout_time` per day, supplement timing in briefs must align to that specific time rather than a generic pre-workout window.

**Rule:** When `my_week.workout_time` is set for today, calculate:
- `pre_workout_window = workout_time - 45 minutes`
- Supplements with `timing = 'pre_workout'` → "Take creatine at [pre_workout_window]"
- Supplements with `timing = 'morning'` → "Take in the morning with breakfast"
- Supplements with `timing = 'with_meals'` → Match to scheduled meal times from My Week

This is a brief-generation rule, not a separate feature. It applies automatically once both My Week data and supplement stack data are available in the brief route.

**Injection pattern in daily-brief/route.js:**
```js
const suppTimingBlock = supplements.map(s => {
  if (s.timing === 'pre_workout' && workoutTimeToday) {
    const preTime = subtractMinutes(workoutTimeToday, 45)
    return `${s.name} (${s.dose}) — take at ${preTime} (45min before workout)`
  }
  if (s.timing === 'morning') return `${s.name} (${s.dose}) — with breakfast`
  return `${s.name} (${s.dose}) — ${s.timing}`
}).join('\n')
```

### Phase 67c — Audit cleanup — Complete
- `water/page.js`: Removed dead `quickLogSavedDrink` function (direct-log bypass left over from before Phase 67; never called — all drink logging now goes through LogConfirmModal)

### Phase 67b — UX Fixes (Build a Meal button + libraryOnly saved foods) — Complete
- `nutrition/page.js`: Added "🍳 Build a Meal" button above SavedFoodsTab on My Favorites tab; calls `setMealBuilderModal(true)` directly so user can always access MealBuilderModal without going through AddFoodModal
- `SearchModal.js`: Hide "⭐ Saved Foods" section when `libraryOnly=true` — prevents already-saved foods from appearing when user is adding new foods to their library

### Phase 67 — All Logging Flows Through LogConfirmModal — Complete
- `LogConfirmModal`: Added `mode="drink"` with editable caffeine (mg) and water (oz) inputs; added `initialServings`/`initialSlot` props for pre-fill; added `extra` prop for parent-injected content (e.g. save checkbox); drink mode uses purple Log button
- `SavedFoodsTab`: Repeat button (↺) now opens LogConfirmModal pre-filled with last servings + slot instead of auto-logging
- `AddFoodModal`: Search tab "Log" button, AI preview "Log" button, and manual tab "Log" button all open LogConfirmModal before logging; save-to-lib and my_food_id logic handled in callbacks
- `add-food/page.js`: Search "Log" button opens LogConfirmModal; callback handles save-to-lib then logs
- `water/page.js`: Search result drinks now open LogConfirmModal in `mode="drink"` with save-to-favorites checkbox via `extra` prop; saved drink chips already used LogConfirmModal, now also use `mode="drink"` for editable caffeine/water

### Phase 66 — Universal LogConfirmModal — Complete
- New component: src/components/nutrition/LogConfirmModal.js — bottom-sheet modal with food name/brand, macro grid (live-updating with servings), non-null micros as chips with DV%, servings input, time picker, meal slot selector chips, Log/Cancel buttons
- SavedFoodsTab.js: replaced inline expand-to-log with LogConfirmModal (Log button opens modal); removed inline servings/time/slot UI from each row; removed FoodIntelCard import
- add-food/page.js: favorites tab now taps to open LogConfirmModal instead of expanding inline; AI preview "Log" also opens modal
- water/page.js: saved drink chips now open LogConfirmModal (slot='drink') instead of auto-logging; water tracking updated after modal confirm
- AddFoodModal.js: favorites tab Log button opens LogConfirmModal instead of inline expand; modal closes after confirm

### Phase 65 — Category picker + drinks sub-tab fix — Complete
- nutrition/page.js: removed `!f.is_drink` filter — all myFoods now passed to SavedFoodsTab; categorizeFoods() handles sub-tab sorting
- nutritionUtils.js: added FOOD_CATEGORIES, foodToCategory(), categoryToFlags() exports
- EditFoodModal.js: category picker (4 chips: Food/Meal | Drink | Snack | Ingredient) at top of form; category saved on edit
- AddFoodModal.js: replaced is_drink/is_snack/is_ingredient checkboxes with unified category picker
- add-food/page.js: category picker shown when saving search result to favorites
- SearchModal.js: category picker shown when saving to favorites

### Phase 64 — Log entry detail modal + DV% conversion hints — Complete
- Tap any food log entry on nutrition page → read-only modal with all macros + non-null micros, serving info, time logged
- Tap any drink entry on hydration page → same read-only modal
- All nutrient input fields now show live conversion hint (e.g. "200mg = 22% DV" or "20% DV = 180mg") below each field
- Applies to EditFoodModal, log-manual/page.js, water/page.js nutrient inputs

### Phase 63 — DV% ↔ mg toggle for all nutrient entry points — Complete
- Added DV% ↔ mg toggle to EditFoodModal.js, water/page.js (log + edit modals), and log-manual/page.js
- nutritionUtils.js DV constant extended: added vitamin_k_mcg: 120 and choline_mg: 550
- Toggle shows "% DV" button (switches to mg mode) and "mg" button (switches to DV mode)
- Nutrients without a standard DV (omega3_g, trans_fat_g, water_g, caffeine_mg) always show in their native unit
- DV% pattern: display = actual / DV[key] * 100; on change: actual = input * DV[key] / 100
- AddFoodModal.js already had this toggle — all other entry points now match

### Phase 62 — SavedFoodsTab sub-tabs + time picker for food and drink logging — Complete
- **Problem 1:** "My Favorites" tab on main nutrition page (SavedFoodsTab.js) had no sub-tabs — only add-food/page.js had them after Phase 61
- **Problem 2:** No way to log the time a food or drink was consumed — entries always defaulted to the current timestamp
- **Problem 3:** No way to edit the time on an existing log entry after the fact
- **SavedFoodsTab.js:** Added 5 sub-tab pills (🌟 All | 🍽️ Foods & Meals | 🥤 Drinks | 🍿 Snacks | 🥚 Ingredients) using `categorizeFoods()`; active tab persisted to `localStorage` key `favTab`; added `logTime` state with `nowTimeString()` default; time input shown in expanded log panel; `logged_time` passed to POST body
- **add-food/page.js:** Added `logTime` state and `nowTimeString()` helper; time input added to expanded favorites card panel; `logTime` resets to current time when a card expands; `logged_time` sent in logEntry
- **water/page.js:** Added `logDrinkTime` state to drink log modal with time input; added `editLogTime` state to edit log modal with time input; both send `logged_time` (and `date`) in their respective API calls
- **api/nutrition/log/route.js:** POST now extracts `logged_time` and sets `created_at = ${date}T${logged_time}:00` on insert; PATCH now extracts `date` and `logged_time` and sets `created_at` on update — enables retroactive time correction
- **CLAUDE.md:** Documented "Time Logging Pattern — `logged_time`" in Parallel Implementations section with 5-step requirement; all 3 entry points listed in sync table

### Phase 61b — Centralize shared nutrition logic, eliminate duplicate constants — Complete
- **Problem:** Nutrient key lists, MEAL_SLOTS, dietary rules, food categorization logic, and log-entry assembly were independently copy-pasted across 8+ files — high drift risk when adding nutrients
- **nutritionUtils.js:** Added `categorizeFoods(foods)` (splits by is_drink/is_ingredient/is_snack) and `buildFoodLogEntry(food, slot, sv, source)` (assembles food_log_entries object with all MEAL_NUTRITION_KEYS multiplied by servings) — now exported as shared utilities
- **add-food/page.js:** Now imports `MEAL_SLOTS`, `categorizeFoods`, `buildFoodLogEntry` from nutritionUtils; removed 14-line local duplicate of MEAL_SLOTS; logEntry() now delegates to buildFoodLogEntry; categorization uses categorizeFoods
- **AddFoodModal.js:** Now imports `categorizeFoods` and `buildFoodLogEntry`; categorization 4-liner replaced with 1-line destructure
- **meal-plan/page.js:** Removed 7-rule `MEAL_PLAN_DIETARY_RULES` duplicate and local `getMealPlanWarnings`; now imports `getDietaryWarnings` and `MEAL_SLOTS` from nutritionUtils; `MEAL_LABELS` derived from imported constant
- **api/nutrition/log/route.js:** Removed 10-key `MICRO_FIELDS` hardcode; now imports `MEAL_NUTRITION_KEYS` and derives MICRO_FIELDS dynamically — all 37 nutrient fields now covered (was missing 12 Phase 60 fields)
- **api/nutrition/my-foods/route.js:** Removed 26-key `ALL_NUTRITION_FIELDS` hardcode; now imports `MEAL_NUTRITION_KEYS` directly
- **CLAUDE.md:** Parallel Implementations section expanded with "What's Centralized" table, updated sync table, and complete New Nutrient Checklist (8-step)

### Phase 61 — Smart nutrient UI + Favorites sub-tabs fix + Hydration extended nutrients — Complete
- **Problem 1:** Sub-tabs from Phase 59 not visible on "Add to [Meal]" because those buttons navigate to `add-food/page.js` (standalone page), not `AddFoodModal`
- **Problem 2:** "Add to My Drinks" modal on Hydration page only had 10 nutrient fields — missing all 12 Phase 60 electrolytes/B-vitamins
- **Problem 3:** EditFoodModal loaded all 38 nutrient fields as empty rows — overwhelming wall of zeros
- **Fix 1 — add-food/page.js:** Added sub-tab pills (🌟 All | 🍽️ Foods & Meals | 🥤 Drinks | 🍿 Snacks | 🥚 Ingredients) to the Favorites section with count badges, smart defaults per slot, `localStorage` persistence; now loads ALL my_foods (not just non-drinks); numKeys extended with 12 Phase 60 nutrients
- **Fix 2 — EditFoodModal.js (Phase 60 rewrite):** New smart UI — starts showing only fields that already have values (`activeNutrients` Set); "+ Add nutrients" dashed button opens grouped chip picker (Minerals in blue, Vitamins in purple, Other in green); clicking a chip adds that nutrient row; × removes it; AI Fill always visible and auto-adds filled fields to active set; macros always shown in 2-col grid
- **Fix 3 — water/page.js:** "Add to My Drinks" modal now has same smart chip picker; `DRINK_EXTRA_NUTRIENTS` const (32 nutrients in 4 groups); `activeDrinkNutrients` Set + `showDrinkPicker` toggle; AI Fill auto-reveals filled fields; `saveNewDrink` writes all fields; `EMPTY_DRINK_FORM` includes all fields

### Phase 60 — Extended nutrient tracking (electrolytes + full B-vitamin panel) — Complete
- **Problem:** Couldn't log phosphorus, chloride, manganese, selenium, chromium, copper, iodine, biotin (B7), pantothenic acid (B5), niacin (B3), thiamine (B1), or riboflavin (B2) — critical for tracking electrolyte packets like Ultima Replenisher
- **DB migration:** 12 new NUMERIC columns added to `food_cache`, `my_foods`, `food_log_entries`, `meal_plan_entries`
- **nutritionUtils.js:** Extended `DV`, `MICRO_GROUPS` (Minerals now has 13 entries, Vitamins now has 12), `MEAL_NUTRITION_KEYS`, `TRACKED_MICRO_KEYS`
- **NutrientBars.js:** Updated `NUTRIENT_BAR_GROUPS` and `NUTRIENT_META` to render all new nutrients in the micronutrient panel
- **nutrients.js:** 12 new nutrient entries with full metadata (slug, key, rdv, goalTags, symptomTags, synergies, competitors, suppMatch, oneLiner) — now appears in Encyclopedia
- **search/route.js:** Extracts all 12 new fields from Open Food Facts (correct g→mg or g→mcg conversions per nutrient)
- **ai-micro-fill/route.js:** Updated prompt to request all 12 new fields; max_tokens bumped to 600
- **EditFoodModal.js:** All 12 new fields added to form with correct labels and units
- **encyclopedia/page.js:** 13 new color entries for new nutrient slugs

### Phase 59 — My Favorites sub-tabs in AddFoodModal — Complete
- **Problem:** All saved foods (drinks, ingredients, snacks, meals) mixed in one scroll — hard to find what you want
- **Solution:** Sub-tab pills inside the Favorites tab: 🌟 All | 🍽️ Foods & Meals | 🥤 Drinks | 🍿 Snacks | 🥚 Ingredients
- Count badges on each tab — `Drinks (3)` shows what's there at a glance
- Smart default: slot=drink auto-opens on Drinks; slot=snack auto-opens on Snacks; otherwise All
- Last-used sub-tab persisted in `localStorage` so reopening remembers your position
- Empty state per tab with context-aware hint (e.g. "Log drinks from Hydration page, or search and save here")
- Drinks properly excluded from all other tabs (`is_drink` flag checked)
- Manual entry now has 🥤 Drink checkbox (mutually exclusive with Ingredient/Snack); saves `is_drink: true` to my-foods
- Filter input still works within whatever sub-tab is active

### Phase 58 — nutrition/page.js component split (mobile OOM fix) — Complete
- **Problem:** 2,748-line single `'use client'` file caused Android to kill the tab (OOM) — full component tree parsed and registered on initial load
- **Solution:** Extracted 6 components into separate files + shared utility module
- `src/lib/nutritionUtils.js` — shared constants (`MEAL_SLOTS`, `DV`, `MICRO_GROUPS`, `MEAL_NUTRITION_KEYS`, etc.) and pure functions (`foodCompleteness`, `getDietaryWarnings`, `DIETARY_RULES`)
- `src/components/nutrition/FoodIntelCard.js` — AI food intelligence card
- `src/components/nutrition/EditFoodModal.js` — edit saved food modal (all 27 fields + AI micro-fill)
- `src/components/nutrition/SavedFoodsTab.js` — My Favorites tab with grouping, pinning, direct log
- `src/components/nutrition/NutrientBars.js` — micronutrient stacked bars (food + supplement)
- `src/components/nutrition/MealBuilderModal.js` — meal recipe builder
- `src/components/nutrition/SearchModal.js` — OFFs search + manual entry + AI fill
- `src/components/nutrition/AddFoodModal.js` — 3-tab add-food modal (Favorites / Manual / Search)
- `nutrition/page.js` reduced from 2,748 → ~700 lines; clean Vercel build confirmed

### Phase 57 — Performance quick wins — Complete
- **heart-rate/page.js:** SVG hover handler throttled to 20fps (50ms gate via `lastMoveTime` ref); replaced O(n) linear scan with binary search through sorted `chartPoints`; all derived SVG values (`avgPath`, `bandPath`, `yTicks`, `wStartX/wEndX`) wrapped in `useMemo` keyed on `[chartPoints, yMin, yMax]`; `xOf`/`yOf` wrapped in `useCallback`; `yMin`/`yMax` computed in a single `useMemo`; if 5-min data exists, `intraday` array discarded early to free memory — no need to hold 2× datasets simultaneously
- **workouts/log/page.js:** Exercise prefetch changed from `select('*')` to explicit column list — avoids fetching unused columns on the initial exercises batch load
- **measurements/page.js:** Added `useMemo` import; `WeightChart` function now memoizes `rawPath`/`avgPath` SVG strings and all intermediate calc values (`vals`, coordinate functions) in a single `useMemo` keyed on `[pts]` — paths only recompute when history data changes, not on every parent re-render (e.g. delete confirm modal open/close)
- **nutrition/page.js:** Added `useMemo` import; `SavedFoodsTab` grouping replaced 5 separate `.filter()` passes over `myFoods` with a single `useMemo` loop that builds all 5 groups (`pinned`, `loggedToday`, `loggedThisWeek`, `loggedOlder`, `neverLogged`) in one O(n) pass; memoized on `[myFoods, today]`
- **daily-brief/route.js:** Supplement interaction detection replaced 4 separate `suppList.filter(s => suppHasKw(...))` calls (each O(n×m)) with a single keyword-index build pass that groups supplements by keyword; `cafS` and `vitDS` built from Set union of keyword buckets — O(n) total instead of O(4n×m)

### Phase 56f — Security hardening (M1 + M3 + full audit fixes) — Complete
- **M1 (invite/redeem enumeration):** `invite/redeem/route.js` now checks rate limit (10/hr) before processing; error messages unified to "Invalid or already used code" — prevents authenticated users from distinguishing valid-but-used codes from invalid codes
- **M3 (recovery code brute force):** `2fa/use-recovery/route.js` now checks rate limit (5/hr) — blocks brute-force enumeration of bcrypt-hashed recovery codes
- **rateLimit.js:** Added `invite/redeem` (10/hr) and `2fa/use-recovery` (5/hr) to LIMITS; fixed fail-open bug to fail-closed on DB error
- **C1 (OAuth CSRF):** `health/connect` generates UUID state stored in httpOnly cookie (10min); `health/callback` validates state before code exchange — prevents CSRF token injection
- **H1 (barcode SSRF):** `nutrition/search/route.js` validates barcode against `/^\d{8,14}$/` before use; `encodeURIComponent` in OFF URL; returns 400 on bad format; `BarcodeScannerModal` also validates before calling `onResult`
- **H2 (prompt injection in chat routes):** `chat/route.js` filters roles to `['user','assistant']`, limits history to last 20 msgs × 2000 chars; `test-chat/route.js` added is_disabled check, sanitizes inputs, wraps in `<question_context>` + `<user_input>` tags
- **H3 (unprotected AI routes):** All AI routes now gated by `checkRateLimit` — 11 previously unprotected routes added including `workouts/exercise-chat`, `supplements/ai-fill`, `nutrition/ai-drink-fill`, `nutrition/ai-micro-fill`, `life-hub/daily-brief`, and 6 more
- **M4 (owner PIN in-memory lockout):** `owner/verify-pin/route.js` — lockout state moved from module-level variables to `api_rate_limits` DB table; survives serverless cold starts and redeploys
- **C3 (flag-question auth gap):** `flag-question/route.js` — auth guard moved to top of handler; whitelist validation on `feedback_type`, `cert`, `difficulty`; `feedback_text` truncated to 1000 chars

### Phase 56e — Servings/container editable + search results capped — Complete
- `log-manual/page.js`: servings_per_container is now an editable input field (pre-filled by AI, editable before saving); saved to My Favorites library when checked; "× 2.5 (whole container)" quick-fill button shown when value is set
- `nutrition/page.js`: capped all `results.map()` calls to `results.slice(0, 8)` in SearchModal and MealBuilder search — prevents unbounded DOM lists from crashing mobile

### Phase 56d — Standalone add-food page replaces inline AddFoodModal — Complete
- AddFoodModal was crashing the mobile tab when opened from any "Add [slot]" button — same OOM root cause as Edit Details
- New `/life-hub/nutrition/add-food?slot=breakfast` page handles the entire add-food flow off the heavy nutrition page
- Page has two tabs: ⭐ Favorites (filtered list with servings + whole-container button) and 🔍 Search (OFFs search + barcode scanner + AI estimate)
- "✏️ Enter food manually" button on both tabs navigates to existing log-manual page
- AI estimate flow on search tab: preview card with "Log It" + "Edit Details" (navigates to log-manual)
- All "Add [slot]", "Log Lunch", "Log Snack", and empty-slot dashed buttons now use `window.location.href` to navigate to add-food page
- Servings per container shown on both Favorites and Search result panels with "whole container" quick-fill button

### Phase 56c — Servings per container on log-manual page — Complete
- AI fill response includes `servings_per_container` (e.g. 2.5 for a can of soup) — now stored and displayed on the log-manual page
- Shows "(2.5 per container — log whole container)" hint next to the Servings input
- "log whole container" button pre-fills the servings field with the container count so macros are correctly multiplied

### Phase 56b — Edit Details hard navigation fix — Complete
- `router.push()` is a React client-side navigation — the current page's JS keeps running until the new page mounts, which on mobile is enough to crash the tab
- Changed "Edit Details" button to `window.location.href = ...` — this is a hard browser navigation that immediately halts all JS on the current page, freeing its entire RAM budget before the log-manual page loads

### Phase 56 — Barcode Scanner + AI Food Estimate Crash Fix — Complete
- **Barcode scanner added** to Nutrition food search (📷 button next to search input in AddFoodModal) and Drinks & Hydration drink search
- Native `BarcodeDetector` API only — no WASM polyfill (WASM caused OOM crashes on mobile); shows clear error on unsupported browsers
- Camera resolution reduced to 640×480 to minimize frame buffer memory; requires same barcode 3 consecutive frames before firing
- `onResultRef` pattern in `BarcodeScannerModal` — stores `onResult` in ref so `useEffect` dependency array is `[]`, preventing runaway camera restarts on every parent re-render
- **Crash fix:** "Ask AI to estimate" → "Edit Details" path was crashing mobile tabs (Android OOM killer)
  - Root cause: rendering additional inputs on the heavy nutrition page pushed RAM over mobile browser limit
  - Fix: AI result shows a lightweight preview card (name + cal/protein/carbs/fat chips + "Log It" + "Edit Details")
  - "Edit Details" stores prefill in `sessionStorage` and navigates to new standalone `/life-hub/nutrition/log-manual` page
  - Log-manual page is completely separate — completely unmounts the heavy nutrition page, giving the form all available RAM
- New file: `src/app/life-hub/nutrition/log-manual/page.js` — lightweight standalone manual entry; reads `manual_prefill` from sessionStorage; shows name/brand/serving + 4 core macros; "▼ Show fiber, sodium & micronutrients" toggle; wrapped in `<Suspense>`

### Mobile — Life Hub status pills responsive wrap — Complete
- Replaced `repeat(4, 1fr)` with `repeat(auto-fit, minmax(140px, 1fr))` on the Zone 1 status bar grid
- On mobile (~390px): 2×2 grid; on desktop: all 4 pills in one row

### Mobile — LifeHubSidebar JS-based mobile detection — Complete
- Replaced CSS `@media` class injection with `isMobile` state using `window.innerWidth <= 768` in a useEffect + resize listener
- CSS-in-JSX `<style>` tags in Next.js App Router client components are unreliable for media queries; JS-driven conditional rendering is guaranteed to work
- On mobile: renders hamburger button + backdrop + slide-in overlay; on desktop: renders sidebar in flow as before

### Mobile — SW cache v2 bump — Complete
- Bumped `CACHE` from `csa-shell-v1` to `csa-shell-v2` in `public/sw.js` to force full cache eviction on next SW update
- Fixes stale LifeHubSidebar JS bundle being served from old cache on PWA

### Mobile — viewport meta tag fix — Complete
- Added `<meta name="viewport" content="width=device-width, initial-scale=1">` to root layout
- Without this, mobile browsers render at ~980px desktop width so `@media (max-width: 768px)` never fires — sidebar drawer never activates on phones

### Mobile — Life Hub sidebar drawer — Complete
- LifeHubSidebar hidden on mobile (≤768px); hamburger button (☰) fixed top-left opens it as slide-in overlay
- Backdrop tap and route change both close the drawer
- life-hub/layout.js adds `padding-top: 64px` on mobile so content clears the hamburger
- Matches the existing StudyHubSidebar mobile pattern (same CSS class naming convention, different prefix `lh-`)

### PWA — Progressive Web App (installable) — Complete
- `public/manifest.json` — app name "Cert Study App", short_name "CSA", display standalone, theme #a78bfa, 192+512 icons
- `public/sw.js` — cache-shell service worker; caches `/` and `/offline`; cache-first for static assets; network-first for navigation; skips all `/api/`, Supabase, non-GET requests
- `src/app/offline/page.js` — offline fallback page ("You're offline" + Try Again)
- `src/components/ServiceWorkerRegistrar.js` — client component that registers `/sw.js` on mount, renders null
- `src/app/layout.js` — added manifest link, theme-color meta, Apple PWA meta tags, apple-touch-icon, mounts ServiceWorkerRegistrar
- `public/icons/icon-192.png` + `icon-512.png` — generated via sharp (dark bg + purple CSA text)
- Install on iPhone: Safari → Share → Add to Home Screen; Android: browser menu → Install App

### Vercel Fix — Heart Rate page crash (Rules of Hooks) — Complete
- Root cause: `useCallback` was declared after `if (loading) return` and `if (!connected) return` — violating Rules of Hooks (hooks must be called unconditionally). React error #310 in production.
- Fix: moved ALL computation (fiveMin, chartPoints, avgPath, bandPath, yTicks, etc.) and `useCallback` to BEFORE the conditional returns; early returns now placed after all hooks
- Also replaced `Math.min/max(...spread)` with `.reduce()` throughout, and added `Math.max(yMax, yMin+30)` guard so yMax is always > yMin
- ErrorBoundary class component left in place (catches any future render errors gracefully)

### Vercel Fix — Heart Rate page crash — Complete
- Heart rate page was crashing the browser tab when navigating to it
- Fix 1: wrapped entire `load()` in try/catch so fetch errors don't propagate uncaught
- Fix 2: guarded `yStep` with `Math.max(10, ...)` to prevent a zero-step value; added `yTicks.length < 20` cap on the tick loop as a hard safety net
- Fix 3: replaced `Math.min(...spread)` / `Math.max(...spread)` with `.reduce()` to avoid potential stack overflow on large arrays

### Vercel Fix — SITE_URL self-reference bug in health callback — Complete
- `replace_all` accidentally replaced `process.env.NEXT_PUBLIC_SITE_URL` inside the SITE_URL constant definition itself, creating `const SITE_URL = SITE_URL || ...` — fixed to use `process.env.NEXT_PUBLIC_SITE_URL`

### Vercel Fix — Google Health OAuth redirect_uri undefined — Complete
- `NEXT_PUBLIC_SITE_URL` was undefined in server-side API routes on Vercel (env var with `NEXT_PUBLIC_` prefix is only guaranteed in client bundles)
- Both `connect/route.js` and `callback/route.js` now use a `SITE_URL` constant: `NEXT_PUBLIC_SITE_URL || (VERCEL_URL ? https://VERCEL_URL : localhost:3000)`
- `VERCEL_URL` is auto-injected by Vercel at build time — no env var needed

### Vercel Build Fix — useSearchParams Suspense Boundaries — Complete
- Wrapped `useSearchParams()` in `<Suspense>` on 5 pages that failed production build: `/join`, `/study-hub/test`, `/life-hub/workouts/log`, `/settings`, `/life-hub/goals/setup`
- Pattern: renamed default export to `XxxInner`, added Suspense wrapper as new default export; added `Suspense` to React import in each file

### Phase 55 — Orphaned Inputs + Recovery Score Stretching + Daily Brief Sore Spots — Complete
- **Orphaned Inputs wired downstream (item #4):**
  - `biggest_obstacles` + `biggest_obstacles_other` now injected into `generate-plan/route.js` AI prompt — phrased as "factor into exercise selection and recovery planning (chronic pain affects exercise choice; time constraints affect session length)"; `goals_profiles` select expanded to include both fields
  - `primary_motivations`, `why_goals`, `sleep_hours` (from goals_profiles) wired into `daily-brief/route.js` — builds `personalContext` block with motivations (tone-shaping instruction to Claude), known obstacles (acknowledge if relevant to today's data), why text (reference only if genuinely connects), sleep target vs actual gap; system prompt updated with instructions to let motivations shape HOW things are said without reciting them verbatim
- **Recovery Score — Stretching component:**
  - Life Hub home (`page.js`) now fetches `stretch_logs` for yesterday; computes `stretchPts` (standalone=8, post_workout=5, pre_workout=3); adds to `maxAvailable` and `rawTotal`; `stretchPts` and `stretchSessionType` passed in score object; new "🧘 Stretching" component card in detail expand with session-type-specific explanation and tip
  - "How it's calculated" text updated to include Stretching when logged; simplified format
- **Daily Brief — sore spots + stretch context:**
  - `daily-brief/route.js` now fetches today's check-in (`sore_spots`) and yesterday's `stretch_logs` in the parallel Promise.all
  - New "MOBILITY & RECOVERY" section in Claude's data summary: reports sore spots and stretch session (type + count) or "none logged"
  - System prompt updated: instruct Claude to acknowledge sore spots and connect to stretch recommendation; only mention if in the data
- **Stretching page — workout fetch fix:**
  - Replaced broken `fetch('/api/workouts/log?limit=1')` with Supabase client direct queries; now fetches `workout_logs`, `stretch_logs`, and `daily_checkins.sore_spots` in parallel via `Promise.all`; auto-sets `post_workout` session type when a workout was logged today
- **Future Features:** item #4 (Orphaned Inputs) moved to Phase Log; Future Features list now complete

### Phase 54 — Stretching & Mobility Section — Complete
- **`src/data/stretches.js`** — 38 stretches across 10 muscle groups; exports `STRETCHES`, `STRETCH_MUSCLE_GROUPS`, `BODY_PART_TO_STRETCH_GROUPS`, `STRETCH_BY_ID`, `STRETCH_BY_GROUP`, `getRecommendedStretches(bodyParts, soreSpots)`; each stretch has id, name, muscle_group, stretch_type (dynamic/static/both), how_to, common_mistakes, contraindications, duration_seconds; `getRecommendedStretches` builds targeted groups from today's workout body parts + sore spots, returns `{ dynamic, static, isRestDay, targetGroups }`
- **`src/app/api/workouts/stretch-log/route.js`** — GET (date param, returns today's logs); POST (stretch_ids, session_type, duration_seconds) → inserts to `stretch_logs`; RLS-enforced via user_id
- **`src/app/life-hub/workouts/stretching/page.js`** — Daily recommendation page; sore spots chip selector (9 options, red when active); session type toggle (Pre-Workout/Post-Workout/Standalone); physiological callout explains dynamic-before/static-after rule; stretch cards with type badge, muscle group chip, duration, expandable how-to + mistake + contraindication panels; Select All per section; sticky log button counts checked stretches; logged-today banner; duration tracked from first checkmark
- **`src/app/life-hub/workouts/stretching/library/page.js`** — Full library; type filter (All / Dynamic / Static) with explainer callouts; muscle group nav chips; expandable rows with full details
- **`src/components/LifeHubSidebar.js`** — Added "Stretching & Mobility" and "Stretch Library" under Workouts dropdown; workoutsOpen auto-triggers on stretching routes
- **DB**: `stretch_logs` table (user_id, date, stretch_ids TEXT[], session_type CHECK, duration_seconds, logged_at; RLS enabled); `sore_spots TEXT[]` column added to `daily_checkins`
- **`src/app/api/reset/route.js`** — Added `stretch_logs` scope
- **`src/app/settings/page.js`** — Added "Stretch Log History" reset row

### Phase 51 — Pre/Post Workout Meal Advisor + gain_weight Goal + Supplement Adherence — Complete
- **Pre/Post Workout Meal Advisor**: two dismissible banners on Food Log tab — post-workout (blue, shows minutes since completion, protein target + 30-50g carbs, "Log Snack" CTA, visible for 2 hrs after workout finish); pre-workout (blue, shows planned workout label, timing tip, visible all day until workout logged); `workout_logs` query updated to include `created_at`; `workoutFinishedAt` state added
- **gain_weight Goal Option**: added `{ key: 'gain_weight', label: 'Gain Weight / Bulk Up', ... }` to GOALS array in setup page; `calcGoalAdjustment` now handles `gain_weight` — timeline-based surplus (200–500 cal, capped at 500, min 200) or standard 350 cal/day surplus; modes: `gain_timeline` and `gain_standard`; modeExplanation dict updated with gain entries; Timeline card has gain variant framing (scale going up is the goal, Week 1-2 glycogen note, Week 3+ steady gain, "gaining too fast" warning); Scale Expectations card gain variant (different labels/text); gain works alongside build_muscle
- **Supplement Adherence Tracking**: new `supplement_logs` table (user_id, supplement_id, date, taken_at; UNIQUE on user+supp+date; RLS); `loadStack()` now fetches 30-day logs in parallel — derives `todayLogs` Set and `adherence` map (days taken/30); "✓ Taken Today" / "○ Mark Taken" toggle button per supplement card (green border + color when taken); adherence % chip on each card (green ≥70%, yellow ≥40%, grey otherwise); "✓ Mark All as Taken Today" bulk button appears when ≥2 supplements untaken; `handleMarkTaken` upserts/deletes with optimistic UI; reset route + Settings page reset row added

### Phase 50 — Dietary Preferences Wired Downstream — Complete
- Added `DIETARY_RULES` object and `getDietaryWarnings(food, prefs)` function to `nutrition/page.js` — keyword-based checks for vegan, vegetarian, gluten_free, dairy_free, low_sodium, keto, low_carb
- Warning chips (amber) appear on food search results, saved favorites, and My Favorites list in `AddFoodModal` and `SearchModal` when food name/brand matches a restriction keyword
- `AddFoodModal` and `SearchModal` accept `dietaryPrefs` prop; call sites pass `goals?.dietary_preferences || []`
- Meal plan page: added `getMealPlanWarnings` inline function; search results show amber warning chips when food conflicts with stored dietary preferences; `goals_profiles` select expanded to include `dietary_preferences`
- Encyclopedia: API route now returns `dietary_preferences` from `goals_profiles`; new "Vegan/Vegetarian Nutrient Watch List" panel renders above Low Energy banner when vegan/vegetarian pref detected — 6 at-risk nutrients (vegan) or 3 (vegetarian) with clickable buttons opening detail panel; panel always visible, not gated on log days

### Body Measurements — Intelligence Card + Goal Completion + Navy BF% — Complete
- Added `calcNavyBfPct(entry, heightInches, sex)` using the U.S. Navy Method — accurate BF% from tape measurements (waist/neck/hips + height); shown as a badge on every history entry where neck + waist measurements are logged
- Added `interpretBodyComp(current, previous, goalsProfile, supplements, recentCarbAvg)` — context-aware body composition signal card after each save
- Signal card analyzes weight delta vs measurement deltas (waist, arms, thighs) and classifies into 7 modes: muscle_gain, scale_noise, fat_loss, recomp, fat_gain, fat_loss_highbf, check_protein
- Context modifiers: (1) Creatine — if creatine is in supplement_stack, notes that missed doses cause water deflation without tissue loss; (2) Low carb — if 14-day avg carbs < 90g/day, notes glycogen depletion flattens muscles; (3) Navy BF% > threshold — when body fat is high (>25% male, >33% female), losing size everywhere is overwhelmingly fat not muscle — reduces false alarm signals
- `getGoalCompletion(hist, gp)` — checks latest weight vs target_weight_lbs; returns 'reached' (within 0.5 lbs), 'almost' (≤ 3 lbs over), or null
- Goal completion banner at top of page with 3 action paths: "Switch to Maintenance" (removes lose_weight), "Shift to Body Recomp" (adds lose_weight + build_muscle), "Set New Goal" (redirects to setup)
- `loadAll()` now fetches 4 things in parallel: measurements, goals_profiles (full row), supplement_stack, and food_log_entries for 14-day carb average

### Goals Setup + Nutrition — Timeline-Aware Calorie Target + Body Recomp — Complete
- Added `calcGoalAdjustment(goals, weightLbs, targetWeightLbs, timeline)` to `src/lib/tdee.js` — now exported and shared
- When target_weight_lbs + timeline both provided for lose_weight: calculates exact daily deficit from (lbs to lose × 3500) ÷ timeline days; capped 150–1,000 cal/day with explanation when adjusted
- Body recomposition mode: lose_weight + build_muscle selected simultaneously → 250 cal/day deficit with high-protein framing (not 500 cal pure cut)
- "No target weight" fallback: still defaults to 500 cal/day deficit with a note explaining how to get a personalized number
- Step 4 now shows: personalized eating target with math breakdown (TDEE ± X = target); projection badge (e.g. "Lose 6 lbs in 6 months"); ⚠ safety cap badge when timeline was too aggressive; explanation card per mode
- Nutrition page: now imports `calcGoalAdjustment` from shared lib; uses goals.weight_lbs + goals.target_weight_lbs + goals.timeline to compute the same adjustment; label shows ⚡ for recomp, 🔥 for deficit, 💪 for surplus

### Goals Setup + Nutrition — Eating Target vs Maintenance Clarification — Complete
- Goals setup Step 4 now shows two distinct numbers: "Eating Target" (goal-adjusted) as the primary large number with goal-colored border, and TDEE (maintenance) as a smaller secondary figure labeled "maintenance"
- Eating target formula: lose_weight = TDEE − 500, build_muscle = TDEE + 200, maintain/other = TDEE
- For weight loss/muscle: shows the deficit/surplus math inline (TDEE ± X = eating target), plus a brief explanation of WHY that specific number (1 lb/week fat loss pace; lean bulk with minimal fat gain)
- Projection badge shown: "~1 lb / week fat loss" or "~0.5 lb / week lean gain" or "Weight maintenance"
- Nutrition page calorie ring updated: `effectiveTarget` now applies the same goal adjustment before adding workout bonus; "Target" label updated to "Eating Target 🔥" (lose) or "Eating Target 💪" (build); a secondary line shows "Maintenance (TDEE)" when a deficit/surplus is active so user can see both numbers

### Heart Rate Phase 4 — 5-Minute Line Chart + RHR/HRV Fix — Complete
- Created `health_heart_rate_5min` table (user_id, date, minute_bucket SMALLINT, avg/min/max_bpm, sample_count; UNIQUE on user_id+date+minute_bucket; RLS enabled)
- Updated `sync/route.js`: added 5-minute bucketing alongside existing hourly; `minuteBucket = estHour*60 + floor(estMin/5)*5`; upserts to `health_heart_rate_5min` after hourly upsert
- Updated `workout-hr-sync/route.js`: same 5-minute bucketing added for live workout HR polling
- Updated `heart-rate/route.js`: added `fiveMinRes` query from `health_heart_rate_5min`; fixed RHR/HRV cards showing "—" — now falls back to `yesterdayDaily` when today has no resting data (Google stores resting HR under the sleep date, which is often yesterday); `workoutWindow` now exposes `startMinute`/`endMinute` in addition to hour fields; `fiveMin` included in response
- Rebuilt `heart-rate/page.js`: replaced 24-bar chart with SVG line graph using 5-minute data points; line colored segment-by-segment by BPM zone; min/max shaded band behind line; hover on SVG finds closest data point and shows tooltip with time (e.g. "2:30p") + BPM + range; workout window drawn as a shaded red band; falls back to hourly intraday if 5-min table is empty (existing users before re-sync); X-axis labeled every 3 hours; Y-axis auto-scales to data range

### Heart Rate Phase 3 — Workout Zone Breakdown — Complete
- Added `computeHrZones(supabase, userId, logId, durationSeconds)` in `/api/workouts/log/route.js`:
  - Computes workout start/end from `Date.now()` and `duration_seconds`
  - Fetches `health_heart_rate_intraday` rows for the workout date filtered to start/end hours
  - Fetches `goals_profiles.age` to compute max HR (220 - age; default 35 if not set)
  - Zones: Fat Burn 60-70%, Cardio 70-80%, Hard 80-90%, Peak 90%+
  - Minutes estimated from `sample_count / 6` (~10s per sample)
  - Writes result to `workout_logs.hr_zones` JSONB; returns `null` silently if no intraday data
- POST and PATCH handlers now run `computeHrZones` in `Promise.all` alongside overload detection; `hrZones` included in response
- Completion screen: new HR Zones card renders when `done.hrZones` has any non-zero zone minutes — proportional colored bar + legend with minutes per zone + avg/max bpm header; gracefully absent when Google Health not connected or no HR data for the session
- History page: expanded session rows now show HR zones bar + legend when `log.hr_zones` exists — automatically populated for any future workout; historical sessions without data show nothing (no empty state)

### Heart Rate Phase 1 + 2 — Complete
- Created `/api/health/heart-rate/route.js` (GET): returns `intraday` (hourly avg/min/max_bpm for requested date), `daily` (7-day resting HR + HRV trend), `workoutWindow` (start/end hour from today's workout_logs, if any), `todayAvg`, `todayResting`, `todayHrv`
- Created `/life-hub/health/heart-rate/page.js`:
  - Top cards: Avg Today (color-coded by zone), Resting HR, HRV (RMSSD)
  - 24-hour bar chart: 24 slots (one per hour), bars colored by BPM zone (blue=resting/blue, green=light, amber=moderate, yellow=hard, red=peak); workout window bars highlighted red with legend annotation; future-hours shown as faded grey; hover tooltip shows avg/min/max + zone + workout flag
  - 7-day resting HR trend: SVG polyline with labeled dots, today's dot filled larger, grid lines, day labels — only shown when ≥2 days of resting data exist
  - HRV panel: current value + context paragraph + 4 zone chips (< 20ms / 20–40 / 40–60 / 60ms+) with active chip highlighted
- Upgraded `/life-hub/health/page.js` (Health Overview):
  - Primary stat cards (Steps, Avg HR, Sleep) are now clickable Links to their sub-pages with "View details →" hint
  - Added second row: Resting HR card, HRV card, Sleep Score card (all linked to sub-pages; sleep score color-coded by tier)
  - Removed "more data coming soon" placeholder
  - Refresh now also re-fetches heart-rate endpoint in parallel
- Added "Heart Rate" link to LifeHubSidebar Health dropdown (between Step Tracker and Sleep Tracker)

### Sleep Tracker Upgrade — Complete
- Added `ScoreRing` SVG component: animated progress ring (0–100), color-coded (green ≥80 / blue ≥65 / yellow ≥50 / red <50), shows score and label (Excellent/Good/Fair/Poor)
- New top card combines score ring + quality metrics grid: Total Sleep, Sleep Onset (with green/yellow threshold at 20m), Efficiency (threshold at 85%), Awakenings (threshold at 3), Restlessness label (Restful/Normal/Restless/Very Restless) — all pulled from new sync route fields (sleepScore, sleepOnset, sleepEfficiency, sleepAwakeCount, sleepRestlessness)
- Stage summary cards (Deep/REM/Light/Awake) now show percentage of total sleep + target range below the minute count
- Added `STAGE_EDUCATION` constant with 4 detailed education cards (collapsible) explaining Deep/REM/Light/Awake:
  - Each card: target %, plain-language description of what's happening, bulleted body processes, "If you're low" warning callout
  - Deep: muscle repair, immune cells, brain waste flushing
  - REM: memory consolidation, emotion processing, creativity, motor skills
  - Light: sleep spindles, bridge role, why it still matters
  - Awake: normal awakening count ranges, temperature/alcohol/consistency tips
- Cards expand on click, auto-annotate with your actual minutes + percentage for the stage
- All new data (`sleepScore`, `sleepOnset`, etc.) was already being written by the sync route from Phase 0 — purely a UI update, no API changes

### Edit Saved Favorites — Complete
- Added `foodCompleteness(food)` helper (module-level): returns `'complete'` (all 4 macros + ≥6 tracked micros), `'partial'` (all macros, few micros), or `'minimal'` (missing a core macro)
- Added `CORE_MACRO_KEYS` and `TRACKED_MICRO_KEYS` constants at module level (19 micro fields tracked)
- Added `EditFoodModal` component: full-screen modal with all 27 nutrition fields pre-populated from saved food; grouped sections (Macros, Fats & Cholesterol, Minerals, Vitamins, Other); 🤖 Fill N missing button calls `/api/nutrition/ai-micro-fill` and highlights AI-estimated fields in yellow; Save Changes calls `PUT /api/nutrition/my-foods` (already existed); AI-filled fields can be individually edited; closing clears the modal
- Modified `SavedFoodsTab`: added `onEdit` prop; added ✏️ button to each FoodRow (calls `onEdit(food)`); added completeness chip (✓/⚠/✗) to each food name row with tooltip explaining the status; added completeness summary header ("X complete · Y partial · Z minimal") below subtitle when foods exist; updated subtitle hint text to include "✏️ to edit"
- Added `editingFood` state and `handleEditMyFood` handler to `NutritionPage`; handler updates `myFoods` in-place and closes modal
- Rendered `EditFoodModal` in `NutritionPage` return when `editingFood` is set
- Wired `onEdit={setEditingFood}` onto `SavedFoodsTab` call site

### Heart Rate Phase 0 — Complete
- Created `health_heart_rate_intraday` table (user_id, date, hour, avg/min/max_bpm, sample_count; UNIQUE on user_id+date+hour; RLS enabled)
- Added `resting_bpm SMALLINT` and `hrv_rmssd NUMERIC(6,2)` columns to `health_heart_rate_daily`
- Added `hr_zones JSONB` column to `workout_logs`
- Added sleep quality columns to `health_sleep_sessions`: onset_minutes, efficiency_pct, awake_count, longest_stretch_min, restlessness TEXT, sleep_score SMALLINT
- Extracted `refreshTokenIfNeeded`, `fetchDataType`, `estDateStr`, `getEstHour`, `computeSleepMetrics`, `computeSleepScore` to `src/lib/googleHealth.js` (shared by sync and workout-hr-sync routes)
- Updated `sync/route.js`: imports from shared lib; dual-buckets HR samples by both date (daily) and date+hour (intraday); adds `daily-resting-heart-rate` and `daily-heart-rate-variability` fetches (defensive field name handling); computes and stores all sleep quality metrics on every sleep session upsert
- Created `src/app/api/health/workout-hr-sync/route.js`: lightweight POST, fetches last 2 hours of HR only, upserts intraday rows — called every 90s during active workouts
- Updated workout log page (`src/app/life-hub/workouts/log/page.js`): checks `/api/health/status` on load; starts 90s HR polling interval when `running=true` and `healthConnected=true`; stops polling on finish; fires one final sync call before showing post-workout modal
- **No user-visible changes** — data now accumulates in background

### Phase 49 — Navigation Restructure + Visual Identity + AI Food Intelligence — Complete

**Sprint 1A — Sidebar Restructure**
- Hydration (formerly Water Tracker) moved from Health → Nutrition group in sidebar
- Supplements moved from Goals → Nutrition group in sidebar
- Monthly Wrap moved from top-level → under Overview group
- All URLs unchanged — sidebar navigation only

**Sprint 1B — Section Color System**
- `SECTION_COLORS` constant in LifeHubSidebar: Overview=#a78bfa, Goals=#06b6d4, Health=#22c55e, Nutrition=#f97316, Workouts=#3b82f6
- Section headers colored, active nav items get section-colored left-border pill
- All Life Hub page headers use section color for title

**Sprint 1C — Overview Dashboard**
- Zone 1: 4-pill status bar (calories/workouts/steps/water, each section-colored)
- Zone 2: Daily Brief (compact, collapsible after first read, section-colored left border)
- Zone 3: 2×2 live section summary cards (Nutrition/Workouts/Health/Goals with real data + left-border accents)
- Recovery Score: above section cards, 42px score, vertical bar mini-components, click-to-expand breakdown
- Smart Contextual Check-In + 28-day heatmap below

**Sprint 2A — AI Food Intelligence**
- `ai_food_intel_cache` table (food_key, intel JSONB, generated_at); shared across users
- `POST /api/nutrition/ai-food-intel` — Haiku, cached by normalized name
- `FoodIntelCard` component: GI/satiety/density/processing chips + detail rows + best time + pairings + fun fact
- Appears in SearchModal, AddFoodModal, and SavedFoodsTab expanded row
- Personalized timing: `workoutCtx` prop (loggedToday / plannedLabel) overrides best_time_note

**Sprint 2B–2G — Nutrition UX**
- Servings-per-container on food cards; "Use whole container" button
- AI autofill missing micros (🤖 Fill N missing — amber tint, editable)
- AI fallback search (OFFs returns 0 → "Ask AI to estimate" banner)
- %DV toggle on manual entry form
- Weight-to-servings input (type total grams → servings auto-calculates)
- My Favorites sorted: pinned → recent → log count → name; section dividers; 📌 pin; ↺ quick-repeat; frequency insight

### Phase 48c - Complete
- **AddFoodModal manual tab upgraded to chip-picker UI matching EditFoodModal**: replaced collapsed "▼ Show fiber, sodium & micronutrients" section with full chip picker (Minerals/Vitamins/Other groups); 2-column macro grid; DV%/mg toggle appears inline only when micros are active; category selector always visible (moved above macros); AI Fill now activates nutrient chips for any estimated micro fields; `NUTRIENT_GROUPS` + `ALL_MICRO_META` constants added at module level

### Phase 48b - Complete
- **AddFoodModal rewritten with 3 equal tabs**: "⭐ My Favorites" | "✏️ Enter Manually" | "🔍 Search Database" — manual entry is now first-class
- **Create a Meal moved into AddFoodModal**: footer link on My Favorites tab
- **Tabs moved to top of Nutrition page**: appear before calorie ring; "📅 Weekly Meal Plan" added as a proper tab
- **Drinks filtered from meal favorites**: `is_drink` flag used to separate meal vs drink flows
- **MealBuilderModal custom ingredient button**: styled prominently in purple

### Phase 48 - Complete
- **Nutrition UX overhaul — Favorites-first flow**: new `AddFoodModal` opens on My Favorites tab by default; inline Log button per item; Find Food tab for search + manual entry with "⭐ Save to Favorites" defaulted on
- **SavedFoodsTab redesigned**: Log/Cancel per item; servings input + calorie preview + slot chips; renamed "Add Food" → "Add Favorite"
- **OFFs result cap**: 8 results max to reduce overwhelm

### Phase 47f - Complete
- **MealBuilderModal per-ingredient nutrition editing** — all 21 fields per ingredient; custom ingredient add; auto-expand on add

### Phase 47e - Complete
- **Create a Meal** — `MealBuilderModal`; per-ingredient servings; live macro totals + per-serving; saves to `my_foods` as per-serving; no new DB tables

### Phase 47d - Complete
- **Add to My Foods Library** — `libraryOnly` mode on SearchModal; saves without logging; stays open for bulk entry
- **Add to My Drinks** — create form on Hydration page; saves to my_foods with is_drink=true

### Phase 47c - Complete
- **Full nutrition fields on drink log modal** — calories, water, caffeine + expandable more nutrients

### Phase 47b - Complete
- **Edit logged drink entries** — ✏️ on each drink opens edit modal; PATCH `/api/nutrition/log`
- **Manage saved drinks** — Edit + Delete per drink; PUT `/api/nutrition/my-foods`

### Phase 47 - Complete
- **Stack Interactions card** on Supplements page — rule-based timing warnings and synergy tips (Iron+Calcium, Iron+Vitamin C, Caffeine+Iron, Zinc+Copper, Vitamin D fat absorption, Magnesium evening)
- **Drink Timing chart** on Hydration page — 18-bar hourly chart (5am–11pm); smart callout for back-loaded or midday-gap hydration
- **Daily Brief deep sleep + supplement interaction warnings** — stages JSONB fetched; deepSleepMin/remSleepMin added; supplement warnings injected into Claude context

### Phase 46 - Complete
- **3 new nutrients in Encyclopedia** — Omega-3, Vitamin K, Choline added to NUTRIENTS array; all encyclopedia features auto-propagate
- **DB migration `phase46_new_nutrients`** — `omega3_g`, `vitamin_k_mcg`, `choline_mg`, `added_sugar_g` added to food_cache, my_foods, food_log_entries, meal_plan_entries
- **OFFs extraction updated** — omega-3, vitamin K, choline, added sugar extracted from OFF nutriments
- **Recovery Score widget on Life Hub home** — 5 components: Sleep (0–25), Hydration (0–20), Protein (0–20), Energy (0–15), Workout Load (0–10) = 90 base; HRV adds 10 when watch data available; normalized to 100

### Phase 45b - Complete
- **Supplement caffeine → Hydration total** — active supplements with caffeine contribute to daily caffeine total
- **Daily Brief hydration upgrade** — total hydration (water + beverage water_g) + yesterday's caffeine including supplements
- **Monthly Wrap hydration upgrade** — includes beverage water_g; avg_caffeine_mg added
- **Weight chart rolling average** — dual lines: raw data (dim) + 7-day rolling average (bold); scale-context callout when consecutive entries differ ≥1.5 lbs within 3 days

### Phase 45 - Complete
- **Drinks & Hydration page** — redesigned from Water Tracker; stacked SVG ring (water/beverages/food water); drink search + log; saved drinks chips; caffeine tracker; combined today's log

### Phase 44h - Complete
- **Symptom Checker modal** — 22 symptoms in 5 categories; ranked results with mechanism sentences; synthesis callout; supplement coverage note; handoff to detail panel

### Phase 44g - Complete
- **Symptom-check banner** on Encyclopedia — 14 symptom pills; prioritizes symptoms from low/moderate nutrients; opens detail panel on click

### Phase 44f/e/d/c/b - Complete
- Encyclopedia UI tweaks (panel width, color fixes, timeout fix, params await fix, max_tokens increase)

### Phase 44 - Complete
- **Nutrient Encyclopedia** at `/life-hub/nutrition/encyclopedia` — 13 tracked nutrients; Gap Report card; Low Energy banner; color-coded status grid; right-drawer detail panel; AI profiles cached in `nutrient_profiles` (shared)
- New DB table: `nutrient_profiles`; new data file: `src/data/nutrients.js`

### Phase 43e - Complete
- **Nutrition sidebar dropdown** — "Nutrition" is now a collapsible dropdown with Food Log, Meal Plan, Encyclopedia children

### Phase 43d - Complete
- **Monthly Wrap account-age guard** — blocks months before user.created_at; GET returns `account_since`

### Phase 43c - Complete
- **Monthly Wrap history sidebar** — all past wraps as clickable chips; current month shows "still in progress"
- **Auto-generate on the 1st** — LifeHubSidebar triggers background POST silently; tracks in localStorage
- **GET /api/life-hub/monthly-wrap (no ?month=)** — returns list of all months with a wrap

### Phase 43b - Complete
- **Monthly Wrap notification popup** — bottom-right toast; "Take me there →" navigates; dismissal in localStorage

### Sprint 3A: Contextual Banners + Better Empty States - Complete
- **Lunch reminder** (12–2pm, no lunch logged) — orange banner with "Log Lunch" shortcut button + dismiss
- **Water gap banner** (3pm+, today's water < 40% of goal) — cyan banner showing oz logged vs goal + dismiss; reads from `water_logs` + drink food entries
- **Protein gap banner** (yesterday's protein < 80% of target) — green banner showing yesterday's actual vs target; fetches yesterday's log entries on page load
- **Empty meal slot state** — replaced "Nothing logged yet." text with a dashed "+ Log breakfast…" button that opens the food modal directly
- Nutrition page `load()` now fetches yesterday's log entries + today's water from `water_logs` in parallel

### Phase B: Age-Adjusted Micronutrient Targets + Teen Safety Gates - Complete
- **`calcMicroTargets(age, sex)`** added to `src/lib/tdee.js` — returns NIH DRI-sourced per-nutrient daily targets keyed by DB column name (calcium_mg, vitamin_d_mcg, iron_mg, magnesium_mg, etc.) + `b12AbsorptionFlag` true when age ≥ 50
- **Teen deficit cap** in `calcGoalAdjustment` — 4th `age` param; under-18 users capped at 300 cal/day deficit (vs 1,000 for adults) with teen-specific cap explanation text
- **Encyclopedia page** — now fetches age+sex from goals_profiles (added to encyclopedia route query); computes `microTargets` from `calcMicroTargets`; passes to all `getStatus()` calls, NutrientCard, DetailPanel, and SymptomCheckerModal; RDV label in DetailPanel notes "adjusted for your age & sex" when different from FDA default
- **B12 absorption banner** — shown on Encyclopedia page for users 50+ explaining stomach acid reduction + supplement recommendation
- `encyclopedia/route.js` — adds `age` and `sex` to goals_profiles select + returns them

### Phase C: Micronutrient Bar Tracker across Food Log, Meal Plan, Encyclopedia - Complete
- **`NutrientBars` component** in nutrition/page.js — stacked horizontal bars for all 16 nutrients; food portion color-coded (green/yellow/red by coverage %), supplement layer in purple; personal targets from `calcMicroTargets`; always-visible (no "log food first" gate)
- **Food Log "Micronutrient Tracker"** — renamed from "Full Nutrition Breakdown"; replaces old mini card grid; shows food + supplement stacked bars live as you log
- **Meal Plan "Weekly Nutrient Coverage"** — collapsible panel below the day grid; 7-day average vs daily target for 7 tracked nutrients; supplement layer included; note explaining which nutrients meal plan tracks
- **Encyclopedia "▬ Bars" tab** — new view toggle (⊞ Cards | ▬ Bars); dashboard view shows all nutrients as full-width stacked bars sorted by category; click any row opens detail panel in Cards view; supplement layer visible
- nutrition/page.js imports `calcMicroTargets` from tdee.js + `matchSuppToNutrient`/`parseSuppAmount` from data/nutrients

### Fix: measurements page handlePhotoUpload - Complete
- `handlePhotoUpload` function was missing from measurements/page.js despite being referenced — added function that POSTs FormData to `/api/goals/progress-photos`, updates photo list, shows success/error in `photoMsg`

### Phase A - Complete
- **"What Happens Now" Full Expansion** — Goals Setup step 5 expanded with: timeline math card (lbs over weeks = lbs/week pace; recomp honest framing); macro targets grid (protein/carbs/fat in grams with per-macro plain-language why); age-specific callout (5 brackets: teen/young_adult/adult/midlife/older_adult); dietary pref callouts (vegan B12/iron/zinc, vegetarian iron note, picky eater framing); scale expectations card (Week 1–2 water weight/Week 3–6 fat loss/Plateaus); `calcMacros` added to import from `@/lib/tdee`

### Phase 43 - Complete
- **TDEE Calibration** — `goals_profiles.custom_tdee`; `/api/nutrition/tdee-check`; calibration card on Nutrition page; `tdee_suggestions` table
- **Progress Photos** — private Supabase Storage; `progress_photos` table; `/api/goals/progress-photos`; photo grid + lightbox on Measurements page
- **Monthly Wrap** — `/life-hub/monthly-wrap`; `monthly_wraps` table; `/api/life-hub/monthly-wrap`; stat cards; cached forever per month

### Phase 42 - Complete
- **Daily Brief fix** — generates once per day strictly; removed manual Refresh button
- **Weekly Meal Plan** at `/life-hub/nutrition/meal-plan` — Mon–Sun × meal slots grid; food search; "Analyze This Week" AI insights (4–6 typed callouts)
- New DB tables: `meal_plans` + `meal_plan_entries`

### Phase 41 - Complete
- **Daily Brief** — AI paragraph synthesizing all data; cached in `daily_briefs`; skeleton loading; instant on return visits
- **Smart Contextual Check-In** — questions adapt based on yesterday: post-leg-day, under-target calories, short sleep, low-energy streak
- **Micro-Insight after saving** — rule-based, instant, no AI; fires after check-in save

### Phase 40 - Complete
- **Goals Setup rebuilt — 5 steps**: Your Goals → Your Body → Activity & Exercise → Your Context → What Happens Now
- **New Step 2 "Activity & Exercise"**: job type, exercise days/type/duration, consistency, calorie history
- **`/src/lib/tdee.js` created** — `calcTDEE()`, `calcMacros()`, `tdeeBreakdown()`, `estimateBodyFatPct()`; Katch-McArdle formula
- **DB migration**: 6 new columns to `goals_profiles` (job_activity, exercise_types[], exercise_days_per_week, exercise_duration_min, exercise_consistency, calorie_history_note); `tdee_suggestions` table

### Phase 39 - Complete
- **Full micronutrient tracking** — 14 new columns on food_cache, my_foods, food_log_entries; OFFs mapping updated; Full Nutrition Breakdown panel; ⭐ Saved Foods system; Copy from yesterday; workout calorie bonus; fiber added to macro row; sodium shown inline

### Phase 38 - Complete
- **Full Nutrition Dashboard** — TDEE + macro targets; calorie ring; food log by meal slot; food search modal (OFFs + my_foods + food_cache); manual entry; My Foods tab; Supplements tab

### Phase 37 - Complete
- **Fatigue signal on Workout Plan page** — energy ≤ 2 → yellow ⚡ callout recommending lighter session
- **Hydration reminder on Workout Log page** — < 50% of goal → dismissible 💧 banner

### Phase 36 - Complete
- **7 cross-feature improvements**: exercise chatbot knows workout profile; Goals AI overview regenerate button + supplement context; BMI chip per measurement history row; Life Hub home live stats strip; Nutrition page supplement preview; Settings Goals section restructure; workout completion nutrition window hint

### Phase 35 - Complete
- **Supplement Stack** at `/life-hub/goals/supplements` — add/edit/remove; AI Info card cached in `supplement_profiles`; nutrient chips; timing; Stack Interactions
- New tables: `supplement_stack`, `supplement_profiles`

### Phase 34 - Complete
- **Water Tracker** at `/life-hub/health/water` — SVG progress ring; quick-add; custom entry with time; 7-day bar chart; goal persisted to localStorage
- New `water_logs` table

### Phase 53 - Complete
- **Exercise trainer chatbot** — inside `?` modal; Haiku; multi-turn; `<user_input>` tags; `/api/workouts/exercise-chat`
- **Rest timer** — auto-starts 90s on working set complete; progress bar; quick-select buttons; ✕ dismiss

### Phase 52b - Complete
- **18 missing exercises added to Supabase** — all with instructions, muscles, metadata; gif_url = NULL pending images

### Phase 52 - Complete
- **Root bug fix**: `workout_logs` missing columns — migration added day_of_week, day_label, duration_seconds, plan_id, is_partial, post_workout_difficulty/energy/note
- **"What is this?" button** — `?` icon in active workout; pre-fetched exercise detail modal
- **Drop set contextual explanation** — purple info box per exercise type when set type = Drop Set
- **Post-workout check-in modal** — Difficulty + Energy + optional note before saving
- **Pause workout** — saves state to localStorage + partial log to DB; returns to plan
- **Resume workout** — restores exercises + elapsed + log_id; PATCH instead of POST on finish
- **Same-day completion gate** — "✓ Done Today" on plan card
- **Stale pause cleanup** — auto-cleared if paused workout is from previous day

### Fix: Colorful bars in Nutrient Encyclopedia dashboard view
- Added `NUTRIENT_COLORS` map — each of the 16 nutrients gets a distinct vivid hue (red/blue/purple/orange/emerald/amber/cyan/pink etc.)
- Dashboard bars now use a per-nutrient gradient fill (`linear-gradient` from 80% to 100% opacity of the nutrient color) instead of a flat status color; bars are 1px taller (8px)
- Status color still appears on the text label (green/yellow/red) so deficiency info is clear
- Legend updated to dots instead of rectangles, clarified as "Status labels"

### Ingredients vs Snacks vs Foods distinction + Meal Builder integration
- Added `is_ingredient BOOLEAN DEFAULT false` and `is_snack BOOLEAN DEFAULT false` columns to `my_foods` table
- **My Favorites tab** in AddFoodModal now shows three sections: "🥚 Ingredients", "🍿 Snacks", "🍽️ Foods & Meals"; sections only appear when they have items; ingredient and snack are mutually exclusive
- **Enter Manually tab** → when "Save to My Favorites" is checked, two sub-options appear: "🥚 This is an ingredient" and "🍿 This is a snack"; checking one unchecks the other
- **Meal Builder** now shows a "🥚 My Saved Ingredients" quick-pick chip row above the search box; chips show ✓ once added; nutrition pulls from saved data
- `my-foods` POST route now passes through `is_ingredient` and `is_snack` fields

### Fix: AI Fill on Add to My Drinks modal (hydration page)
- Added "🤖 AI Fill" button next to the Name field in the Add to My Drinks modal
- Type a drink name → click AI Fill → Haiku returns calories, caffeine, water content, and macros; pre-fills all fields; user reviews before saving
- New route: `POST /api/nutrition/ai-drink-fill` — drink-specific prompt (includes caffeine_mg and water_oz); Haiku; getUser() + is_disabled; name in user_input tags

### Fix: Saved drink delete not persisting (hydration page)
- **Problem:** Deleting a drink from "MY DRINKS" appeared to work but came back after switching pages; the DB delete was silently failing due to a FK constraint (`food_log_entries.my_food_id` → `my_foods.id`)
- **Fix:** `DELETE /api/nutrition/my-foods` now nulls out `food_log_entries.my_food_id` first, then deletes; returns a real error on failure; client only removes from state if `res.ok`

### Phase 52 - Complete
- **AI Supplement Fill** — "🤖 AI Fill" button in the add supplement form
- Type a supplement name → click 🤖 AI Fill → Haiku returns dose, timing, and nutrients; pre-fills form fields; user reviews and adjusts before saving
- New API route: `POST /api/supplements/ai-fill` — Haiku, getUser() + is_disabled check, name wrapped in `<user_input>` tags, returns `{ fill: { dose, timing, nutrients } }`; returns `{ error }` for unknown supplements
- `SupplementForm` component updated to accept `hideName` prop (add form renders its own name input + AI fill button row above the form)
- AI filled indicator (green "✓ AI Filled" button + hint text) cleared when name changes

### Phase Audit - Complete
- **Full Security Audit** — 21 findings across CRITICAL/HIGH/MEDIUM/LOW, all fixed in one session
- **C1** `generate-flashcards`: `session.user.id` crash → `user.id`
- **C2** `settings-pin/verify` + `settings-pin/remove`: added 10/hr rate limit (brute force on 4-digit PIN)
- **H1** `checkin/insight` + `coaching-response`: TOCTOU race → atomic increment-first pattern
- **H2** `coaching-response`: `exercises_completed` wrapped in `<user_input>` tags with per-item cap
- **H3** `life-hub/weekly-wrap`: added `checkRateLimit` (3/hr) — was completely unrated
- **H4** `life-hub/daily-brief`: afternoon/evening keys added to LIMITS map (2/hr each)
- **H5** `generate-questions`: `count` validated 1–150 — prevented infinite loop
- **H6** `workouts/log`: sets delete now includes `.eq('user_id', user.id)` guard
- **M1** `exercise-chat` + `checkin/chat`: message history now applies role whitelist + 20-msg slice + 2000-char cap
- **M2** `lab-doc-feedback`: stepTitle (200), stepContent (2000), documentPrompts (5×500), userText (1000) all capped
- **M3** `lab-summary`: labTitle (200), labDescription (1000), step content (1000 each) all capped
- **M5** `owner/admin/clear-pin`: self-target guard added (owner can't clear own PIN via admin endpoint)
- **M6** `nutrition/search`: query length capped at 200 chars
- **M7** `2fa/generate-recovery`: added 3/hr rate limit
- **L3** `checkin/insight` + `checkin/chat`: `todays_exercises` wrapped in `<user_input>` tags with per-item cap
- **L4** `push/subscribe`: endpoint must be `https://` URL ≤ 2048 chars
- Added 15 new entries to Security Status table (items 24–38)
- Note: C3 (Owner PIN SHA-256 vs bcrypt) is an env-var issue — the OWNER_PIN_HASH stored in Vercel is already a bcrypt hash if set correctly; no code change needed but instructions added to future-proofing rules
- Note: EF1 (Edge Function prompt injection) — verified not an issue; only aggregated metrics are injected, not raw user text

### Phase 51 - Complete
- **Workout Logging system** — active workout page, workout history, progressive overload detection
- `/life-hub/workouts/log/page.js` — live timer, exercise cards, set rows, add set/drop set, prev session hints, completion screen
- `/life-hub/workouts/history/page.js` — full history, expandable log cards, PR section
- `/api/workouts/log/route.js` + `/api/workouts/history/route.js`

### Phase 50 - Complete
- **Workout plan cardio placement rules** — no HIIT after legs/back; walking/bike only after those days
- **Dumbbell input redesign** — chip-based tag input; weights stored as numeric array

### Phase 49 (earlier) - Complete
- **Fix**: generate-plan route `session.user.id` → `user.id`
- **Goals setup UX polish**: activity level forced free-text explanation; body composition range badges; Step 4 section labels; dietary preferences "Picky Eater" / "Very Picky Eater" with required explanation; heatmap size reduction; workout plan generation timeout + compressed prompt

### Phase 48 (earlier) - Complete
- **Phase 33 — Daily Check-In widget** on Life Hub home — energy + mood 1–5, optional note, save/update; 28-day heatmap
- New table `daily_checkins` with RLS

### Phase 47 (earlier) - Complete
- **Phase 32 — Body Measurements page** — how-to guide, 9-field log form, history with delta indicators, weight-over-time SVG chart
- New table `body_measurements` with RLS

### Phase 46 (earlier) - Complete
- **Phase 31 — Goals Setup Step 4 "Your Context"** — Biggest Obstacles, Primary Motivations, Why These Goals, Dietary Preferences, Sleep Hours
- 8 new columns added to `goals_profiles`

### Phase 45 (earlier) - Complete
- **Authenticator app name on 2FA login** — chip selector during enrollment; stored in `profiles.authenticator_name`; shown on login TOTP prompt

### Phase 44 (earlier) - Complete
- **2FA (TOTP)** — Supabase MFA; QR enrollment; recovery codes (10, bcrypt-hashed, displayed once); login TOTP gate; owner admin Reset 2FA
- New table `recovery_codes`

### Phase 43 (earlier) - Complete
- **Update Password page** at `/update-password` — PASSWORD_RECOVERY auth event listener; strength bar; match indicator; redirects to /login on success

### Phase 42 (earlier) - Complete
- **Owner Admin Panel** — user list; Enable/Disable, Force Logout, Send Password Reset, Clear PIN per user
- **Brute force protection on /join** — `join_attempts` table + `check_join_rate_limit` Postgres function; 5 failed attempts per IP per hour → 429

### Phase 41 (earlier) - Complete
- **Account deletion** — Danger Zone; confirmation requires typing "DELETE"; `/api/delete-account` wipes all data + removes auth user
- **Privacy PIN** — optional Settings lock; bcrypt hash in `profiles.settings_pin_hash`; full-page PIN gate; Set/Change/Remove modals

### Phase 40 (earlier) - Complete
- Template cycling: fills remainder by looping pool if bank runs short

### Phase 39 (earlier) - Complete
- Removed AI fallback from `generate-questions` — tests serve from templates only; no live AI per question

### Monthly Wrap — Previous Month Comparison — Complete
- On generation, fetches previous month's `report_data`; builds comparison block for workouts, avg calories, avg energy, hydration, weight, resting HR, HRV, sleep hours — only for metrics present in both months

### Monthly Wrap + Daily Brief — Watch Data + Educational AI — Complete
- Monthly Wrap: avg resting HR + trend, avg HRV, avg sleep, aggregated HR zone minutes; Claude explains what each metric means
- Daily Brief: resting HR + HRV for yesterday; Claude explains elevated/low values in plain language

### Settings — Danger Zone Tab + Gate — Complete
- Danger Zone moved to its own "⚠ Danger Zone" tab; gate page with warning shown first; gate resets on tab change

### Life Hub — Steps Pill Hidden Without Watch — Complete
- `google_health_tokens` check on load; 4-column (watch) vs 3-column (no watch) status bar; Steps pill hidden when no watch

### Daily Brief — Graceful Watch-less Handling — Complete
- Sleep line silently omitted when no data; manual sleep_hours from daily_checkins used as fallback

### Google Health — Connect Modal + Sidebar Gating — Complete
- Connect button opens confirmation modal (contact site owner first); Health sub-pages hidden in sidebar when not connected

### Manual Sleep Hours — Hide Field for Watch Users — Complete
- `hasGoogleSleep` flag hides "Hours slept?" field when watch provides sleep data

### Manual Sleep Hours in Daily Check-In — Complete
- `sleep_hours NUMERIC(4,1)` added to `daily_checkins`; Recovery Score falls back to this when no Google Health sleep

### Recovery Score Upgrade — HRV Component + Normalization — Complete
- Rebalanced: Sleep 25 + Hydration 20 + Protein 20 + Energy 15 + Workout Load 10 = 90 base; HRV +10 with watch; normalized to 100
- HRV scoring: ≥60ms=10, ≥40ms=8, ≥20ms=5, <20ms=2, null=excluded

---

## Master Build Plan — Full Roadmap with Specs, Risks, and What We Haven't Built Yet

*Written after extensive design discussion. This section captures every planned feature, the exact files touched, what can break, what's missing from earlier specs, and ideas beyond what's been discussed so far. Use this as the authoritative planning reference.*

---

### SECTION 1 — Build Queue (Prioritized Order)

The correct build sequence balances: (a) unblocking dependent features, (b) low-risk quick wins that improve the app immediately, (c) avoiding doing heavy UI work before infrastructure is ready.

```
TIER 1 — Foundation changes (unblock everything else)
  Step 1:  DB migration — stretch_logs.context + workout_logs.coaching_feedback_read_at
  Step 2:  Add dates to workout plan page (Mon · Jul 7 format)
  Step 3:  DV% display next to nutrient values (touches 4 files, no DB work)

TIER 2 — Day Hub core (biggest architectural shift)
  Step 4:  Day Hub page — active mode, layout + phase sections + completion indicators
  Step 5:  Remove inline day expand from plan page; all day taps → Day Hub
  Step 6:  Wire "Start X" buttons with session_type + context params
  Step 7:  Update generate-plan/route.js to produce context_note per exercise
  Step 8:  AI coaching review panel + unread badge on Day Hub
  Step 9:  Rest day Day Hub variant

TIER 3 — History revamp + sidebar cleanup
  Step 10: Workout history → week-grouped Day Hub cards (unified workout + stretch)
  Step 11: PRs → Exercise Library detail modal; remove from history page
  Step 12: Retire standalone stretching page; rename Stretch Library → Stretch Reference
  Step 13: Sidebar restructure (4 items under Workouts, updated active states)
  Step 14: Add weekly completion tracking bar to plan page + history week groups

TIER 4 — Nutrition enhancements
  Step 15: Food water_g from solid food in Hydration page (3rd ring segment)
  Step 16: Photo food logging route + AddFoodModal 4th tab

TIER 5 — Intelligence upgrades (build last, needs stable data)
  Step 17: Update Daily Brief to use stretch_logs.context for bedtime correlation
  Step 18: Update Weekly Wrap to include bedtime stretch nights + stretch phase completion
  Step 19: Update coach_memory Edge Function to use stretch context field
  Step 20: Monthly Wrap upgrade — use weekly_wraps.report_data as primary source
```

---

### SECTION 2 — Complete File-Level Spec for Each Step

---

#### Step 1 — DB Migration: stretch_logs.context + workout_logs.coaching_feedback_read_at

**Why first:** `stretch_logs.context` is a prerequisite for Day Hub phase completion detection (Steps 4–14). `coaching_feedback_read_at` is needed for the unread badge (Step 8). Both are non-breaking — existing rows get NULL, nothing currently reads these columns.

**Migration SQL:**
```sql
-- Add context field to stretch_logs
ALTER TABLE stretch_logs ADD COLUMN context TEXT;
-- Values: 'pre_workout', 'post_workout', 'bedtime', 'standalone'
-- NULL for existing rows — treated as 'standalone' in UI

-- Add coaching feedback read tracking to workout_logs
ALTER TABLE workout_logs ADD COLUMN coaching_feedback_read_at TIMESTAMPTZ;
-- NULL = unread (or no coaching response yet)
```

**Files to update after migration:**
- `src/app/api/workouts/stretch-log/route.js` — POST handler must accept and save `context` field from request body; GET returns it in results
- `src/app/life-hub/workouts/stretching/page.js` — when logging a session, pass `context` based on which session_type the user selected AND where they navigated from (Day Hub pre/post/bedtime vs direct visit)

**Risk:** Stretching page currently uses `session_type` (pre_workout/post_workout/standalone) to label sessions. `context` is a parallel field that captures the same intent but from the Day Hub's perspective. Need to ensure both are written consistently. Decision: `context` = same value as `session_type` for pre/post; `context = 'bedtime'` overrides `standalone` when user entered from Day Hub bedtime phase button. The `session_type` field stays for backward compat.

---

#### Step 2 — Dates on Workout Plan Page

**File:** `src/app/life-hub/workouts/page.js`

**Logic:** Compute the Monday of the current week using the same `getMonday()` helper from `src/app/api/life-hub/weekly-wrap/route.js`. Since this is client-side, inline the logic: `new Date()` → find most recent Monday → offset by `dayOfWeek` index (0=Mon, 6=Sun) to get each day's date.

**Display:** Under each day card's title, add a subtitle line:
```
Monday · Jul 7     (today highlighted differently — accent-blue border or "today" chip)
Tuesday · Jul 8    (past days — text-secondary, slightly muted)
Wednesday · Jul 9  (future days — normal)
```

**Today indicator:** Current day card gets `border: '2px solid var(--accent-blue)'` or a small `TODAY` chip in the card header.

**Tap behavior change:** Day cards no longer expand inline. Every tap navigates to `/life-hub/workouts/day/[dayIndex]`. The "Start Workout" and "▶ Resume Workout" buttons that currently appear inline move to the Day Hub.

**Risk:** The current page has complex expand/collapse state, the "✓ Done Today" button, and a day reassignment dropdown. All of that moves to the Day Hub. The plan page becomes a cleaner week-at-a-glance view only. The "Done Today" indicator (green checkmark) can stay on the plan page as a completion signal driven by `workout_logs`.

---

#### Step 3 — DV% Display Next to Nutrient Values

**The formula:** `Math.round((amount / DV[key]) * 100)` — `DV` is already exported from `src/lib/nutritionUtils.js`.

**Display pattern:** `100mg · 25% DV` — the `· 25% DV` portion is `var(--text-secondary)` at font-size 11px, rendered inline after the amount.

**Nutrients with no established DV:** `water_g`, `caffeine_mg`, `calories` (FDA uses 2000 cal reference separately — don't show % next to calories). Show nothing in the DV slot for these rather than "—" to avoid visual noise.

**Files to update:**

*`src/components/nutrition/EditFoodModal.js`*
- Every nutrient row in the chip-picker UI that shows an amount (e.g. "320mg") adds `· 25% DV` after it
- Import `DV` from `@/lib/nutritionUtils`
- Compute inline: `DV[key] ? `· ${Math.round((val / DV[key]) * 100)}% DV` : ''`

*`src/components/nutrition/AddFoodModal.js`*
- Same treatment in the manual entry review section where macros/micros are displayed before logging
- Also in the Favorites tab where a food's nutrient summary is shown

*`src/components/nutrition/SearchModal.js`*
- Food detail expansion shows nutrient rows — add DV% to each

*`src/app/life-hub/nutrition/page.js`*
- Micronutrient panel: already computes % for progress bars. Add the percentage as text next to the amount label in the per-nutrient row (e.g. "Vitamin C: 45mg · 50% DV")

*`src/app/life-hub/nutrition/log-manual/page.js`*
- Manual entry form — show DV% next to any field where user has entered a value (live-computed as they type)

**Risk:** Some nutrient values are 0 when not logged (don't show "0 · 0% DV" — only show DV% when value > 0). Cap display at 999% to prevent layout breaks for extreme values.

**What this unlocks for the user:** Transforms abstract numbers ("320mg sodium") into meaningful context ("320mg · 14% DV") at a glance. Particularly valuable for sodium (people chronically underestimate), iron (women often deficient), and vitamin D (almost everyone deficient). No coaching needed — the number tells the story.

---

#### Step 4 — Day Hub Page: Active Mode

**Route:** `src/app/life-hub/workouts/day/[dayIndex]/page.js`
- `dayIndex` is 0–6 (Mon–Sun)
- Page derives actual date: `getThisWeeksMonday() + dayIndex * 86400000`
- For historical access: accept optional `?date=YYYY-MM-DD` query param — if present, renders in read-only mode for that specific date regardless of dayIndex

**Data fetched on load (parallel `Promise.all`):**
1. `workout_plans` — active plan for user (for today's exercises + context_notes)
2. `workout_session_overrides` — any exercise swaps for today
3. `stretch_logs` — today's sessions (to compute phase completion per context field)
4. `workout_logs` — today's workout session (Phase 2 completion + coaching response)
5. `daily_checkins` — today's sore_spots (to flag relevant exercises)
6. `goals_profiles` — for bedtime stretch sleep correlation note

**Page sections:**

*Header row:*
```
[← Back to My Plan]    Wednesday · July 9 — Pull Day    [Phase dots: ⬜🔵⬜⬜]
```
Phase dots are 8px circles, left to right = Pre/Workout/Post/Bedtime. Color: grey=not started, blue=started (stretch log exists but today's full session may not be), green=complete.

*Phase 1 — Pre-Workout Stretches card:*
- Pulls recommended stretches via `getRecommendedStretches(todayBodyParts, soreSpots)` (already exported from `src/data/stretches.js`)
- Shows 3–5 dynamic stretches (filter by `stretch_type: 'dynamic'` or `ideal_timing: 'pre_workout'`)
- Each stretch card: name + duration + context_note (e.g. "Your lats are trained today — thoracic spine mobility improves overhead pull range")
- Tap to expand: full how-to instructions + why field from stretches.js
- Bottom: "▶ Start Pre-Workout Stretches" button → navigate to `/life-hub/workouts/stretching?context=pre_workout&bodyParts=back,biceps`
- Phase status banner: ✅ "Pre-workout stretches logged at 6:32am" if complete

*Phase 2 — Today's Workout card:*
- Exercise list from `workout_plans.plan[dayIndex].exercises`
- Applies `workout_session_overrides` — if override exists for today, show overridden exercise with small "(adjusted)" chip
- Each exercise: name + sets × reps + rep_range
- "Why this today?" collapsible: `exercise.context_note` from plan JSONB (empty on old plans — show nothing)
- "Prev session" hint: `MAX(weight_lbs)` from `workout_log_sets` for this exercise_name — shown in grey below the sets line ("Last time: 3 × 185 lbs")
- Sore spot flag: if today's sore_spots includes a body part relevant to this exercise → amber chip "⚠️ Your [body part] is flagged as sore — consider reducing load or modifying"
- Bottom: "▶ Start Workout" button → navigate to `/life-hub/workouts/log?day=[dayIndex]`
- Phase status banner: ✅ "Workout logged — 52 min · 3 working sets" if complete

*Coaching feedback panel (shown after Phase 2 complete):*
- Appears collapsed with header: "💬 Coach Feedback" + "NEW" badge if `coaching_feedback_read_at` is null
- Auto-expands on first visit if unread; marks `coaching_feedback_read_at = now()` on open
- Content: workout stats row (duration, sets, HR zones) + full `ai_coaching_response` text
- If response still generating: "Your coaching feedback is being generated — check back in a minute" (no spinner, just a note)
- If no coaching response was generated (e.g. workout pre-dates the feature): panel hidden

*Phase 3 — Post-Workout Stretches card:*
- Shows ONLY if Phase 2 is complete (no point doing post-workout stretches without a workout)
- Static stretches for today's muscle groups (filter `stretch_type: 'static'`, `ideal_timing: 'post_workout_or_bed'`)
- Context note per stretch (e.g. "Lat stretch — holding at longest position for 45s prevents the chronic shortening that limits range on next pull day")
- Bottom: "▶ Start Post-Workout Stretches" button → `/life-hub/workouts/stretching?context=post_workout&bodyParts=back,biceps`
- Subtitle: "Best done within 30 minutes — muscles are still warm and pliable"

*Phase 4 — Bedtime Stretches card:*
- Always shown regardless of workout completion (rest days have this too)
- Full-body static stretches for parasympathetic activation — 4–5 stretches, not muscle-group-specific
- If sleep correlation exists in coach_memory: show "Based on your history, stretching before bed improves your sleep score by ~12 points on average" — only if that observation exists
- Context note per stretch (e.g. "Supine twist — compresses and then decompresses the spinal discs; the bilateral asymmetry release lowers overall nervous system tension before sleep")
- Bottom: "▶ Start Bedtime Stretches" button → `/life-hub/workouts/stretching?context=bedtime`
- Subtitle: "10–15 minutes before sleep — activates parasympathetic nervous system, lowers resting HR"

**Read-only mode (past dates via `?date=`):**
- All "Start X" buttons replaced with "Completed at HH:MM" labels or "Not completed" in grey
- Phase status computed from historical logs on that date
- Coaching review always expanded (already read, historical context)
- Header shows actual past date prominently

---

#### Step 5 — Remove Inline Expand from Plan Page

**File:** `src/app/life-hub/workouts/page.js`

Remove: `selectedDay` state, the inline expand div that renders exercises, "Start Workout" / "Resume" / "Done Today" buttons within the expand.

Keep on the plan page: day card title + date + muscle group label + phase completion dots + "Today" indicator. The card itself is now a navigation link to `/life-hub/workouts/day/[dayIndex]`.

**The "Done Today" green state:** Preserve as a visual indicator on the plan page day card (green dot or checkmark on the card), driven by `workout_logs` query. This tells you at a glance which days are done without opening Day Hub.

**Risk:** `workout_session_overrides` are currently applied on this page. Once the page stops showing exercises, the override display moves entirely to the Day Hub. The override creation (from check-in) still writes to `workout_session_overrides` — no change there.

---

#### Step 6 — Wire "Start X" Buttons to Stretching Flow

The stretching page (`/life-hub/workouts/stretching/page.js`) currently determines session_type from a toggle the user sets manually. The Day Hub passes it via URL params.

**URL params accepted by stretching page:**
- `?context=pre_workout` — pre-selects the pre-workout session type, skips the toggle
- `?context=post_workout` — pre-selects post-workout
- `?context=bedtime` — pre-selects standalone, marks context as bedtime for log write
- `?bodyParts=back,biceps` — filters recommended stretches to these muscle groups (skip the "today's workout" inference logic since we already know)

**Stretching page update:**
```javascript
const searchParams = useSearchParams()
const contextParam = searchParams.get('context')
const bodyPartsParam = searchParams.get('bodyParts')?.split(',') || []
```
- If `contextParam` is set, lock the session_type toggle to that value (show read-only label, don't let user change it — they came from Day Hub for a specific phase)
- If `bodyParts` is set, pass directly to `getRecommendedStretches()` instead of inferring from today's workout logs

**Stretch log POST update:**
When logging session, include `context: contextParam || session_type` in the POST body. The API route saves it to `stretch_logs.context`.

**Risk:** If user navigates directly to the stretching page without params (e.g. from old bookmark), everything still works — `contextParam` is null, toggle shows normally, context saved as null or the selected session_type. Backward compatible.

---

#### Step 7 — Update generate-plan/route.js for context_note

**File:** `src/app/api/workouts/generate-plan/route.js`

**Change:** Add to the Claude prompt's output specification that each exercise object in the plan must include a `context_note` field — one sentence explaining why this exercise belongs in this specific split.

**Prompt addition (append to existing system prompt):**
```
For each exercise in the plan, add a "context_note" field — one sentence explaining 
why this exercise belongs in today's training context. Reference the muscle group split, 
movement pattern, or weekly programming logic. Examples:
- "Barbell rows are the primary horizontal pull — they build mid-back thickness that all other pulling accessories reinforce."
- "Romanian deadlifts hit the hamstrings eccentrically; pairing them with leg curls on the same day creates both eccentric and concentric stimulus for complete hamstring development."
- "Tricep pushdowns follow chest pressing because the triceps are already pre-fatigued from pressing — isolation at the end of a push day maximizes total tricep time-under-tension."
```

**Plan JSONB shape after update:**
```json
{
  "day_of_week": 2,
  "exercises": [
    {
      "name": "Barbell Row",
      "sets": 4,
      "reps": "8-10",
      "notes": "Retract scapula at top",
      "context_note": "Primary horizontal pull — builds mid-back thickness that all pulling accessories reinforce."
    }
  ]
}
```

**Backward compat:** Old plans without `context_note` just show nothing in the "Why this?" section. No migration needed on existing data. Users regenerate plans naturally as goals/equipment change.

---

#### Step 8 — AI Coaching Review Panel + Unread Badge

**DB column needed:** `workout_logs.coaching_feedback_read_at TIMESTAMPTZ` (from Step 1 migration)

**Day Hub coaching panel behavior:**
- Query: `SELECT ai_coaching_response, coaching_feedback_read_at, created_at, duration_seconds, hr_zones FROM workout_logs WHERE user_id = ? AND date(created_at) = today ORDER BY created_at DESC LIMIT 1`
- If `ai_coaching_response` is null AND `created_at` < 5 minutes ago: show "Generating coaching feedback..." (it's in-flight)
- If `ai_coaching_response` is null AND `created_at` > 15 minutes ago: show "No coaching feedback available for this session" (it failed silently)
- If `ai_coaching_response` is populated AND `coaching_feedback_read_at` is null: auto-expand panel, show "NEW" badge, call PATCH to set `coaching_feedback_read_at = now()` on open
- If already read: panel collapsed by default, no badge

**API route update:** `src/app/api/workouts/coaching-response/route.js` — when coaching response is saved, it's already writing to `workout_logs`. No change here.

**New PATCH endpoint or inline update:** The Day Hub needs to mark `coaching_feedback_read_at`. Options: (a) a tiny PATCH `/api/workouts/log/[id]/read` route, or (b) inline Supabase client update from the page component using `createClient`. Option (b) is simpler — the page already has auth context, no new route needed.

---

#### Step 9 — Rest Day Day Hub

**Same component, different data path:**

When `workout_plans.plan[dayIndex]` has `day_type: 'rest'` (or exercises array is empty/null), render the rest day variant:

*Header:* "Thursday · Jul 10 — Rest Day"

*Recovery Note card:*
- Queries `workout_logs` for the past 3 days — if 2+ active training days in a row: "You trained back-to-back on Tuesday and Wednesday — today's rest is structural, not optional. Your muscles repair during rest, not during training."
- If no recent training: "A planned rest day. Light movement is fine if you want it — a walk, some mobility work. Avoid anything that creates DOMS."

*Light Movement Suggestion card:*
- Based on what was trained recently: "Yesterday was a push day — your chest, shoulders, and triceps are in active repair. A walk or some light cycling is fine; avoid pressing movements."
- Static: computed from `workout_logs.day_label` of the most recent session

*Bedtime Stretches card:* Same Phase 4 content as active days

*No workout, no pre/post stretch phases shown.*

---

#### Step 10 — Unified History: Week-Grouped Day Hub Cards

**File:** `src/app/life-hub/workouts/history/page.js` — full rewrite

**Data query:** 
```sql
-- Get all workout sessions grouped by week
SELECT date_trunc('week', created_at) as week_start, 
       created_at, duration_seconds, day_label, hr_zones, 
       ai_coaching_response, coaching_feedback_read_at
FROM workout_logs 
WHERE user_id = ? 
ORDER BY created_at DESC

-- Get all stretch sessions grouped by week  
SELECT date_trunc('week', date::timestamptz) as week_start,
       date, session_type, context, duration_seconds, logged_at
FROM stretch_logs
WHERE user_id = ?
ORDER BY date DESC
```

**Page structure:**
```
Week of Jul 7                              [📊 View Weekly Wrap →]
  3 workouts · 8 stretch sessions · 4h 40m total
  ─────────────────────────────────────────
  Monday · Jul 7 — Push Day    ⬜⬜🟢⬜  → [tap = read-only Day Hub]
  Wednesday · Jul 9 — Pull Day ✅✅✅⬜  → [tap = read-only Day Hub]  
  Friday · Jul 11 — Legs       ✅⬜⬜✅  → [tap = read-only Day Hub]

Week of Jun 30                             [📊 View Weekly Wrap →]
  ...
```

Each day row in history:
- Day name + date + muscle group label
- 4 phase completion dots (computed from stretch_logs.context + workout_logs for that date)
- Duration chip if workout was logged
- 1-line coaching response excerpt (first 80 chars of `ai_coaching_response` + "...")
- Tapping opens read-only Day Hub at `?date=YYYY-MM-DD`

**Weekly Wrap link:** Query `weekly_wraps` for each week_start to show link only if wrap exists.

**Risk:** Performance — loading ALL history to group by week could be slow for users with years of data. Add pagination: load 8 weeks at a time, "Load more" button at bottom. First load = most recent 8 weeks only.

---

#### Step 11 — PRs in Exercise Library

**File:** `src/app/life-hub/workouts/exercises/page.js`

**Current detail modal:** Shows exercise name, muscle tags, instructions, "WHERE YOU SHOULD FEEL IT", "DO NOT" sections.

**Add "Your PR" section at top of modal:**
```
Your PR
─────────────────────────
Barbell Row    185 lbs × 5    Set on Jun 14
No PR yet — complete a working set to start tracking
```

**Query (on modal open, lazy-loaded per exercise):**
```sql
SELECT MAX(weight_lbs) as pr_weight, reps, created_at
FROM workout_log_sets
WHERE user_id = ? AND exercise_name = ? AND set_type = 'working' AND weight_lbs > 0
ORDER BY weight_lbs DESC
LIMIT 1
```

**Risk:** `exercise_name` matching — logged names must match library names exactly. Currently the workout log writes the name string from the plan. If names drift between the plan and the library, PRs won't surface. Add a note in the spec: the exercise library and exercise plan must use identical name strings. This is already the case today but worth being explicit.

---

#### Steps 12–13 — Sidebar Restructure + Stretch Library Rename

**`src/components/LifeHubSidebar.js` changes:**

Remove from Workouts dropdown:
- "Stretching & Mobility" link (page being retired)

Rename:
- "Stretch Library" → "Stretch Reference" (same URL or new URL `/life-hub/workouts/stretches`)

Update `workoutsActive` condition to include new routes and exclude retired one.

**File rename/move:** `src/app/life-hub/workouts/stretching/library/page.js` → `src/app/life-hub/workouts/stretches/page.js` (cleaner URL). Keep old URL redirecting for 30 days via `next.config.js` redirect rule in case of bookmarks.

**Retire:** `src/app/life-hub/workouts/stretching/page.js` — this file stays alive during the transition (Steps 4–9) because Day Hub buttons navigate to it. Once everything is wired and tested, delete this file. Add a note in the plan to confirm deletion at Step 13.

---

#### Step 14 — Weekly Completion Tracking Bar

**Where it appears:**
1. Top of workout plan page (`/life-hub/workouts`) — current week's completion
2. Each week group header in history — that week's completion

**Computation:**
- Planned workout days this week: count of days in `workout_plans.plan` where exercises array is non-empty (from active plan)
- Completed workout days: count of `workout_logs` entries this week
- Pre-workout stretch sessions: count of `stretch_logs` where `context = 'pre_workout'` this week
- Post-workout stretch sessions: count where `context = 'post_workout'`
- Bedtime stretch nights: count where `context = 'bedtime'`

**Display on plan page:**
```
This week: 2/3 workouts done · 1/3 pre-stretches · 1/3 post-stretches · 4/7 bedtime
[━━━━━━━━━━━━━━░░░░░░]  67% of training phases complete
```

**Data feeds into Daily Brief and coach_memory:** "User completed 4 of 12 training phases this week — workouts are consistent but stretch phases are being skipped" is exactly the kind of pattern the weekly Edge Function should be generating.

---

#### Step 15 — Food Water Content in Hydration Tab

**File:** `src/app/life-hub/health/water/page.js`

**New query:** Add to the existing data fetch:
```javascript
supabase.from('food_log_entries')
  .select('name, water_g, date, meal_slot')
  .eq('user_id', user.id)
  .eq('date', todayEST)
  .neq('meal_slot', 'drink') // drinks already counted in their own flow
  .gt('water_g', 0)
```

**Compute:** `foodWaterOz = foodEntries.reduce((s, f) => s + (f.water_g * 0.0338), 0)`

**Ring:** Add a 3rd arc segment to the hydration ring. Current: water blue + beverage purple. New: + food teal/green. Keep the goal progress bar counting only intentional water + drinks (not food water) — food water is a bonus display, not a target component.

**Breakdown text below ring:**
```
💧 Water logged:     48 oz
🥤 Beverages:        12 oz
🥗 From food:         8 oz  (cucumber, oatmeal, apple, broccoli)
──────────────────────────
Total hydration:     68 oz / 80 oz goal
```
The "from food" line lists up to 3 food names that contributed the most water_g.

**7-day chart:** Add food water as a stacked segment in each bar so the chart accurately represents total hydration over the week, not just logged water.

---

#### Step 16 — Photo Food Logging

**New route:** `src/app/api/nutrition/ai-photo-log/route.js`

```javascript
export async function POST(req) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase.from('profiles').select('is_disabled').eq('id', user.id).single()
  if (profile?.is_disabled) return NextResponse.json({ error: 'Account disabled' }, { status: 403 })

  // Rate limit: 10/day
  const { data: limitData } = await supabase.rpc('increment_rate_limit', {
    p_user_id: user.id, p_route: 'ai-photo-log', p_limit: 10
  })
  if (limitData?.blocked) return NextResponse.json({ error: 'Daily photo limit reached (10/day)' }, { status: 429 })

  const { imageBase64, mimeType = 'image/jpeg', userDescription } = await req.json()
  if (!imageBase64) return NextResponse.json({ error: 'imageBase64 required' }, { status: 400 })

  const systemPrompt = `You are analyzing a food photo to estimate nutritional content. 
Be honest about confidence. Return valid JSON only — no prose outside the JSON.
If user provided a description, use it to correct or refine your visual analysis.
Never store or reference the image beyond this analysis.`

  const userContent = [
    {
      type: 'image',
      source: { type: 'base64', media_type: mimeType, data: imageBase64 }
    },
    {
      type: 'text',
      text: `Analyze this food photo. ${userDescription ? `User says: <user_input>${userDescription}</user_input>` : ''}
      
Return JSON:
{
  "status": "identified" | "low_confidence" | "needs_retake",
  "confidence": "high" | "medium" | "low",
  "confidence_note": "Plain English explanation of what you see and how certain you are",
  "retake_reason": null or "Specific instruction for better photo",
  "items": [
    {
      "name": "Food name",
      "serving_size_label": "Estimated portion",
      "calories": number,
      "protein_g": number,
      "carbs_g": number,
      "fat_g": number
    }
  ]
}

Rules:
- Break multi-item plates into separate items when clearly distinct
- For unknown dishes: use visual cues (plate size, item count, sauce color) to estimate
- If confidence is low, still return your best guess in items[] but set status to low_confidence
- Only use needs_retake when the image quality prevents ANY meaningful analysis
- Never guess wildly on a high-confidence claim — state uncertainty honestly`
    }
  ]

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 600,
    system: systemPrompt,
    messages: [{ role: 'user', content: userContent }]
  })

  let result
  try {
    result = JSON.parse(message.content[0].text)
  } catch {
    return NextResponse.json({ error: 'Parse failed', raw: message.content[0].text }, { status: 500 })
  }

  return NextResponse.json(result)
}
```

**AddFoodModal.js changes:**
- Add 📷 Photo tab as 4th tab (after 🔍 Search Database)
- Tab content: file input (`<input type="file" accept="image/*" capture="environment">`) + drag-drop zone for desktop
- Client-side resize before upload: Canvas API, max 800px on longest dimension, output as JPEG base64
- On upload: show preview + "Analyzing..." spinner while POST fires
- On response: render confidence chip + Claude's note + pre-filled form fields (same pattern as AI fill → log-manual flow via sessionStorage)
- "Help me guess better" text field: appears when confidence is medium/low; user types description; re-runs POST with same image + userDescription
- "Retake" button: clears image, shows retake_reason as instruction text above the file input

**What gets passed to log-manual via sessionStorage:**
```json
{
  "source": "photo",
  "items": [...],  // array of items from Claude
  "confidence": "medium",
  "confidence_note": "Looks like a chicken shawarma wrap...",
  "isEstimate": true
}
```
The log-manual page shows "📷 AI Photo Estimate — review before logging" banner at top when `source = 'photo'`.

---

### SECTION 3 — What Can Break: Risk Registry

**Risk 1 — workout_session_overrides ignored on Day Hub**
The check-in system can propose exercise swaps that write to `workout_session_overrides`. The current plan page reads these on mount and substitutes exercise names. If the Day Hub forgets to do the same, a user with an override will see the wrong exercise in Phase 2.
*Fix:* Day Hub must query `workout_session_overrides WHERE date = today` on load and apply substitutions before rendering Phase 2 exercise list. Also show a chip: "⚡ Modified from check-in suggestion: Lunges → Leg Press (knee concern)".

**Risk 2 — Stretching page direct navigation breaks after context param wiring**
Once the Day Hub buttons pass `?context=pre_workout` to the stretching page and the page locks the session_type based on that param, a user who navigates directly to `/life-hub/workouts/stretching` without params still needs to see the full toggle. Must test both paths (with and without params) before retiring the stretching page.

**Risk 3 — Exercise name string mismatches break PR lookup**
PRs are queried by `exercise_name` string match against the library. If names differ by even a space or capitalization, PRs won't surface. Need to validate that `exercises` table names and `workout_log_sets.exercise_name` values match exactly. Consider adding `exercise_id` to `workout_log_sets` as a more robust FK join — but this is a larger schema change to defer unless mismatch issues surface.

**Risk 4 — Photo log API cost spike**
Vision calls with Sonnet cost significantly more than text calls. Rate limit is 10/day via `api_rate_limits`. Must ensure the rate limit check actually blocks at 10 — test this before deploying. Also confirm `imageBase64` is validated for reasonable size server-side (reject anything over 2MB after decoding) to prevent abuse.

**Risk 5 — generate-plan prompt changes break existing plan JSONB reads**
If the plan generation prompt starts producing `context_note` fields, existing code that reads the plan JSONB is fine (it just ignores unknown fields). But if the prompt changes the structure of the exercises array in any other way, existing plan page logic could break. Scope the prompt change narrowly — only add `context_note` to each exercise object, nothing else.

**Risk 6 — History page performance with all-time data**
Loading all workout_logs + stretch_logs to group by week could be slow. Implement cursor-based pagination from the start: first load = 8 most recent weeks, "Load 8 more weeks" button triggers next fetch. Do not try to load all-time data in one query.

**Risk 7 — Bedtime stretch context collision**
A user who does a stretch session late at night directly on the stretching page (without coming from Day Hub) will have `context = null` (or 'standalone'). The Day Hub's bedtime phase won't mark complete. This is acceptable behavior — if you didn't go through the bedtime flow, it doesn't count as a bedtime session. The user can also tap "Start Bedtime Stretches" even after doing stretches independently, which will navigate them to the flow and log a context-tagged session.

**Risk 8 — DV% showing on zero values**
If a food has `sodium_mg: 0` (logged but zero), showing "0mg · 0% DV" is noise. Only render the DV% component when `value > 0`. This needs to be enforced in every file that adds DV% display, not just one place.

**Risk 9 — Coaching feedback read_at race condition**
If a user opens the Day Hub on two devices simultaneously, both will see the "NEW" badge and both will fire the PATCH to set `coaching_feedback_read_at`. The second PATCH will overwrite the first with a slightly later timestamp — this is harmless. No locking needed.

**Risk 10 — Monthly Wrap upgrade changes data source mid-history**
When Monthly Wrap is upgraded to use `weekly_wraps.report_data` as its primary source, any months generated BEFORE that upgrade used raw table queries. The cached `ai_narrative` and `report_data` for those old months are already stored in `monthly_wraps` — so regenerating isn't needed. But the first month generated AFTER the upgrade will use a different data pipeline. This is fine as long as the report_data schema stays consistent (it does — both pipelines produce the same field names).

---

### SECTION 4 — Things Not Yet Discussed That Would Make This App Significantly Better

These are ideas beyond everything discussed so far. Not specced yet — flagged for consideration.

---

**A. Workout Volume Tracking + Overload Alerts**

Currently the app tracks sets and reps but doesn't compute total weekly volume (sets × reps × weight) per muscle group. Progressive overload requires that volume increases over time, but there's no signal when a user is stagnating (same weight/reps for 3+ weeks) or over-reaching (volume spike that precedes injury). A simple volume dashboard on the history page (or within the Exercise Library PR section) showing weekly volume per muscle group over the past 8 weeks as a sparkline would surface this. The coach_memory Edge Function should flag: "Bench press weight hasn't increased in 5 weeks — user may have stalled. Recommend deload or form check."

**B. Meal Timing Intelligence**

The app knows WHEN each food was logged (via `created_at`). It knows when the user works out (via `workout_logs.created_at`). It knows bedtime (`goals_profiles.bedtime`). It knows wake time (`goals_profiles.wake_time`). It currently does nothing with the relationship between meal timing and performance/recovery. Examples of what should be possible:
- "You consistently eat your last meal within 90 minutes of sleep — your sleep scores average 8 points lower on those nights vs nights with a 2+ hour gap"
- "On days you have a protein-heavy breakfast before 9am, your afternoon energy check-in averages 0.8 points higher"
- "You worked out at 6pm today but didn't log any food in the 2-hour post-workout window — that's when muscle protein synthesis is highest"
This is a coach_memory and Daily Brief feature — the data is already there, just not being connected.

**C. Workout Plan Auto-Progression**

The current plan is static — the same exercises at the same rep ranges every week until the user manually regenerates. Real programming has built-in progression: week 1 = 3×10, week 2 = 3×10 heavier, week 4 = deload. The app could implement a simple linear progression overlay without changing the plan structure: track `workout_log_sets` to detect when the user hits the top of their rep range for 2 consecutive sessions → surface a suggestion to increase weight by 5lbs. Not an automatic change — a chip that says "You've hit 10 reps at 185 twice — consider moving to 190 this week." This can live in the Day Hub Phase 2 card next to each exercise.

**D. Nutrition Periodization (Eat Around Training)**

The app knows which days are training days. A very common and effective nutrition strategy is to eat more calories on training days and fewer on rest days. The current TDEE target is the same every day. Adding a simple training-day / rest-day calorie split would make the nutrition guidance significantly more effective:
- Training days: TDEE + 100–200 cal (mostly carbs, for fuel and recovery)
- Rest days: TDEE - 100–200 cal (mostly protein-maintained, lower carbs)
This could be a toggle in Goals Setup ("Use training-day/rest-day calorie cycling") with the math shown clearly. The nutrition page daily target would then update based on whether today is a planned training day.

**E. Sleep Debt Tracking**

The app has 7+ days of sleep data. It doesn't compute cumulative sleep debt — the gap between total actual sleep and total needed sleep over a rolling 7-day window. A user who sleeps 6h/night for 5 days has built 7.5 hours of sleep debt (assuming 7.5h target). This shows up as impaired performance and mood, but the user may not connect it to sleep. A simple sleep debt indicator on the Health page ("You have ~6h of sleep debt this week — it takes approximately 3 nights of full sleep to fully recover") would be educational and actionable. Feeds into Recovery Score and Daily Brief.

**F. Hydration Timing Intelligence**

The app now has per-entry logged_time on water logs. It computes the hydration timing chart (18 bars, 5am–11pm). It should extend this to note: (a) pre-workout hydration status — were you well-hydrated in the 2 hours before your workout? (b) morning hydration velocity — you lose ~500ml overnight breathing; how quickly do you replace it? (c) bedtime hydration — drinking large amounts within 2 hours of sleep disrupts sleep via nocturia. These are actionable patterns, not just bar chart data.

**G. Goal Progress Velocity**

The weight/measurement tracking is currently retrospective — it shows history. It should project forward: "At your current rate of change (−0.6 lbs/week average over 4 weeks), you'll reach your target of 180 lbs in approximately 11 weeks." This is motivating when on track and a gentle reality check when off track. If weight has stalled for 3+ weeks, a different message: "Weight has been flat for 3 weeks — this is common at this stage. Your options: reduce calories by 100–150, add 30 min of walking, or stay the course if you feel like you're building muscle (measurements can tell the story better than the scale right now)." Already have all the data; just not projecting from it.

**H. Check-In Pattern Analysis**

The check-in system collects energy + mood 1–5 twice daily. After 30+ days, there are patterns: worst energy day of week, time-of-month patterns, correlation with workout days/rest days, correlation with sleep scores. None of this is surfaced. A simple "Your Patterns" card on the Life Hub home page after 30+ days of check-in data: "Your Tuesday energy averages 2.1 — lowest day of the week. Your Friday energy averages 4.3 — highest. This pattern holds regardless of workout schedule." This is the kind of personal insight that makes the app feel like it actually knows you.

**I. Food Logging Streak + Consistency Score**

Study hub has a 30-question/day streak. Life Hub has no equivalent engagement mechanic. A food logging consistency score (percentage of days with ≥ 3 meal slots logged, rolling 7-day) on the Nutrition page would motivate the habit without being punitive. Not a streak (which breaks when you miss a day and feels bad) but a rolling average: "You've logged 6/7 days this week — that's your best consistency in a month." Feeds into coach_memory and Daily Brief framing.

**J. Cross-Feature Correlation Cards**

The app sits on top of an unusually complete personal dataset: sleep, workouts, nutrition, hydration, steps, HR, mood, energy, weight, supplements, stretches. No other app has all of this for one person. The unique value is surfacing correlations across these dimensions that the user would never notice themselves. A "Patterns Discovered" section on the Life Hub home or Overview page — max 2 cards, rotated weekly by the coach_memory Edge Function — showing things like:
- "On days you hit 8k+ steps, your dinner logged calories are 340 lower on average — you naturally eat less when you're more active."
- "Your sleep scores are 14 points higher when you log 80g+ protein. This may be related to tryptophan availability for serotonin/melatonin production."
- "Your highest energy check-ins all occur within 36 hours of a strength workout — your energy pattern is training-response, not sleep-response."
These are real discoveries from real data. This is the feature that would make a user show this app to everyone they know.

---

### SECTION 5 — Master DB Change Tracker for All Planned Work

| Column/Table | Change | Required By | Migration Timing |
|---|---|---|---|
| `stretch_logs.context` | ADD TEXT | Day Hub phase completion | Step 1 — before any Day Hub work |
| `workout_logs.coaching_feedback_read_at` | ADD TIMESTAMPTZ | Day Hub unread badge | Step 1 — before Day Hub Step 8 |
| `workout_log_sets.exercise_id` | Possible future ADD | PR robustness | Deferred — only if name mismatch becomes a problem |
| `push_subscriptions` | NEW TABLE | Phase M (push notifications) | Phase M — separate build |
| `push_notification_log` | NEW TABLE | Phase M | Phase M |

All other planned features use existing tables and columns. No schema changes beyond what's listed above are required for Steps 2–20.

---

### SECTION 6 — CLAUDE.md Updates Required When Each Step Ships

These are directory structure and feature description updates that must happen in the same commit as each step:

- **Step 2** (dates on plan page): update workout/page.js description to mention date display + Day Hub navigation
- **Step 4** (Day Hub): add `day/[dayIndex]/page.js` to directory structure under `life-hub/workouts/`
- **Step 12** (retire stretching page): remove `stretching/page.js` from directory structure; rename `stretching/library/page.js` → `stretches/page.js`
- **Step 13** (sidebar): update `LifeHubSidebar.js` description to reflect 4-item Workouts dropdown
- **Step 16** (photo log): add `ai-photo-log/route.js` to directory structure under `api/nutrition/`
- **Every step**: update relevant page and route descriptions when behavior changes

