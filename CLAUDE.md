# Cert Study App — CLAUDE.md

## Project Overview
A personal certification study app for CCNA, Network+, and Security+ exam prep. Built with Next.js App Router, Supabase, and the Anthropic Claude API.

**Active branch:** `claude/sleepy-keller-rqiv6h`

**Deploy rule:** After every push to the feature branch, also merge to `main` so Vercel deploys immediately. Single user, no PR review needed.

---

## Tech Stack
- **Framework:** Next.js (App Router, `src/` directory, Turbopack)
- **Database:** Supabase (PostgreSQL + RLS)
- **Auth:** Supabase Auth
- **AI:** Anthropic Claude API (`claude-sonnet-4-6`)
- **Styling:** Inline styles only — no Tailwind. CSS variables throughout (see below)

## CSS Variables
```
var(--accent-blue)        primary brand blue
var(--surface)            card/panel background
var(--background)         page background
var(--border)             border color
var(--text-primary)       main text
var(--text-secondary)     muted text
var(--success)            green
var(--warning)            yellow/orange
var(--error)              red
var(--error-border)       red border variant
var(--accent-purple)      #a78bfa
```

## Section Identity Colors (Life Hub)
Each Life Hub section has a dedicated accent color applied via the `SECTION_COLORS` constant in `LifeHubSidebar.js`. Use these for active nav states, section headers, card accent borders, and page-level color theming.
```
Overview    #a78bfa   (accent-purple — consistent with existing brand)
Goals       #06b6d4   (cyan/teal)
Health      #22c55e   (green)
Nutrition   #f97316   (orange)
Workouts    #3b82f6   (blue)
```

---

## Key Rules
- **Inline styles only** in JSX — never Tailwind classes
- **No comments** unless the WHY is non-obvious
- **Security:** `ANTHROPIC_API_KEY` is secret, never share. Only `NEXT_PUBLIC_` Supabase keys are safe.
- **Mobile responsive via `@media (max-width: 768px)`** — every new page and component must reflow to single column with no horizontal scroll; verify this before marking UI done
- **Every AI route must use `getUser()` not `getSession()`** — and check `is_disabled` on the profiles table before proceeding
- **Every new DB table must have RLS in the same migration** — no exceptions; pattern: `user_id = auth.uid()`; verify via Supabase MCP before referencing in code
- **All user-supplied free text injected into AI prompts must be wrapped in `<user_input>` tags** with a note telling Claude to treat it as data only
- **Every new loggable feature ships with a reset row in Settings** in the same build session
- **Before touching any file in a parallel sync pair** (see Parallel Implementations section), check whether the partner file needs the same change and include it in the same commit

## No-Rebuild & No-Assumption Rules (Enforced — Do Not Skip)

### Never Rebuild What Is Already Built
- **Before writing a single line of code for any feature, read `build-notes.md` and verify the feature is NOT already marked ✅ Built in the Phase Log or the Confirmed Built table at the top of Future Features.**
- If a feature shows ✅ Built anywhere in the notes, DO NOT rebuild it, re-implement it, or create a duplicate. Stop and read the existing implementation instead.
- If a feature shows ⚠️ Partial, ask the user what specifically is missing before writing any new code — do not assume.
- **The only valid reason to touch a ✅ Built feature is an explicit bug fix or an explicit user-requested enhancement.** Even then, state what you are changing and why before making any edits.

### Never Assume — Always Ask
- **If there is any ambiguity about whether something is built, partially built, or not built — ASK before starting.** Do not infer from file names, state variable names, or partial grep matches. Read the actual implementation.
- **If the user's request could be interpreted two or more ways, ask which they mean** before writing code. One clarifying question saves more time than a wrong implementation.
- **If a specced feature depends on another feature being built first, confirm the dependency is met** before starting. Do not assume the prerequisite exists because it was discussed.
- **Never assume a migration has been applied to the database.** Before referencing any table or column in new code, explicitly confirm it exists via Supabase MCP `list_tables` or the Database Tables section in `build-notes.md`. "We planned to add it" is not the same as "it exists."

### The One-Source-of-Truth Rule for Build Status
- **A feature has exactly ONE authoritative status:** its entry in `build-notes.md`.
- Built = moved to Phase Log. If it is still in Future Features with a ✅ tag, that tag is stale — move it to the Phase Log in the same session it was verified built.
- **No feature may exist in both Future Features AND the Phase Log at the same time.** If you see this, resolve it immediately before building anything else.
- When a session ends, every feature touched (built, partially built, or just discussed) must have its status updated in `build-notes.md` before the commit. No exceptions.

## Session Boundary Protocol (After Context Compaction or Long Pause)
- **Before writing any code in a resumed session:** Read the last 3 entries of the Phase Log in `build-notes.md` and the top of the Future Features section. The compaction summary is accurate but not sufficient — the actual file state is authoritative.
- **After any long pause mid-task:** Re-read the specific file being edited before resuming. Line numbers shift after edits; stale line references cause wrong edits.
- **Before committing:** Confirm current branch with `git branch --show-current`. Never commit to the wrong branch.

## New Route Checklist (Gate Before Marking Any API Route Done)
Run through this before committing any new route:
- [ ] Uses `getUser()` not `getSession()`
- [ ] Checks `is_disabled` if it makes an AI call
- [ ] Added to `src/lib/rateLimit.js` LIMITS map (all window variants if applicable)
- [ ] Uses atomic `rpc('increment_rate_limit')` pattern — not read-then-check
- [ ] All user-supplied strings sanitized and wrapped in `<user_input>` tags with length caps
- [ ] Every DELETE/PATCH includes `.eq('user_id', user.id)`
- [ ] No variable referenced before it's defined in scope (trace auth flow from top of route)
- [ ] DB table/column referenced was confirmed to exist before writing the code

## New UI Checklist (Gate Before Marking Any Page or Component Done)
- [ ] `@media (max-width: 768px)` breakpoint — grids reflow to 1 col, no horizontal scroll
- [ ] **No font below 12px on mobile; question/answer body text ≥15px** — never shrink text to force a desktop layout to fit a phone
- [ ] All colors use CSS variables — no hardcoded hex
- [ ] Inline styles only — no Tailwind classes
- [ ] `useSearchParams()` wrapped in `<Suspense>` if used (Vercel build fails otherwise)
- [ ] Modals have `maxHeight: '90vh'` and `overflow-y: auto`
- [ ] Modals close on Escape + backdrop click, and carry `role="dialog"` + `aria-modal="true"` + `aria-label`; icon-only buttons have `aria-label`
- [ ] Click-only custom controls (clickable `<div>`s, rating chips, rings) carry `role="button"` + `tabIndex={0}` + `aria-label`/`aria-pressed`/`aria-expanded` + `onKeyDown` (Enter/Space); decorative SVGs are `aria-hidden` (S14 a11y pattern, Phase 138)

## Partial Feature Discipline
- **⚠️ Partial entries must list exactly what's missing** — not just the flag. A ⚠️ Partial entry without a bullet list of unbuilt sub-items is ambiguous and will cause re-work.
- **Before calling a ⚠️ Partial feature "done," read the original spec** and verify every sub-item, not just the one the user asked about. Many features have 5 steps and only 3 were built.
- **If something is "probably" already built** — stop and verify. Grep for the key function or read the file. "Probably" is not a build status.

## Security Rules (Enforced — Do Not Skip)
These rules were established after a full top-to-bottom security audit and must be applied to every new route and every new feature.

### Rate Limiting
- **Every new route that triggers an AI call must be added to `src/lib/rateLimit.js` LIMITS map** — no exceptions
- **Every route with multiple AI-window variants** (e.g. morning/afternoon/evening) must have a separate LIMITS entry for each variant key the code generates
- **Sensitive non-AI actions must also be rate-limited:** PIN verify/remove (10/hr), recovery code generation (3/hr), any "reset all X" action (5/hr)
- **Use the atomic increment-first pattern for all custom rate limiting** (don't read-then-check-then-increment — use `rpc('increment_rate_limit')` first and check the returned count)

### Prompt Injection
- **Arrays of user-controlled strings injected into AI prompts must be sanitized:** `.slice(0, MAX_ITEMS).map(s => String(s).slice(0, MAX_CHARS)).join(', ')` then wrap the whole value in `<user_input>` tags
- **This includes: exercise names, food names, sore spots, supplement names, tag arrays** — anything the user can write or rename
- **Fields that come from static server-side data (e.g. exercise IDs, template text) do NOT need user_input tags** — only user-editable fields do
- **`<user_input>` tags never nest** — if a block is already wrapped, don't wrap sub-fields again inside it

### Input Validation
- **All string inputs from the client must have length caps** before being used in DB queries, AI prompts, or passed to external APIs
- **Suggested caps:** user-facing names → 200 chars; descriptions/notes → 1000–2000 chars; arrays → 20–30 items max; each item in array → 100 chars
- **Any client-supplied numeric `count` that controls a loop must be validated** (min 1, max reasonable ceiling) — unbounded counts can cause infinite loops or runaway DB queries
- **URL-type fields (webhooks, push endpoints) must be validated:** must be `https://`, max 2048 chars

### IDOR / Ownership Guards
- **Every DELETE and PATCH in a Supabase query must include `.eq('user_id', user.id)`** — even if RLS covers it, defense in depth
- **When deleting child rows by a parent ID (e.g. sets by log_id), always add `.eq('user_id', user.id)` to the child delete as well**
- **Owner admin routes that accept a `userId` param must check `if (userId === user.id) return 400`** before operating on self (except routes that are explicitly self-management)

### Message History Sanitization
- **Any route that accepts client-supplied message history and forwards it to the Anthropic API must apply:**
  1. Role whitelist: `.filter(m => ['user', 'assistant'].includes(m.role) && typeof m.content === 'string')`
  2. History cap: `.slice(-20)`
  3. Content cap: `.map(m => ({ ...m, content: m.content.slice(0, 2000) }))`
- The reference implementation is `src/app/api/chat/route.js` — always match it

### Variable References
- **Never reference a variable that hasn't been defined** in the same function scope — e.g., `session.user.id` when only `user` was destructured from `getUser()`. Always trace the auth flow from the top of each new route.

---

## Parallel Implementations — Must Stay in Sync

`src/lib/nutritionUtils.js` is the **single source of truth** for all nutrition constants. Import from it — never redefine locally.

### What's Centralized (import, don't copy)
| Export | Used by |
|--------|---------|
| `MEAL_SLOTS` | All nutrition pages — import and derive labels/keys from the object array |
| `MEAL_NUTRITION_KEYS` | API routes `log/route.js` and `my-foods/route.js` — derive MICRO_FIELDS from it |
| `getDietaryWarnings` | `SearchModal`, `meal-plan/page.js` — never re-implement dietary rules |
| `categorizeFoods(foods)` | `add-food/page.js`, `SavedFoodsTab.js` — always use this for is_drink/is_ingredient/is_snack splits |
| `buildFoodLogEntry(food, slot, sv, source)` | `add-food/page.js` (and any future log-entry point) — never build the entry object manually |
| `FOOD_CATEGORIES`, `foodToCategory()`, `categoryToFlags()` | EditFoodModal, add-food/page.js, SearchModal — always import, never redefine locally |

### What Still Requires Manual Sync (no shared import)
These pairs can't easily share code but must be kept in sync manually. Any change to one must be applied to the other in the **same commit**.

| What | File A | File B | What must match |
|------|--------|--------|-----------------|
| Favorites sub-tabs UI | `src/components/nutrition/SavedFoodsTab.js` | `src/app/life-hub/nutrition/add-food/page.js` | Same 5 sub-tabs (All/Foods & Meals/Drinks/Snacks/Ingredients), same `localStorage` key `favTab`, same `categorizeFoods()` call — (AddFoodModal deleted Phase 94) |
| Favorites sub-tabs UI | `src/components/nutrition/SavedFoodsTab.js` | `src/app/life-hub/nutrition/add-food/page.js` | Same 5 sub-tabs (All/Foods & Meals/Drinks/Snacks/Ingredients), same `localStorage` key `favTab`, same `categorizeFoods()` call |
| Time picker on log | `src/components/nutrition/SavedFoodsTab.js` (log expand panel) | `src/app/life-hub/nutrition/add-food/page.js` (expanded card) | Both must show time input, default to now, pass `logged_time` to the log API |
| Drink log time picker | `src/app/life-hub/health/water/page.js` (logModal + editLogModal) | Any future drink-logging surface | Both the add modal and the edit modal must include a time input; PATCH must send `date` + `logged_time` |
| Drink nutrient picker | `src/app/life-hub/health/water/page.js` (`DRINK_EXTRA_NUTRIENTS`) | `src/components/nutrition/EditFoodModal.js` (NUTRIENT_GROUPS) | When a new nutrient is added to `MEAL_NUTRITION_KEYS`, add it to both pickers |
| OFF nutrient extraction | `src/app/api/nutrition/search/route.js` | `src/app/api/nutrition/ai-micro-fill/route.js` (prompt fields) | When a new nutrient column is added, update both the OFFs extraction AND the AI prompt |
| DV%/mg toggle | `src/components/nutrition/EditFoodModal.js` | `src/components/nutrition/ManualFoodForm.js`, `src/app/life-hub/health/water/page.js`, `src/components/nutrition/SearchModal.js` | All files must show the same toggle, same conversion formula, same "no DV" fallback behavior |

### Time Logging Pattern — `logged_time`
Any log entry surface (food or drink) that lets the user set a custom time must:
1. Show a `<input type="time">` defaulting to `nowTimeString()` (HH:MM format)
2. Pass `logged_time: "HH:MM"` in the POST body to `/api/nutrition/log`
3. For edits (PATCH), send both `date` (the entry's date) and `logged_time` — the route constructs `created_at` from these
4. The API route constructs `created_at = ${date}T${logged_time}:00` and inserts/updates it
5. **All three entry points must do this the same way:** `SavedFoodsTab`, `add-food/page.js`, `water/page.js` (search modal + saved drink chip flow)

### New Nutrient Checklist
When adding a new nutrient to `MEAL_NUTRITION_KEYS`, touch ALL of these in the same commit:
1. `src/lib/nutritionUtils.js` — add to `MEAL_NUTRITION_KEYS`, `TRACKED_MICRO_KEYS`, `DV`, `MICRO_GROUPS`
2. `src/app/api/nutrition/search/route.js` — add OFFs extraction with correct unit conversion
3. `src/app/api/nutrition/ai-micro-fill/route.js` — add to prompt JSON
4. `src/components/nutrition/EditFoodModal.js` — add chip to the correct NUTRIENT_GROUPS group
5. `src/app/life-hub/health/water/page.js` — add to `DRINK_EXTRA_NUTRIENTS` if it's an electrolyte/vitamin
6. `src/data/nutrients.js` — add encyclopedia entry (slug, key, rdv, tags, etc.)
7. `src/app/life-hub/nutrition/encyclopedia/page.js` — add color entry
8. **DB migration** — new NUMERIC column on `food_cache`, `my_foods`, `food_log_entries`, `meal_plan_entries`

---

## Session Rules

### Deploy Rule — After Every Push
After pushing to `claude/sleepy-keller-rqiv6h`, always merge to `main` so Vercel deploys:
```
git push origin HEAD:main
```

### MD Notes — Enforced by Pre-Push Hook
A git hook at `.githooks/pre-push` **blocks the push** if code files changed but `CLAUDE.md` and `build-notes.md` were not updated in the same commit. After cloning, run `npm run setup-hooks` once to activate it.

Both `CLAUDE.md` and `build-notes.md` must be updated in the **same commit** as any feature or fix. Specifically:
- **CLAUDE.md:** update directory structure if files added/removed, update relevant feature section, update lab set counts/step counts if labs changed
- **build-notes.md:** add new phase entry at the top of the Phase Log, update Database Tables if schema changed, remove completed items from Future Features

### After Every Change or Fix
Always provide a brief summary covering:
1. **What the problem was** (or what was requested)
2. **What was changed** (files/logic updated)
3. **What to test** to confirm it works correctly

### Feature Tracking — Enforced Every Session
- **Any feature discussed but not built in the same session must be added to `build-notes.md` Future Features before the conversation ends.** Even a one-liner placeholder is enough. No exceptions.
- **At the start of any planning session** ("what should we build?", "what's left?", "let's make a plan") — read the Future Features section of `build-notes.md` before discussing new ideas. Do not re-spec things already captured.
- **When a feature is built**, move its entry from Future Features to the Phase Log in the same commit. Never leave it in both places. Also remove or collapse the spec body in Future Features — a one-line reference is enough. The full spec living in Future Features after it's built is how stale entries accumulate.
- **When a DB table is created or column added**, update the Database Tables section in `build-notes.md` in the same commit.
- **When a security item is built**, mark it ✅ in the Security Status table in `build-notes.md` in the same commit.
- **QA items** in the Untested section are removed once the user confirms tested and passing.

---

## Directory Structure
```
src/
  app/
    api/
      reset/route.js                   POST — scoped data reset; uses getUser() + is_disabled check
      bookmarks/route.js               CRUD for bookmarked questions
      generate-questions/route.js      Template-only question serving (spaced repetition weighting, no AI calls); uses getUser() + is_disabled check
      generate-templates/route.js      AI template generation (batch of 5); owner-only; TWO-stage quality gate → (1) fact-check verify pass (second SME Claude call checks each mc/multi: marked answer correct? co-equal distractor? factual error? — with best-answer nuance; rejects failures) (2) Jaccard dedup ≥0.55 vs existing pool (all difficulties) + within batch; returns {generated, rejected, duplicates, warning}; maxDuration=60; difficulty guide = voice-constant, only distractor depth changes; injects domain sub-objectives (from examObjectives.js) marking uncovered ones to prioritize, tags each template with `sub_objective` id
      generate-flashcards/route.js     AI flashcard generation; owner-only; uses getUser()
      test-chat/route.js               Tutor chat during practice tests; uses getUser()
      chat/route.js                    General study chat (FloatingChat component); uses getUser() + is_disabled check
      wrong-answers/route.js           GET wrong answers by cert (deduped by question text)
      lab-doc-feedback/route.js        AI feedback on step documentation; uses getUser() + is_disabled check; prompt injection protected
      owner/
        guide-feedback/route.js        GET all guide_feedback reports / DELETE ?id= — owner only (isOwner from src/lib/owner.js), admin client; no AI
        delete-templates/route.js      POST { cert } — owner only; HARD delete question_templates for a cert (or 'all'); safe (flagged_questions FK is SET NULL; answer history/topic_performance unaffected); returns deleted count
        verify-pin/route.js            POST — verifies owner PIN against OWNER_PIN_HASH env var; 3-attempt lockout for 1 hour; owner email check; DB-persisted lockout in api_rate_limits (survives cold starts)
        generate-invite/route.js       POST — owner only; generates random XXXX-XXXX invite code; inserts to invite_codes table
        admin/
          users/route.js               GET — owner only; lists all auth users + profile data (display_name, is_disabled, has_pin) via admin client
          toggle-disable/route.js      POST — owner only; flips is_disabled on profiles; cannot self-disable
          force-logout/route.js        POST — owner only; invalidates all sessions for a user via admin client
          send-reset/route.js          POST — owner only; sends password reset email via admin client
          clear-pin/route.js           POST — owner only; nulls out settings_pin_hash on profiles
          reset-2fa/route.js           POST — owner only; deletes all TOTP factors for a user via admin client + clears their recovery codes
      invite/
        validate/route.js              GET ?code= — public; checks if code exists and unused; IP-based brute force protection (5 failed attempts/hr blocks IP); records attempts in join_attempts table
        signup/route.js                POST { code, email, password } — public; THE only account-creation path (public signups OFF in Supabase Auth); IP rate limit via check_join_rate_limit + join_attempts; atomically claims the code (used_at) → admin createUser (email_confirm: true) → sets used_by; releases the claim if creation fails (Phase 142)
      lab-summary/route.js             AI lab completion summary (3 sections); uses getUser() + is_disabled check; prompt injection protected
      delete-account/route.js          POST — full cascade delete across all tables + supabase admin auth user removal; uses getUser()
      push/
        subscribe/route.js             POST upserts to push_subscriptions (onConflict user_id,endpoint); DELETE removes by user_id+endpoint; getUser() on both; no AI
      2fa/
        generate-recovery/route.js    POST — generates 10 bcrypt-hashed recovery codes, stores in recovery_codes table, returns plain codes once; uses getUser()
        use-recovery/route.js         POST — verifies recovery code against hashes, marks used, unenrolls all TOTP factors via admin client; uses getUser()
      settings-pin/
        set/route.js                   POST — bcrypt hash PIN and save to profiles.settings_pin_hash; uses getUser()
        verify/route.js                POST — bcrypt compare PIN against stored hash; uses getUser()
        remove/route.js                POST — verify current PIN then null out hash; uses getUser()
      goals/
        generate-overview/route.js     POST — AI overview from goals_profiles; uses getUser() + is_disabled check; prompt injection protected; only called from handleFinish() on setup page
        progress-photos/route.js       GET list with signed URLs (1hr); POST upload with magic byte validation + Supabase Storage; DELETE removes from Storage + DB; uses getUser() + is_disabled check
      supplements/
        generate-profile/route.js      POST — AI supplement info card (Sonnet); cached in supplement_profiles by normalized name (shared across users); uses getUser() + is_disabled check; supplement name wrapped in user_input tags
        ai-fill/route.js               POST { name } — Haiku estimates dose, timing, and nutrients for a supplement name; used by "🤖 AI Fill" button in the add form on supplements page; no cache; uses getUser() + is_disabled check; name wrapped in user_input tags
      nutrition/
        search/route.js                GET ?q= or ?barcode= — checks food_cache + my_foods first; falls back to Open Food Facts API; caches OFF results permanently (ODbL allows); uses getUser()
        ai-photo-log/route.js          POST { image_base64, media_type, description? } — Sonnet vision; returns { status, confidence, confidence_note, retake_reason, items[] }; 10/hr rate limit; image never stored; uses getUser() + is_disabled check
        ai-food-fill/route.js          POST { name } — Haiku estimates nutrition per typical serving; returns fill JSONB (name, serving_size_label, macros + subset of micros + servings_per_container); no cache (user reviews before saving); uses getUser() + is_disabled check
        ai-drink-fill/route.js         POST { name } — Haiku estimates drink-specific nutrition (calories, caffeine_mg, water_oz, macros, sodium, potassium, vitamin_c); used by "🤖 AI Fill" button on Add to My Drinks modal (water/hydration page); uses getUser() + is_disabled check; name wrapped in user_input tags
        ai-micro-fill/route.js         POST { name, brand, calories, protein_g, carbs_g, fat_g } — Haiku estimates 15 micronutrient fields for an OFFs result with sparse micro data; no cache; uses getUser() + is_disabled check
        meal-insight/route.js          POST — Haiku session-scoped meal analysis (2 sentences); fires when user taps "Done" after editing mode; rate-limited 6/day; accepts session_foods, slots_touched, is_catchup, is_retroactive, days_ago, day_totals, targets; uses getUser() + is_disabled check
        log/route.js                   GET ?date= today's entries; POST add entry (multiplies macros by servings); DELETE by id; uses getUser()
        my-foods/route.js              GET user's saved food library; POST save new food; DELETE by id (nulls food_log_entries.my_food_id first to avoid FK violation); uses getUser()
        tdee-check/route.js            GET pending tdee_suggestion; POST calculates implied TDEE from food logs + weight measurements (needs 14+ days + 2+ measurements); PATCH accept (writes custom_tdee) or dismiss; uses getUser()
        encyclopedia/route.js          GET aggregates user context (30d food avgs, supplement coverage, check-in energy signal, workout frequency, meal plan avgs, goals); used by encyclopedia page
        encyclopedia/[nutrient]/route.js  GET cached AI profile from nutrient_profiles; POST generates via Claude and caches; uses getUser() + is_disabled check
      health/
        connect/route.js               Initiates Google Health OAuth (any authenticated user; add friend's Gmail as test user in Google Cloud Console)
        manual-steps/route.js          GET today's manual step count; POST to upsert — shown on workouts page when Google Health not connected
        callback/route.js              Handles OAuth callback, saves tokens
        status/route.js                Checks if Google Health is connected
        sync/route.js                  GET = read cache; POST = fetch from Google + write cache; stores intraday HR (health_heart_rate_intraday), 5-min HR (health_heart_rate_5min), resting_bpm, hrv_rmssd, and computed sleep quality metrics (onset, efficiency, awake_count, restlessness, sleep_score)
        workout-hr-sync/route.js       POST — lightweight 2-hour HR fetch called every 90s during active workout; fills intraday + 5-min tables with dense data for the workout window; no auth.is_disabled check (not AI)
      health/
        heart-rate/route.js            GET ?date= — returns intraday hourly HR (health_heart_rate_intraday), fiveMin 5-minute HR (health_heart_rate_5min), 7-day daily trend (health_heart_rate_daily), workoutWindow (startMinute/endMinute/startHour/endHour), todayAvg/todayResting/todayHrv (RHR+HRV fall back to yesterdayDaily when today has no resting data)
        disconnect/route.js            Removes stored tokens
      checkin/
        insight/route.js               POST — Haiku check-in insight (2 sentences + proposed_actions); rate-limited 2/day (checkin-insight-YYYY-MM-DD); saves to daily_checkins (morning or afternoon fields); SORE_CONFLICT_MAP checks planned exercises vs sore spots; coach_memory_context from client (context snapshot — not re-fetched); note wrapped in user_input tags; uses getUser() + is_disabled check
        chat/route.js                  POST — Haiku Keep Talking multi-turn; rate-limited 24 turns/day (checkin-chat-YYYY-MM-DD); receives frozen contextSnapshot + messages[]; no DB re-fetch; returns { message, proposed_actions[] }; uses getUser() + is_disabled check
      workouts/
        stretch-log/route.js           GET ?date= today's stretch logs; POST log session (stretch_ids, session_type, duration_seconds); uses getUser()
        generate-plan/route.js         AI workout plan generator; uses getUser() + is_disabled check; prompt injection protected on limitations + dumbbell_note fields
        day-hub/route.js               GET ?date=YYYY-MM-DD — returns plan_day, workout_log, workout_sets, stretch_logs (with context), prev_session hints; date format validated; getUser() only (no AI)
        exercise-chat/route.js         POST — mid-workout trainer chatbot (Haiku); exercise context in system prompt; user message wrapped in user_input tags; uses getUser() + is_disabled check
        coaching-response/route.js     POST — post-workout AI coaching (Haiku); rate-limited 1/day (key: coaching-response-YYYY-MM-DD); accepts workout stats + nutrition/hydration/HR context; user note wrapped in user_input tags; caveat injected when data_completeness_pct < 60; injects coachMemoryContext; uses getUser() + is_disabled check
      life-hub/
        daily-brief/route.js           GET ?window=(morning|afternoon|evening) returns cached brief for that window; POST accepts window in body — morning gathers 10+ tables + calls Claude (reads my_week + schedule_events for today's schedule/events, meal times, workout time with supplement timing alignment; injects today's + 14-day-upcoming events); evening gathers today's data (past-tense) but is READINESS-GATED: first gen held until max(bedtime−60, last schedule_events end today) in local tz, else returns { notReady, readyAt }; POST { refresh:true } bypasses gate + regenerates; afternoon is a side effect of checkin/insight; uses getUser() + is_disabled check
        my-week/route.js               GET ?week=YYYY-MM-DD returns all 7 rows for that week_start (Monday); POST { week, day: { day_of_week, day_type, meal times, workout_time, commitments, day_notes } } upserts one day row, syncs day_type back to goals_profiles.weekly_schedule for backward compat; getUser() only (no AI)
        schedule-events/route.js       GET ?month=YYYY-MM returns { recurring (all weekly), oneoff (dated within month) }; POST create/update (title/category/start_time/end_time/notes + recurrence 'weekly'→day_of_week or 'once'→event_date); DELETE ?id= (all scoped .eq user_id); getUser() only
        schedule-notes/route.js        GET ?scope=month|week&period= (YYYY-MM or Monday date) returns note; POST upserts; getUser() only
        monthly-wrap/route.js          GET cached wrap for ?month=YYYY-MM; POST generates (6-table gather + Claude narrative), caches forever; uses getUser() + is_disabled check
        weekly-wrap/route.js           GET list of week_starts or ?week=YYYY-MM-DD single wrap; POST generates (9-table gather + Sonnet narrative with required "Next week:" paragraph), caches forever; blocks current week; uses getUser() + is_disabled check
    life-hub/
      layout.js                        Life Hub layout with LifeHubSidebar + LifeHubClientShell (mounts DailyLogReview popup)
      page.js                          Life Hub landing — "Today's Schedule" card (today's schedule_events, below status pills, links to My Schedule); Zone 1 = 4-pill status bar (calories/workouts/steps/water, section-colored); Recovery Score (5-component 0–100, above briefs); Zone 2 = Three Daily Brief cards (morning=purple always visible, afternoon=yellow shown when check-in insight exists, evening=indigo shown after 6pm or when generated; each collapsible, color-coded); Check-In card (directly below brief — Morning/Afternoon tabs; Morning = full form with energy/mood/sleep/note/save + 28-day heatmap; Afternoon tab = read-only display of afternoon_energy/mood/note, shown only when afternoon data exists); Zone 3 = 2×2 live section summary cards (Nutrition/Workouts/Health/Goals); visibilitychange listener refreshes kcal on tab focus without a full reload; card-type system (S14, Phase 135): Recovery = filled score-tint hero card, Brief + Check-In = plain full-border panels, status pills + section cards keep the 3px left-accent language — don't collapse these back to a single uniform border style
      my-week/page.js                  My Schedule — MONTHLY calendar (Mon-first grid, event dots/chips per day, day-type colored top border, today highlighted); tap a day → DayDetail modal (timed events + daily routine). Events = `schedule_events`: recurring weekly blocks (work hours, standing commitments — set once, repeat every week) OR one-off dated events (concert on a real date); each has title/category(work/social/appointment/travel/other)/start-end time/notes. Routine still uses `my_week` (day_type pills + meal/workout times) edited inline in the modal. Month-level notes (`schedule_notes`). Feeds Daily Brief (today's events + 14-day upcoming) and AI routes. Route path kept /life-hub/my-week
      weekly-wrap/page.js              Weekly Wrap — prev/next week nav, history sidebar, AI narrative card (main paragraph + highlighted "Next week:" action block), stat grid (workouts/energy/mood/weight/calories/water/sleep/steps/HR/protein); Generate button; blocks current week; grouped under Overview in sidebar
      monthly-wrap/page.js             Monthly Wrap — month picker, AI narrative card, stat grid (workouts/energy/mood/weight/calories/water); Generate button on first visit; cached forever per month; grouped under Overview in sidebar
      health/
        page.js                        Health Overview — 3 primary cards (Steps/HR/Sleep, each a link to sub-page) + 3 secondary cards (Resting HR / HRV / Sleep Score); all clickable to sub-pages; Refresh syncs health + heart-rate in parallel
        steps/page.js                  Step Tracker — hourly/weekly bar charts, goal progress, fixed tooltip
        heart-rate/page.js             Heart Rate — SVG line chart using 5-minute data points (color-coded by zone, min/max shaded band, workout window as red band, hover tooltip shows time+BPM+range); falls back to hourly if 5-min table empty; 7-day resting HR trend (SVG polyline); HRV panel with zone chips; top cards: avg/resting/HRV; RHR+HRV fall back to yesterday's data
        sleep/page.js                  Sleep Tracker — Sleep Score ring (0–100, color-coded), quality metrics (onset/efficiency/awakenings/restlessness), stage summary cards with % + target ranges, stage breakdown bar, hypnogram timeline, 4 collapsible education cards (Deep/REM/Light/Awake) explaining physiology + "if you're low" warnings
        water/page.js                  Drinks & Hydration — stacked hydration ring (water blue, beverages purple), quick-add water buttons (8/12/16/20/32 oz + custom), drink search (logs to food_log_entries meal_slot='drink'), saved drinks chips (my_foods is_drink=true) with Manage mode (edit name/nutrition/delete), combined today's log with ✏️ edit button on drink entries, caffeine tracker, hydration timing chart (18-bar hourly), 7-day bar chart; goal synced to goals_profiles.water_goal_oz; listed under Nutrition in sidebar (not Health)
      goals/
        page.js                        Goals overview — AI overview panel, active goals chips, body metrics card (BMI + disclaimer + build label), lifestyle card (activity + daily steps + timeline), notes; Edit Goals button
        measurements/page.js           Body Measurements — split "Log Weight" (inline date+field+save) and "Log Measurements" (date + 8 tape fields + save) sections with separate saving state; weight chart (raw dots, no rolling average); measurement trend chart with field selector (Waist/Hips/Chest/Neck/Arms/Thighs pills, SVG line per field filtered to non-null entries, start/end labels, total delta); history table with delta indicators + Navy BF% badge; goal completion banner (reached/almost — Maintain/Recomp/New Goal actions); body composition signal card — `interpretBodyComp` uses `getMostRecentPair(history, field)` to find most-recent-non-null per field independently; Progress Photos section (private Supabase Storage, lightbox, delete)
        supplements/page.js            Supplement Stack — add/edit/remove supplements (name, dose, timing, optional nutrient content from label); 🤖 Info button fetches AI-generated card per supplement (cached in supplement_profiles); nutrient chips shown on each card; empty state with explainer; listed under Nutrition in sidebar (not Goals)
        setup/page.js                  5-step goals onboarding; supports ?redirect= param; Step 5 "What Happens Now" shows: eating target + math (TDEE − deficit), timeline card (lbs/week pace from target weight + timeline; recomp framing), macro targets grid (protein/carbs/fat with per-macro explanations), age callout (5 brackets: teen/young_adult/adult/midlife/older_adult), dietary pref callouts (vegan B12/iron/zinc warning, vegetarian iron note, picky eater framing), scale expectations card (Week 1-2/Week 3-6/Plateaus), TDEE breakdown (BMR/NEAT/EAT/adaptation), "numbers get smarter" calibration card; calcGoalAdjustment + calcMacros imported from @/lib/tdee; body recomp mode for lose+build simultaneously; 150–1,000 cal cap (300 for under-18)
      workouts/
        page.js                        My Workout Plan — weekly plan cards sorted Mon-Sun, day reassignment, add/remove exercises with AI check-in, add/change cardio on rest days; "Open →" link per card to Day Hub; weekly completion bar (X/Y workouts); Start Workout / ▶ Resume Workout / ✓ Done Today button logic per day; Add Exercise modal grouped by muscle group with ? detail popup; gates on goals profile
        setup/page.js                  7-step onboarding: experience, goals (multi-select), days, schedule, fitness check, cardio preferences, equipment; gates on goals profile
        exercises/page.js              Exercise Library — sticky muscle-group nav, scrollable grouped sections, image cards, detail modal with form cues + PR chip (🏆 max working weight ever for that exercise), Cardio section
        log/page.js                    Active workout logger — live timer, exercise cards with set rows (type badge cycles warmup/working/dropset, weight+reps inputs, ✓ complete, × remove), ? button opens exercise detail modal with trainer chatbot (Haiku, multi-turn), drop set contextual explanation per exercise type, add set/drop set, prev session hints, rest timer bar (auto-starts 90s on working set complete, 30s/60s/90s/2m quick buttons, dismissable), Pause (saves partial to DB + localStorage), fixed "Finish Workout" → post-workout check-in (difficulty/energy/note) → completion screen with AI coaching card (orange left border, fires coaching-response route async after save, 8s timeout, fails silently) + stats + overload suggestions; auto-scroll to next incomplete set after ✓ tap (setRowRefs + userInteractedRef guard); FAB (purple +, zIndex 98, hidden during rest timer) opens bottom-sheet exercise picker to add mid-workout exercises (marked + ADDED badge)
        history/page.js                Workout history — week-grouped format (8 weeks per page, Load More); "View Day →" links to Day Hub read-only; expandable set chips by exercise
        day/[dayIndex]/page.js         Day Hub — 4-phase journey (Pre-Stretch → Workout → Post-Stretch → Bedtime); rest day mode (recovery note + Phase 4 only); prev session hints (last working weight per exercise); coach feedback card (collapsible, unread badge, marks read on expand); read-only for past dates; adjacent day nav; fetches tomorrow's day-hub in parallel on load to derive tomorrowBodyParts (pre-stretch includes both today's + tomorrow's muscles); fetches today's sore_spots from daily_checkins (used in bedtime context note + recommendations); all stretch lists show WHY descriptions per stretch; bedtime phase shows up to 5 stretch recommendations (static first, then dynamic) based on today's muscles + sore spots; "Start Stretches" links pass `ids=` with the recommended stretch IDs so the stretches page only shows those
        stretches/page.js             Stretch Reference / Guided Session — when accessed with `?context=&ids=` params from Day Hub, shows only the recommended stretch IDs in order, all UNCHECKED (tap to mark done), hides type/muscle filters; collapsible 💡 education banner per context (dynamic-before/static-after/bedtime physiology); expanded rows ("How? ▼" button) show WHY callout + how-to + mistake warnings + contraindications; without params shows all 35 stretches with type/muscle filters
      nutrition/
        add-food/page.js               THE canonical add-food surface — 4 tabs: ⭐ Favorites (sub-tab pills; drink/snack slots force their sub-tab) | 🔍 Search (OFFs + barcode + AI estimate; AI "Edit Details" opens Manual tab inline via sessionStorage prefill) | ✏️ Manual (embeds ManualFoodForm) | 📷 Photo (AI photo analysis); accepts ?tab= URL param; favorites fetch has tap-to-retry error state; always sends local date; logEntry checks res.ok with toast feedback
        log-manual/page.js             Thin redirect → /life-hub/nutrition/add-food?slot=X&tab=manual (kept for old links)
        page.js                        Nutrition dashboard — `today` uses `toLocaleDateString('en-CA')` (local timezone, not UTC); TDEE + macro targets, calorie ring, food log by meal slot, Supplements tab, TDEE calibration card, micronutrient panel; Micronutrient Daily Awareness card (Phase 79) between TDEE card and food log — surfaces up to 3 callouts (over 150% DV = red, under 20% DV after 3pm = orange, absent 3+ days = purple); hidden when no callouts fire; imports 6 extracted components from src/components/nutrition/ and shared utils from src/lib/nutritionUtils.js
        meal-plan/page.js              Weekly Meal Plan — Mon–Sun grid, meal slot rows, food search, AI insight analysis (typed callouts citing specific days and foods)
    join/
      page.js                          Invite-only signup — invite code + email + password → POST /api/invite/signup (server creates the account), then signs the user in and redirects home
    update-password/
      page.js                          Password reset landing — listens for PASSWORD_RECOVERY auth event; strength bar, match indicator, show/hide toggles; invalid/expired state if no token; redirects to /login on success
    study-hub/
      layout.js                        Study Hub layout with StudyHubSidebar + FloatingChat; sidebar/chat/bottom nav sit in `display: contents` wrappers with class `study-hub-chrome` so `@media print` can hide them (and `.no-print`) and switch the theme to dark-on-white
      page.js                          Dashboard (h1 "Dashboard") — "Where do you want to start?" 4 workspace cards (the old Continue-reading strip and Jump-back-in card were removed — the Study/Test cards carry those hints) (Study/Test/Labs/Overview, each with a live hint: continue chapter+page / paused test or last score / next guide lab / overall accuracy; 4 cols desktop, 2×2 tablet + phone) above the existing content; DailyStreak; skeleton loader while loading; "Jump back in" + "Recommended Next" banners side by side on desktop; questions-answered/tests-taken in the subtitle (the old 4-card stats row was removed — weak count lives on cert cards, streak in DailyStreak); exam countdown chip per cert card (📅 Nd, red ≤14 / yellow ≤45 / green, from profiles.exam_dates)
      ccna/page.js                     CCNA cert page (DomainTrend + Recommended Focus + Predicted Score)
      network-plus/page.js             Network+ cert page
      security-plus/page.js            Security+ cert page
      test/page.js                     Take a Test (practice / simulation / real exam); Real Exam mode = all domains forced + official weights (no spaced-rep personalization) + medium+hard difficulty blend (not hard-only) + PBQ/CLI questions front-loaded + NO going back (linear, must answer to advance) + honest pass-likelihood estimate + pacing feedback (avg time/question vs real exam budget) on results (Real Exam mode only); Mixed mode excludes CLI (CCNA-specific); question types mc/multi/ordering/matching/cli via AnswerArea
      study/page.js                    Study Mode (concept cards + per-domain question)
      bookmarks/page.js                Saved bookmarks with cert tabs + reason badges
      flashcards/page.js               Flashcard landing — per-cert deck stats + weak domain section
      flashcards/[cert]/page.js        Per-cert flashcard study session (StudySession component)
      cert-guide/page.js               5-tab cert reference hub (Overview, Overlap, Exam Details, Career, Roadmap)
      guide/page.js                    Study Guide landing — cert tabs (only certs with a guide are selectable), domain → chapter list with ✓ from guide_progress, "Coming soon" for `ready:false` chapters (Phase 161)
      guide/[cert]/[chapter]/page.js   Study Guide chapter reader — URL slug `1-1` ↔ chapter id `1.1`; PAGED: each section = one page via `?p=N` (Suspense-wrapped useSearchParams), segmented progress bar, ☰ Contents, Previous/Next buttons, ←/→ keys (ignored while a term card or any dialog is open); page flips save `guide_progress.last_page` (resume banner on page 1, landing + dashboard "Continue reading"); page 1 = objective card + PreTest + collapsible CoverageMap; every page = section + PageCheck + PageActions (Explain differently / Report a problem); last page = generated review (tips, traps, key terms, ChapterFlashcards, completion status, ChapterQuiz, chapter labs via labsForChapter, CoverageMap, summary link); completion is EARNED by ≥80% on the chapter quiz (no manual mark-complete); wrapped in TermProvider
      guide/[cert]/[chapter]/summary/page.js  Printable one-page chapter summary — cheat sheet table, objective coverage, key terms, tips, traps; "Print or save as PDF" (window.print; print CSS in study-hub/layout.js hides chrome + switches to dark-on-white)
      guide/[cert]/[chapter]/lesson/page.js   Narrated video lesson (Phase 183, pilot = Network+ 2.2) — loads `getLesson(cert, chapterId)` and renders LessonPlayer; "no lesson yet" fallback; chapter page 1 shows a "▶ Watch the lesson first" card whenever a lesson exists
      progress/page.js                 Progress tracking — stats, Score Over Time, Questions Per Day, Domain Heatmap
      results/page.js                  Past test results with mode badges (Practice / Simulation / Real Exam / Guide Quiz), Discard button
      reference/page.js                Reference sheets (subnetting, ports, OSI, etc.)
      flagged/page.js                  Flagged/reported questions
      templates/page.js                Generate AI templates (5 per batch); question-type breakdown (mc/multi/ordering/matching/cli active counts per cert); Coverage vs weighted Target bars (target ∝ official domain %); sub-objective coverage checklist per selected domain (✓ covered / ○ uncovered from examObjectives.js); owner Danger Zone (delete all templates per cert or globally, confirm modal) → /api/owner/delete-templates
      premade-templates/page.js        Browse/manage template library (duplicates, retired)
      labs/page.js                     Packet Tracer Labs landing — two sections: 📖 Study Guide Labs (sets with `guide: true`, rendered by GuideLabPath: grouped by chapter, ordered, status + "Up next") then 🧪 Practice Lab Sets (all other sets, grouped by cert Network+ → CCNA → Security+, per-lab progress dots)
      labs/commands/page.js            IOS Command Reference — exports IOS_COMMANDS for FloatingCommandPanel
      labs/tips/page.js                Packet Tracer Tips & Tricks (50+ tips, 8 categories)
      labs/[setId]/page.js             Lab set overview — weak domain labs highlighted in yellow; guide sets render GuideLabPath instead (chapter-grouped, ordered)
      labs/[setId]/[labId]/page.js     Individual lab — FloatingCommandPanel mounted here; guide labs show a "Study Guide · Chapter X · Lab N of M" card above the header with "Before you start: open the file you saved at the end of Lab N (file.pkt)" from `startFrom`
  data/
    examVersions.js                  SINGLE SOURCE OF TRUTH for exam blueprints — per cert: versions, domains, official weights, `from`/`legacy` mapping between blueprints; helpers getDomains/mapTopic/sourceTopics/aggregateTopicRows/weightOf/versionOfDomain (Phase 143)
    examObjectives.js                Sub-objective lists per cert/domain key for every blueprint (CCNA v1.1 + v2.0, N10-009, SY0-701 + SY0-801); items flagged `provisional` where official wording wasn't available (N10-009 titles are the official statements from the v6.0 PDF, Phase 166); `objectivesFor(cert, domain)`; drives generation targeting + coverage checklist on templates page
    guides/
      index.js                         GUIDES, GUIDE_CERTS, getGuide, chapterList, getChapter, chapterSlug/chapterFromSlug, pageNumberOf(chapter, sectionId), toAnswerQuestion(item, topic) (compact guide question → AnswerArea shape; options become an A–D ARRAY)
      lessons.js                       `getLesson(cert, chapterId)` — registry of narrated lessons (`LESSONS[cert][chapterId]`, as `{ ...LESSON, audio: AUDIO }` when the lesson has recorded narration); add each new lesson file and its audio module here
      network-plus/lessons/ch-2-2-audio.js  GENERATED by scripts/lesson-audio/generate.py — recorded narration for 2.2: `{ base: '/lessons/network-plus/2-2', voices [{id, label}] (heart = default, michael), beats[voice]['sceneId-beatIdx'] = { h (FNV-1a hash of the caption text), d (seconds), w (start time of each caption word) } }`. The mp3s live in public/lessons/network-plus/2-2/<voice>/<sceneId>-<beatIdx>.mp3 (40 kbps mono, ~3.6–4 MB per voice). Never hand-edit; re-run the generator after changing any `say` text (a beat whose hash no longer matches falls back to timed captions) (Phase 185)
      network-plus/lessons/ch-2-2-lesson.js  Narrated lesson script for 2.2 (12 scenes, 59 beats, ~2.1k words ≈ 14 min; 3 pause questions). An ORIGINAL script written for listening, not the chapter read aloud. Scene { id, title, page (section id), visual {kind 'stage' + stage {nodes, links} | kind 'card' + heading}, beats [{ say, show }], question? (practice-item format) }. `show` keys merge beat by beat (colors, badges, subs, ports [{link, at, text, tone, flip}], blocked, down, hidden, table, legend, bullets); packets [{path, label, color, delay, stop, stay}], callouts [{at, text ('\n' = 2 lines), side above|below|left|right, delay}] and flash [nodeIds] are per beat. Stage nodes {id, type switch|pc, x, y, label, sub, subSide right|below-right, wide (wide switch with port sockets)}; links {id, a, b, label, labelAt, thick, aPort/aPortLabel (socket offset + number on a wide switch)}; stage `padLeft` adds room for left-side callouts. Card scenes take an `icon`. Check every new scene with timed screenshots (desktop + phone) for labels, pills and bubbles overlapping (Phase 184). Narration rules: say "switch one" not SW1, spell numbers as spoken, never name colours (themes change them), explain an on-screen label before it appears, one idea per beat. Reviewed by an SME and a beginner listener (Phase 183)
      network-plus/
        index.js                       Builds the Network+ guide: domains → chapters; `withPractice(chapter, practice)` attaches pretest/quiz and each section's `check`
        objectives.js                  OFFICIAL N10-009 objectives (CompTIA doc v6.0): `N10_009[id] = { statement, bullets: [[label, sub?]] }` for all 25 objectives + `leafBullets()`; every chapter's `objectives` coverage map must list every LEAF bullet of its objective, using the official wording (the scratchpad validator checks this), and `objective` must equal the official statement
        glossary.js                    Tap-to-define terms (379) — `{ id: { term, def, does, example } }`; every `[[id]]` in chapter text must exist here
        ch-1-1.js                      Chapter 1.1 OSI (16 reading pages incl. "MAC addresses up close" + generated review page, ~9.4k words, ~70 min; every page ends with a recap). Each section has a stable `id` (questions point to it). Text markup: `[[glossary-id]]` / `[[id|shown text]]`, `**bold**`, `` `code` ``. Blocks: p, list, steps, table {title?, head, rows}, diagram {name}, example {title, blocks}, analogy, note, drill {title, question}. Also `objectives` (official bullets → section ids), `supporting`, `cheatSheet`, tips, traps, keyTerms. ORIGINAL content — never copy or closely paraphrase a published book; blind SME review before shipping; every major idea gets a worked example
        ch-1-1-practice.js             PRETEST (5), CHECKS (by section id, 1–2 per page), QUIZ (20) — mc {q, options A–D, answer, explain per option, page} / multi {answers[]} / matching {terms, defs} / ordering {items}; written to the chapter, triple-checked (validator + letter/length tell scan + blind SME)
        ch-1-2.js / ch-1-2-practice.js Chapter 1.2 Appliances, Applications, and Functions (13 reading pages + review, ~9.9k words, 75 min): appliances physical vs virtual, router/switch, firewall (stateful/implicit deny/NGFW/WAF), IDS/IPS, load balancer, proxy, NAS/SAN, AP + controller, CDN, VPN, QoS, TTL (IP + DNS), choosing look-alikes. Practice: pretest 5, checks 25, quiz 21
        ch-1-3.js / ch-1-3-practice.js Chapter 1.3 Cloud Concepts and Connectivity Options (11 reading pages + review, ~6.7k words, 70 min): why cloud + shared responsibility, IaaS/PaaS/SaaS, public/private/hybrid, NFV, VPC + subnets + route tables, internet gateway vs NAT gateway, security groups (stateful) vs security lists (usually stateless; provider caveats), VPN vs Direct Connect, scalability vs elasticity, multitenancy, choosing look-alikes. Practice: pretest 5, checks 21, quiz 21
        ch-1-4.js / ch-1-4-practice.js Chapter 1.4 Ports, Protocols, Services, and Traffic Types (13 reading pages + review, ~8.4k words, 80 min): service vs protocol vs port + request/reply port swap, IP types (ICMP/TCP/UDP and why each service picks TCP or UDP), remote access (SSH/Telnet/RDP), file transfer (FTP/SFTP/TFTP/SMB), web + email (HTTP/HTTPS/SMTP 25/SMTPS 587 with the 587-vs-465 caveat), DNS/DHCP/NTP, SNMP + syslog (severity table), LDAP/LDAPS/SQL Server, SIP + RTP, tunnels (GRE, IPsec IKE/AH/ESP, NAT traversal), unicast/broadcast/multicast/anycast, secure pairs, full port table + memory tricks. All 31 official leaf bullets mapped. Practice: pretest 5, checks 25, quiz 21
        ch-1-5.js / ch-1-5-practice.js Chapter 1.5 Transmission Media and Transceivers (12 reading pages + review, ~6.5k words, 75 min): five questions for choosing media, twisted pair (frequency explained, UTP/shielded, Cat 5–8 table, exam-vs-field note on Cat 5, RJ45/RJ11), 802.3 naming + standards table + 90+10 m budget + autonegotiation/duplex mismatch, coax (RG-6/RG-59, F-type, BNC, DOCSIS), fiber (microns/wavelength explained, SMF vs MMF, modal dispersion, OM/OS grades + colors), SC/LC/ST/MPO + polarity + UPC/APC, SFP/QSFP + Ethernet vs Fibre Channel optics + matching rules, DAC/twinax/AOC, plenum/riser/CM, 802.11 table + bands/channels, cellular + GEO/LEO satellite, decision table + look-alikes. All 21 official leaf bullets mapped. Practice: pretest 5, checks 22, quiz 21
        ch-1-6.js / ch-1-6-practice.js Chapter 1.6 Network Topologies, Architectures, and Types (10 reading pages + review, ~5.4k words, 80 min): LAN vs WAN, physical vs logical, SPOF, CDP/LLDP with a sample neighbor table, star + hub and spoke (hairpinning, CompTIA treats them as one item), point to point (leased line, wireless bridge, /30 and /31), full mesh (n(n−1)/2 worked) vs partial vs wireless mesh, hybrid (two worked examples), three-tier (uplink/aggregation/block/policy/VLAN defined, failure walk-through, why policy sits at distribution, exam cues), collapsed core, spine and leaf (fabric, cost/ECMP, why layer 2 loops force STP blocking so fabrics route, cables = leaves × spines), north-south vs east-west (boundary note, microsegmentation example), decision table + spot-the-error + look-alikes + 2 drills. All 11 official leaf bullets mapped. Practice: pretest 5, checks 19, quiz 20
        ch-1-7.js / ch-1-7-practice.js Chapter 1.7 IPv4 Addressing and Subnetting (12 reading pages + review, ~6.2k words, 100 min): anatomy (octets, network/host, mask, prefix, phone analogy mapped), binary place values + subtraction method + nine mask octets + powers of two, prefix↔mask + host bits + AND, network/broadcast/usable with block size (why 256 − mask, AND check), /20 example, /30 /31 /32, limited broadcast, subnetting (borrowed-bit patterns, hosts/subnets questions), VLSM (largest first, boundaries, parking-lot analogy mapped), CIDR + summarization (/22 worked, /23 too long, a non-aligned group that needs three routes), RFC1918 + documentation + CGNAT ranges, APIPA (symptom checklist) + loopback vs router loopback interface, classes A–E from leading bits, four scenarios, quick reference + five-step method + 2 drills. Every number is checked by the scratchpad script check-subnets.py (Python ipaddress). All 10 official leaf bullets mapped. Practice: pretest 5, checks 23, quiz 22
        ch-1-8.js / ch-1-8-practice.js Chapter 1.8 Modern Network Environments (11 reading pages + review, ~8.2k words, 90 min): data/control/management planes + APIs (REST, JSON), SDN (controller, northbound/southbound, central policy, quarantine example, navigation analogy mapped), SD-WAN (MPLS backhaul problem, overlay + orchestrator, transport agnostic / application aware / ZTP / central policy, three-clinic worked example), VXLAN (VM mobility + 4,094-VLAN limit, VTEP, 24-bit VNI, UDP 4789, frame walk-through, ~50-byte MTU cost, DCI, BGP EVPN mention, two-tenant example, container analogy mapped), zero trust (policy-based authN, authZ with PDP/PEP, least privilege, Dr. Patel example, hotel-key analogy mapped), SASE/SSE (PoPs, SWG/CASB/ZTNA/FWaaS, one request step by step; notes the objective's "Secure Access Secure Edge" spelling), IaC (declarative/idempotent, playbook line by line, drift/compliance, upgrades, dynamic inventories), source control (commits, central repo, branches + merge requests, conflicts), IPv6 (exhaustion, hex, shortening rules per RFC 5952, /48 → /64 plan, address types, NDP, SLAAC + EUI-64), transition (dual stack with A/AAAA, 6in4/GRE tunnels, NAT64 + DNS64 with the hex worked), quick reference + look-alikes + 2 drills. All 22 official leaf bullets mapped. Practice: pretest 5, checks 22, quiz 22
        ch-2-1.js / ch-2-1-practice.js Chapter 2.1 Routing Technologies — FIRST chapter of domain 2.0 "Network Implementation" (index.js now has a second domain; domain 2.0 is complete through 2.4) (11 reading pages + review, ~6.5k words, 95 min): routing table + route sources/codes + reading a route line, static routes (default route, floating static with AD, interface-down caveat + IP SLA), dynamic routing (neighbors → exchange → calculate → keep checking, convergence, IGP/EGP, distance vector/link state/path vector), OSPF (router ID, hellos/dead, DR/BDR, LSAs, LSDB, SPF, cost = 100 Mbps ÷ bandwidth worked on the clinics, areas + ABR, wildcard masks), EIGRP (topology table, DUAL, successor/feasible successor with the feasibility check, real 256-multiple metrics, variance), BGP (AS/ASN, configured peers TCP 179, AS path, policy, eBGP 20 / iBGP 200 and why), route selection (longest prefix → AD → metric, AD table, worked example + `route-lookup` tool), NAT/PAT (inside/outside local/global, static/dynamic/PAT, two-PC translation table, port forwarding, costs), FHRP/VIP (virtual IP + MAC and why, priority/hello/hold/gratuitous ARP/preemption, HSRP/VRRP/GLBP, load-balancer VIP link), subinterfaces (access vs trunk ports + 802.1Q tag, router on a stick worked on the new building, SVI pointer to 2.2), quick reference + look-alikes + 2 drills. All 12 official leaf bullets mapped. Practice: pretest 5, checks 22, quiz 22
        ch-2-2.js / ch-2-2-practice.js Chapter 2.2 Switching Technologies and Features (12 reading pages + review, ~7k words, 95 min): switching basics (MAC learning, flooding, broadcast domains, frame size 14+1500+4), VLANs + VLAN database (vlan.dat, normal vs extended range, VLAN 1 and 1002–1005 can't be deleted), trunking (access vs trunk, 802.1Q tag fields, allowed lists, DTP off), native VLAN (untagged traffic, CDP mismatch, VLAN hopping by double tagging, unused native VLAN), voice VLAN (PoE → CDP/LLDP-MED → CoS 5 → DHCP order), SVI (layer 3 switch routing, management VLAN, when an SVI is up: not shut + VLAN exists + an active port, else up/down), link aggregation (LACP active/passive vs on, hashing example, matching settings), speed + duplex (autonegotiation, duplex mismatch with late collisions/FCS/CRC/runts, 1000BASE-T needs autoneg), spanning tree (loops/broadcast storms, BPDUs, root bridge, extended system ID, port roles + states, RSTP, PortFast + BPDU guard), STP election worked twice (interactive `stp-election`; second example with a slow link), MTU + jumbo frames (9000, every hop, ping -f -l 8972 with the 20+8 header math), quick reference + look-alikes + 2 drills. All 10 official leaf bullets mapped. Practice: pretest 5, checks 24, quiz 22
        ch-2-3.js / ch-2-3-practice.js Chapter 2.3 Wireless Devices and Technologies (12 reading pages + review, ~6.6k words, 95 min): shared air/half duplex/airtime + MHz vs GHz, the three bands (2.4/5/6 GHz trade-offs, 6 GHz = Wi-Fi 6E/7 + WPA3) + band steering (delayed 2.4 GHz probe replies, 802.11v), channels (5 MHz spacing vs ~20 MHz signals → 1/6/11, co-channel vs adjacent-channel, channel width/bonding and its costs, why 5 GHz numbers jump by 4; interactive `channel-overlap`), regulatory domains + 802.11h (DFS with 60 s check / 30 min avoidance, DFS channels 52–64 + 100–144, TPC), SSID/BSS/BSSID/ESS/ESSID/IBSS + one BSSID per SSID per radio + reading a scan + hidden SSID isn't security, network types (infrastructure, ad hoc, point to point/multipoint, mesh), antennas (dBi explained, omni vs patch/Yagi/dish, polarization), encryption (WPA2 AES-CCMP + 4-way handshake + offline guessing; WPA3 SAE/forward secrecy/PMF/192-bit/OWE/transition mode), authentication (PSK vs 802.1X roles, EAP/PEAP/EAP-TLS, RADIUS 1812, directory), guest networks (SSID + VLAN + ACL + client isolation) + captive portal sequence and limits, autonomous vs lightweight (split MAC, discovery incl. option 43, CAPWAP 5246/5247, local mode vs FlexConnect, cloud-managed), quick reference + look-alikes + 2 drills. All 19 official leaf bullets mapped. Practice: pretest 5, checks 25, quiz 23
        ch-2-4.js / ch-2-4-practice.js Chapter 2.4 Physical Installations — LAST chapter of domain 2.0 (11 reading pages + review, ~6.5k words, 85 min): desk-to-core structured cabling walk, MDF vs IDF (demarc, 90 m horizontal limit, fiber backbone and why, post-office analogy mapped), racks (19 in front panel + ears, 1U = 1.75 in, 42U, 2-post/4-post/cabinet/wall-mount, depth, five-step sizing with a 7U → 12U example), airflow (heat, hot/cold aisle, blanking panels, port-side intake vs exhaust; interactive `airflow-check`), patch panels (110 punch-down, solid vs stranded) and fiber distribution panels (fusion splice/pigtail/MPO cassette, splice trays, bend radius, cleaning), lockable (console password recovery, layered physical security, perforated doors), UPS (problems incl. sag vs brownout, standby/line-interactive/online with AC/DC/inverter explained, VA vs W and power factor, runtime, generator bridge), PDUs + circuits/breakers + power load (amps = W ÷ V, 80% continuous rule and why, 120/208/230 V, why splitting circuits isn't A/B redundancy, BTU/h; interactive `power-load`), temperature (ASHRAE 18–27 °C at the intake) and humidity (ESD vs condensation, ~40–60% RH), fire (triangle and how each agent works, detection/aspirating/EPO, wet/dry/pre-action/deluge, clean agents, halon, CO₂, Class C), quick reference + look-alikes + 2 drills. All 14 official leaf bullets mapped. Practice: pretest 5, checks 22, quiz 22
        ch-3-1.js / ch-3-1-practice.js Chapter 3.1 Organizational Processes and Procedures — FIRST chapter of domain 3.0 "Network Operations" (index.js has a third domain; 3.5 is a ready:false placeholder) (12 reading pages + review, ~6k words, 90 min): why documentation matters (2 a.m. outage with/without), physical vs logical diagrams + rack diagrams + cable maps (one fault traced through four documents), L1/L2/L3 diagrams (what each shows/omits, the commands that reveal each, discovery tools; interactive `layer-views`), asset inventory (hardware/software/licensing/warranty fields, CMDB relationships, perpetual vs subscription, per device/user/feature, RMA, vulnerability lookup example), IPAM (DDI, discovery, utilisation, history, duplicate-address example), SLA (contents, uptime table with the arithmetic, independent-link math, pizza analogy mapped; interactive `uptime-calc`), wireless surveys (predictive/passive/active, heat maps, RSSI/dBm explained, −67 dBm voice, SNR example), EOL vs EOS + decommissioning (NIST 800-88 clear/purge/destroy, every record to update), software management (patch/OS/firmware, release notes, CVSS, hash check then lab test, staged rollout, rollback image), change management (request tracking stages, backout plan, CAB, maintenance window, standard/normal/emergency, service request example, the allowed-vlan-replaces-the-list trap), configuration management (production/backup/golden, drift, running vs startup, recipe analogy mapped), quick reference + look-alikes + 2 drills. All 23 official leaf bullets mapped. Practice: pretest 5, checks 24, quiz 22
        ch-3-2.js / ch-3-2-practice.js Chapter 3.2 Network Monitoring Technologies (12 reading pages + review, ~6.1k words, 95 min): why monitor (pull vs push, NMS naming, 7:40 outage with/without), SNMP (manager/agent/MIB, OID tree mapped with where it breaks, .0 vs ifIndex instances, Get/GetNext/GetBulk/Set, utilisation = Δbytes × 8 ÷ (s × speed) worked on Gi0/2 per direction, averages hide bursts, 32-bit wrap at 2³² with 344 s / 34 s derived, HC counters; interactive `snmp-utilization`), traps/informs (UDP 162, polling as safety net), community strings (cleartext, public/private), v1/v2c/v3, auth vs priv + HMAC explained, noAuthNoPriv/authNoPriv/authPriv, v2c ACL + v3 group/user config, flow data (one-way flows, 7 key fields, export on end/idle/active timeout, NetFlow v5/v9/IPFIX 4739/sFlow 6343 sampling, 100 Mbps backup example with the math + compromised-printer example), packet capture (pcap/pcapng, capture vs display filters with BPF, step by step, unanswered-SYN example, run on the device itself when possible), port mirroring (SPAN/RSPAN/ERSPAN as Cisco names, oversubscription 4 Gbps → 1 Gbps math, errored frames dropped, X-ray upload example) vs taps (breakout vs aggregating), baselines (SD explained, heart-rate analogy mapped, 66 + 3×6 = 84% / 5 + 3×2 = 11% worked; interactive `baseline-alert`; static vs dynamic, severities/durations/suppression, alert fatigue, change + capacity uses), logs (why aggregate, syslog UDP 514 / TCP / TLS 6514, one-timeline example, SIEM collect/normalise/correlate/alert with a correlation example), API integration (pull, webhooks as HTTPS POST + JSON, automation, keys/OAuth least privilege, tunnel-down example, streaming telemetry), discovery (ping sweep/SNMP/CDP-LLDP/ARP-MAC/Nmap with permission, ad hoc vs scheduled, OUI mystery-device example), solutions (synthetic transactions + IP SLA, latency/jitter/loss/utilisation/errors/discards, traffic/performance/availability/configuration table with %SYS-5-CONFIG_I, four-views example), need → tool table + look-alikes + 2 drills. All 19 official leaf bullets mapped. Practice: pretest 5, checks 24, quiz 22
        ch-3-3.js / ch-3-3-practice.js Chapter 3.3 Disaster Recovery Concepts (10 reading pages + review, ~5.9k words, 85 min): what a disaster is (natural/technical/human/malicious, ransomware defined), DR vs business continuity vs backups vs HA vs the DR plan, two-clinic ransomware example; RPO (backwards, sets backup/replication frequency) vs RTO (forwards, sets the method), BIA + MTD, records-server example (15 h actual / 24 h worst case vs 1 h RPO; RTO clock starts at the disaster incl. detection), essay analogy mapped; interactive `rpo-rto-check`; MTBF (population average, MTTF) and MTTR (detect → diagnose → part → repair → verify), availability = MTBF ÷ (MTBF + MTTR) with the 8,760-hour year, spare-on-the-shelf example (99.94% / 5.3 h vs 99.996% / 21 min), parallel 1 − (1 − A)² step by step; interactive `mtbf-availability`; backups (full/incremental/differential with GB growth, snapshots, sync vs async replication with distance, replication copies ransomware, 3-2-1 + immutable at Brightwater, network items incl. vlan.dat in the default VTP mode); cold/warm/hot sites with timeframes and cost, choosing from RTO/RPO, location, cloud DR, DNS TTL/VPN/firewall readiness; HA by layer (UPS, LACP, STP, FHRP, dual ISP, load balancer, hot site), failover times (HSRP ~10 s), failback (preempt off by default), N+1, SPOF hunt example; active-passive (heartbeats, hold time, state sync, virtual IP) vs active-active (sticky sessions, capacity rule ≤ 50% each, 60 + 60 = 120% trap), split brain + quorum/witness, cashier analogy mapped; recovery (declaring, dependency order power → core → DNS/DHCP/NTP → directory/RADIUS → clean data → apps, timed 7.5 h example, communication without email, runbooks, failback); testing (tabletop with injects + walkthrough, validation: restore/failover/parallel/full interruption, restore-test example, after-action report); requirement → concept table + look-alikes + 2 drills. All 11 official leaf bullets mapped. Practice: pretest 5, checks 20, quiz 24
        ch-3-4.js / ch-3-4-practice.js Chapter 3.4 IPv4 and IPv6 Network Services (12 reading pages + review, ~6.7k words, 95 min): three questions every device asks (address/name/time) + Brightwater's public brightwater.example vs private brightwater.internal names; DHCP scopes (range/mask/options/lease, Cisco "pool"), exclusions (IP conflicts), reservations (by MAC / client-identifier; static vs reservation vs dynamic table), printers-scope worked plan with IOS lines, scope exhaustion; lease T1 50% renew (unicast) / T2 87.5% rebind (broadcast) / expiry + interactive `dhcp-lease`, lease trade-offs + defaults (Windows 8 days, IOS 1 day), options 1/3/6/15/42/43/51/66/150 and their levels, two waiting-room symptoms; relay/ip helper step by step with giaddr (a server with no matching scope ignores the request), option 82, other forwarded UDP broadcasts, APIPA-in-one-VLAN example, DHCP failover vs split scope 80/20; SLAAC (RS/RA, prefix + gateway, EUI-64 or random IID, DAD), M/O flags table (SLAAC only / stateless / stateful DHCPv6, RDNSS), DHCPv6 has no gateway, UDP 546/547, Android uses SLAAC + RDNSS only; DNS hierarchy (root dot, TLD, authoritative), recursive resolver vs authoritative server, recursive vs iterative queries step by step + interactive `dns-lookup`, caching/TTL, authoritative vs non-authoritative, TTL-before-a-move example; record types A/AAAA/CNAME/MX/TXT (SPF, DKIM, DMARC)/NS/PTR/SOA with rules (CNAME not at apex, MX → name, lower preference first) + zone file lines; forward vs reverse zones (in-addr.arpa reversed octets, ip6.arpa nibbles), primary vs secondary (zone transfer TCP 53, AXFR/IXFR, SOA serial), .internal (2024) vs .local (mDNS); DNSSEC (RRSIG, DNSKEY, DS, trust anchor, integrity not privacy) vs DoT (TCP 853) vs DoH (TCP 443, browser policy); hosts file (paths, checked before DNS, no TTL, ip host, nslookup vs ping example); time (NTP practice + 3–4 sources + symmetric-key auth commands, NTS with NTS-KE TCP 4460, PTP IEEE 1588 hardware timestamps/boundary/transparent clocks/grandmaster, comparison table); scenario → service table + look-alikes + 2 drills. All 25 official leaf bullets mapped. Practice: pretest 5, checks 20, quiz 22
      Chapter checklist for every new chapter: section ids, page checks on every page, 5-question pretest, 15–20 question quiz covering every page, objective coverage map, cheat sheet, glossary entries, 3–4 story labs in labs/network-plus-guide.js tagged `chapter`, a `recap` block ending every page
      WRITING STANDARD ("keep the reader in the loop", user request Phase 164): (1) never use a term the page depends on before explaining it in the text — a glossary card is fine for side details only; if a term must appear early, give a one-sentence plain explanation right there + say where it's covered in depth; (2) every big idea gets what it is → how it works step by step → why it matters (job + exam); (3) carry analogies through explicitly (map each part to the real thing, e.g. a table) and say where the analogy breaks; give a second concrete example for key ideas; (4) end every page with a 🧠 recap of 2–4 bullets; (5) useful depth, never filler — run the blind "complete beginner" reader review plus the SME review on every chapter
    labs/
      index.js                         Exports LAB_SETS, getLabSet(), getLab() helpers
      ccna-fundamentals.js             CCNA lab set — 8 labs, 49 steps — all steps have document arrays
      small-office-network.js          Small Office series — 5 labs, 27 steps — all steps have document arrays
      network-plus-fundamentals.js     Network+ lab set — 5 labs, 25 steps — all steps have document arrays
      security-plus-labs.js            Security+ lab set — 4 labs, 20 steps — all steps have document arrays
      network-plus-guide.js            Network+ GUIDE labs (`guide: true`; labs run in array order; `startFrom { lab, file }` = the earlier lab whose saved .pkt this one opens) — one continuing story (junior network tech at Brightwater Veterinary Clinic, mentor Dana); each lab has `chapter` (guide chapter id), `briefing` (story), `debrief`; each step adds `story`, `commandsOn` (where to type), `checkpoint` {question, options, answer index, why} with an answer that's the same for every learner, plus "you should see" verify + expectedOutput; written for Packet Tracer 8.x (2911 / 2960 / PC-PT / Server-PT / AccessPoint-PT / Laptop-PT + WPC300N) and reviewed for PT accuracy. Chapter 1.1: 4 labs, 21 steps. Chapter 1.2: 3 labs, 18 steps. Chapter 1.3: 3 labs, 20 steps (CLOUD_TOPOLOGY = clinic + ISP + CloudGW router standing in for the VPC edge). Chapter 1.4: 3 labs, 19 steps. Chapter 1.5: 3 labs, 16 steps (ANNEX_TOPOLOGY adds ClinicFiber/AnnexSW generic Switch-PTs with PT-SWITCH-NM-1FGE fiber modules + KennelPC; BACKUP_TOPOLOGY adds Cable-Modem-PT, Cloud-PT CableCo, BackupISP on R1 G0/2 192.0.2.0/30). Chapter 1.6: 3 labs, 18 steps (Lab 17 continues the clinic file; Labs 18 and 19 are standalone new files with no startFrom: BRANCH_TOPOLOGY three-router WAN, FABRIC_TOPOLOGY 2 spines + 2 leaves; chapter 1.7's labs continue from brightwater-1-6-map.pkt). Chapter 1.7: 3 labs, 18 steps (LOBBY_TOPOLOGY adds LobbyTablet on SW1 Fa0/6; Lab 20 continues brightwater-1-6-map.pkt and turns on Records' DHCP pool .100–.149; Lab 21 is a new file, BUILDING_TOPOLOGY = NewBldg 2911 + 3 PCs on the 172.16.40.0/24 VLSM plan; Lab 22 continues brightwater-1-6-branches.pkt, SUMMARY_TOPOLOGY = North with loopbacks 0–3). Chapter 1.8: 3 labs, 18 steps (DUALSTACK_TOPOLOGY = clinic with IPv6 labels; Lab 23 continues brightwater-1-7-addresses.pkt; Lab 24 continues brightwater-1-7-summary.pkt, TUNNEL_TOPOLOGY = HQ/South IPv6 loopback 6 + Tunnel0; Lab 25 continues brightwater-1-8-tunnel.pkt, GOLDEN_TOPOLOGY adds ConfigServer (TFTP) on HQ G0/2 192.168.50.0/24). Domain 1 is complete. Chapter 2.1: 3 labs, 18 steps (OSPF_TOPOLOGY = GOLDEN_TOPOLOGY with router IDs; Lab 26 continues brightwater-1-8-golden.pkt; FAILOVER_TOPOLOGY = DUALSTACK_TOPOLOGY with BackupISP's 192.0.2.200 test loopback; Lab 27 continues brightwater-1-8-dualstack.pkt; STICK_TOPOLOGY = NewBldg + BldgSW 2960 + BldgR2 + 3 PCs; Lab 28 continues brightwater-1-7-vlsm.pkt). Chapter 2.2: 3 labs, 18 steps (VLANDONE_TOPOLOGY = STICK_TOPOLOGY + mgmt VLAN 99; Lab 29 continues brightwater-2-1-stick.pkt and saves brightwater-2-2-vlans.pkt; LOOP_TOPOLOGY adds BldgSW2 + ImagingPC on Fa0/23–24 crossover links; Lab 30 continues brightwater-2-2-vlans.pkt; CORE_TOPOLOGY = new file, 3560-24PS CoreSW (SVIs 10.61.10/20/50.1) + StaffPC2, ExamPC2, IP Phone 7960 + LobbyPC, RogueSW 2960). Chapter 2.3: 3 labs, 17 steps (WAITING_TOPOLOGY = FAILOVER_TOPOLOGY + WaitingAP (AccessPoint-PT, SW1 Fa0/7) + ExamAP5 (AccessPoint-PT-A, 5 GHz, SW1 Fa0/8); Lab 32 continues brightwater-2-1-backup.pkt and saves brightwater-2-3-waiting.pkt; WLC_TOPOLOGY = CORE_TOPOLOGY minus RogueSW + WLC1 (WLC-2504, mgmt 10.61.60.2 on a Gi0/1 trunk, native VLAN 60) + LAP1/LAP2 (3702i on Fa0/5–6, VLAN 60, PoE) + StaffLaptop; Lab 33 continues brightwater-2-2-core.pkt and saves brightwater-2-3-wlc.pkt; SECURE_TOPOLOGY adds AuthServer (RADIUS, 10.61.10.5 on Fa0/7) + GuestPhone (VLAN 30); Lab 34 saves brightwater-2-3-secure.pkt). Chapter 2.4: 3 labs, 16 steps (CLOSETS_TOPOLOGY = SECURE_TOPOLOGY + IDF2SW (2960, Gi0/1 crossover backbone trunk to CoreSW Gi0/2, allowed 10,20,50) + Floor2PC on Fa0/1; Lab 35 continues brightwater-2-3-secure.pkt and saves brightwater-2-4-closets.pkt; Lab 36 saves brightwater-2-4-power.pkt; HEALTHY_TOPOLOGY adds MonitorServer (syslog, 10.61.10.6 on CoreSW Fa0/8) and IDF2SW mgmt 10.61.10.3; Lab 37 saves brightwater-2-4-healthy.pkt). Domain 2 is complete. Chapter 3.1: 3 labs, 18 steps (Lab 38 continues brightwater-2-4-healthy.pkt on HEALTHY_TOPOLOGY and saves brightwater-3-1-docs.pkt; CHANGE_TOPOLOGY adds MonitorServer TFTP, CoreSW Vlan70 and Printer2 on IDF2SW Fa0/10 (VLAN 70); Lab 39 saves brightwater-3-1-change.pkt; RETIRE_TOPOLOGY adds an unconnected OldSW 2960; Lab 40 saves brightwater-3-1-golden.pkt). Chapter 3.2: 3 labs, 18 steps (MONITOR_TOPOLOGY = RETIRE_TOPOLOGY minus OldSW, StaffPC2 as the MIB Browser workstation; Lab 41 continues brightwater-3-1-golden.pkt and saves brightwater-3-2-snmp.pkt; EDGE_TOPOLOGY adds EdgeR 2911 (G0/0 10.61.99.2/30 to CoreSW Fa0/9 routed 10.61.99.1, G0/1 198.51.100.1) + CloudApp 198.51.100.10 (crossover) + a Sniffer on CoreSW Fa0/11; Lab 42 saves brightwater-3-2-flows.pkt and removes the Sniffer; WATCH_TOPOLOGY adds MysteryPC on IDF2SW Fa0/15 (shut by the lab); Lab 43 saves brightwater-3-2-watch.pkt). Chapter 3.3: 3 labs, 18 steps (Lab 44 continues brightwater-3-2-watch.pkt on WATCH_TOPOLOGY and saves brightwater-3-3-plan.pkt with coresw-dr-baseline / edger-dr-baseline backups (IDF2SW's newest backup deliberately stays idf2sw-golden-compliant from Lab 40); RESTORE_TOPOLOGY = WATCH minus MysteryPC with IDF2SW as a spare 2960 restored by TFTP; Lab 45 saves brightwater-3-3-restore.pkt; HA_TOPOLOGY adds CloudSW 2960 (Fa0/1 EdgeR G0/1, Fa0/2 CloudApp, Fa0/3 EdgeR2 G0/1, Fa0/4 CloudBackup, PortFast), EdgeR2 2911 (G0/0 10.61.99.6/30 to CoreSW Fa0/12 routed 10.61.99.5, G0/1 198.51.100.3), EdgeR G0/1 readdressed to .2, HSRP VIP 198.51.100.1, CloudBackup 198.51.100.20 TFTP; Lab 46 saves brightwater-3-3-ha.pkt). Chapter 3.4: 3 labs, 18 steps (SERVICES_TOPOLOGY = HA_TOPOLOGY + CoreServices Server-PT on CoreSW Fa0/13, VLAN 10, 10.61.10.7; Lab 47 continues brightwater-3-3-ha.pkt and saves brightwater-3-4-dhcp.pkt; DNS_TOPOLOGY relabels CoreServices for DNS, Lab 48 saves brightwater-3-4-dns.pkt; TIME_TOPOLOGY adds NTP, Lab 49 saves brightwater-3-4-time.pkt). Every lab's debrief links back to its chapter and the last lab of a chapter previews the next one
      index.js labsForChapter(cert, chapterId) returns every lab tagged with that chapter (used by the guide review page)
    stretches.js                       38 stretches across 10 muscle groups; exports STRETCHES, STRETCH_MUSCLE_GROUPS, BODY_PART_TO_STRETCH_GROUPS, STRETCH_BY_ID, STRETCH_BY_GROUP, SORE_SPOT_TO_MUSCLE_GROUP, getRecommendedStretches(bodyParts, soreSpots), getTimingLabel(ideal_timing); each stretch: id, name, muscle_group, stretch_type (dynamic/static/both), ideal_timing (pre_workout/post_workout_or_bed/anytime), how_to, why (2–3 sentences), common_mistakes, contraindications, duration_seconds
  components/
    labs/
      GuideLabPath.js                Ordered Study Guide lab list for a `guide: true` set — groups labs by `chapter` (title from the guide), numbers them "Lab N of M", status pill (✓ Done / In progress · x/y steps / Up next / Not started; Up next = first unfinished lab in path order), "starts from your Lab N file" from `startFrom`, optional "Read the chapter first" link; used on the labs landing, the guide set page, and each chapter's review page (chapterIds filter)
    guide/
      QuestionRunner.js              One-at-a-time question runner (QuestionText + AnswerArea + Check/Next) used by pretest, page checks, and chapter quiz; returns [{question, answer, correct}]
      GuidePractice.js               PreTest ("don't worry if you don't know these yet" framing; results link each item to the page that teaches it), PageCheck (unscored), ChapterQuiz (shuffled; saves test_sessions mode 'guide' + question_answers + upsert_topic_performance + guide_progress best_score/completed_at at ≥80%; misses link to pages), CoverageMap, ChapterFlashcards (key-term flip deck, local), PageActions (🤔 Explain differently → `ask-tutor` event; ⚑ Report → guide_feedback modal)
      GuideReports.js                Owner-only list of guide_feedback reports (via /api/owner/guide-feedback), mounted on the Flagged page; renders nothing for non-owners
      GuideDiagram.js                Named diagrams for guide chapters (`dhcp-lease` (interactive: labelled #lease-hours input + aria-pressed presets 2 h / 1 day / 8 days; exported `leaseTimers(hours)` → {renew 50%, rebind 87.5%, expire}; SVG role=img timeline + aria-live explanation), `dns-lookup` (interactive stepper: aria-pressed "First lookup" / "Asked again within the TTL"; exported `dnsLookupSteps(cached)` → 8 steps laptop → resolver → root → TLD → authoritative → back (query / referral / answer) or 2 cached steps; five actor cards highlight sender and receiver; aria-live step text), `osi-stack`, `encapsulation`, `encap-stepper` (interactive tap-through), `tcp-handshake`, `demux`, `request-path`, `ids-ips`, `ttl-trace` (interactive traceroute stepper), `vpc-layout` (VPC with public/private subnets, IGW, NAT gateway, route labels), `port-pair` (request/reply socket swap; arrow turns ↓ on phones), `tunnel-packets` (original vs GRE/AH/ESP packet layouts, encrypted parts dashed), `traffic-types` (interactive unicast/broadcast/multicast/anycast picker, aria-pressed buttons), `connector-gallery` (CSS end-on sketches of RJ45/RJ11/F-type/BNC/SC/LC/ST/MPO with medium/latch/tell), `fiber-modes` (SVG single-mode straight path vs multimode bouncing paths), `topology-picker` / `architecture-picker` (interactive SVG pickers built on ShapePicker: star / hub-and-spoke with highlighted hairpin path / point to point / full mesh / partial mesh / hybrid; three-tier / collapsed core / spine and leaf with a highlighted leaf→spine→leaf path; aria-pressed buttons, role=img SVG with per-mode aria-label), `binary-octet` (8 aria-pressed bit buttons + example values, live binary = decimal), `uptime-calc` (interactive: labelled #uptime-input + aria-pressed presets 99–99.999%; exported `uptimeDowntime(pct)` → seconds of allowed downtime per 365-day year / 30-day month / week (null for empty or out-of-range) and `fmtDuration`), `layer-views` (interactive: aria-pressed Layer 1/2/3 buttons redraw the same small North clinic network from `LAYER_VIEWS` — L1 ports/media/speeds, L2 VLANs/trunk, L3 subnet groups + gateway; SVG role=img with a full aria-label + aria-live blurb), `rpo-rto-check` (interactive: labelled #dr-interval / #dr-restore / #dr-rpo / #dr-rto inputs + aria-pressed "Try a system" presets; exported `drCheck(intervalH, restoreH, rpoH, rtoH)` → {worstLoss = interval, meetsRpo, meetsRto}; SVG role=img timeline with last backup ← disaster → restored and dashed RPO/RTO markers + aria-live verdicts), `mtbf-availability` (interactive: labelled #mtbf-input / #mttr-input + aria-pressed example and One device / Two in parallel groups; exported `availabilityCalc(mtbf, mttr, units)` → availability %, downtime hours/year over 8,760 h, failures/year; parallel = 1 − (1 − A)²; display caps at ">99.9999%" and "under 1 second"), `snmp-utilization` (interactive: labelled #snmp-first / #snmp-second / #snmp-seconds inputs + link speed and 32/64-bit counter selects + aria-pressed examples; exported `snmpUtilization(first, second, seconds, speedMbps, bits)` → {delta, bps, pct, wrapped}, adding 2^bits when the second reading is lower), `baseline-alert` (interactive: aria-pressed Static/Dynamic buttons + range inputs #baseline-static and #baseline-k; exported `baselineAlerts(mode, value)` over BASELINE_DATA {mean, sd, today} returns the alerting hours (static 70 → 11:00, 14:00; dynamic k=3 → 03:00, 14:00); SVG bar chart role=img with the normal band + aria-live summary), `airflow-check` (interactive: aria-pressed buttons for which aisle the switch ports face × port-side intake/exhaust; exported `airflowCheck(portsFace, model)` → ok only when the switch takes air from the cold aisle; SVG role=img with arrows + aria-live verdict), `power-load` (interactive: labelled #power-watts input + voltage 120/208/230 and breaker 15/20/30 selects + aria-pressed examples; exported `powerLoad(watts, volts, breaker)` → amps, 80% continuous limit, % used (ok/near >90%/over >100%), BTU/h = W × 3.412; bar + aria-live readout), `channel-overlap` (interactive 2.4 GHz planner: three labelled AP channel selects + aria-pressed preset plans; exported `channelOverlap(chs)` classifies each AP pair as co-channel (same), adjacent (1–4 apart) or clear (≥5) and gives the worst-case verdict; SVG role=img spectrum with arches per AP + aria-live pair list), `stp-election` (interactive three-switch triangle: aria-pressed root buttons + a 100 Mbps slow-link picker; exported `stpElect(rootId, slowLink)` over STP_SWITCHES / STP_LINKS returns root, path costs, root ports, designated and blocked ports with the bridge-ID/port-ID tie-breaks; SVG role=img with a full text aria-label plus a live text table), `route-lookup` (labelled input #route-lookup-input + example destinations; exported `routeLookup(ip)` runs longest prefix → AD → metric (ties = ECMP) over a sample HQ table (LOOKUP_ROUTES: C/S/S*/O/D routes incl. a floating static) and marks every candidate used or losing with the deciding rule), `vxlan-packet` (original frame vs the VTEP-wrapped packet: outer Ethernet/IP/UDP 4789/VXLAN VNI/original frame), `ipv6-compress` (labelled input #ipv6-input + examples; exported `ipv6Info(text)` returns full form, RFC 5952 shortest form, /64 network and interface ID, address type (global, documentation, link-local, unique local, multicast, loopback, unspecified, NAT64 64:ff9b::/96 with the embedded IPv4), accepts a trailing IPv4 dotted quad and a /prefix, explains errors such as two "::"), `subnet-calculator` (labelled input #subnet-calc-input + examples; exported `subnetInfo(text)` returns mask/network/broadcast/usable range and count (/31 = 2, /32 = 1)/block size/address type (RFC1918, APIPA, loopback, multicast, experimental, limited broadcast, CGNAT, documentation, public)/class/binary)) built from divs + CSS vars; add new names here as chapters need them
      GuideBlocks.js                 Renders one content block (p/list/steps/table/diagram/example/analogy/note/drill/recap — recap = 🧠 "What you just learned" bullet callout); drills use AnswerArea loaded with `next/dynamic` ssr:false (its shuffles otherwise cause hydration mismatches); tables with 4+ columns become one labelled card per row on phones (m-only) with the desktop table m-hide
      GuideTerms.js                  `TermProvider` (glossary context + definition card: role=dialog, Escape/backdrop/× close, focus return) and `RichText` (parses [[term]] / **bold** / `code`; terms are purple dotted-underline role="button" spans)
      LessonPlayer.js                Narrated lesson player (Phase 183, video look Phase 184, recorded voices Phase 185): when `lesson.audio` exists it plays the recorded mp3 for each beat through ONE reused HTMLAudioElement (first play() happens inside the click handler so iOS unlocks it), advances on `ended`, highlights the caption word from `audio.currentTime` against the beat's `w` timings, resumes mid-beat after Pause / a Speed change (`playbackRate`), preloads the next beat, and offers a Voice select (Heart / Michael, remembered in localStorage `lesson_narrator` via useSyncExternalStore); `textHash` must match the generator's FNV-1a. Lessons without audio keep the Web Speech API path. Card bullets added in a beat appear when the narration reaches them (`bulletCues(prevCount, bullets, say)` → the caption word index where each new bullet's first unclaimed keyword is spoken; fallback spreads them evenly), driven by the same word position as the caption highlight (`wordPos` is `{k: beatKey, i}` so a new beat starts at 0, not "show everything"); Pause keeps what was revealed. framed like a video — top bar with blinking PLAYING/PAUSED/YOUR TURN/FINISHED pill + "Scene N of M" + title, gradient screen with drifting dot grid, a numbered intro card per scene, captions inside the screen with the current word highlighted, per-scene segmented progress bar; ⛶ Full screen (Fullscreen API with a fixed-overlay "theater" fallback for iOS, role=dialog, Escape exits; on short landscape phones the caption moves beside the stage via LESSON_CSS media query). Stage animation: envelopes with label pills that stop at node edges and fade, arrival rings, flowing dashes on used links, ✕ on failed links, node flash rings, speech-bubble callouts clamped to the stage, blinking switch LEDs, PC screens tinted by VLAN, a wide switch with numbered port sockets, sliding table rows / card bullets; the viewBox is cropped to the nodes (`stageBounds`). All motion uses the `.lp-anim` class or SMIL guarded by reduced motion. Original pilot: animated SVG stage (switch/PC nodes, links, port pills, ROOT badges, blocked/down links, frames moving via SMIL animateMotion — the whole SVG is re-keyed per beat so animations restart; prefers-reduced-motion shows frames at their end point) or a bullet card; captions box for every beat; Web Speech API narration (voice + speed 0.85–1.5× selects, Voice on / Captions only toggle) with watchdogs — if speech never starts (headless, blocked) it falls back to captions-only with timed auto-advance (`beatSeconds` ≈ words ÷ 2.6 ÷ rate); pause questions via QuestionRunner + toAnswerQuestion with Skip; scene list, progress bar, "Read this part in the chapter" link, done screen (read / quiz / first chapter lab), full transcript in <details>. Exports `lessonState(scene, beatIdx)` and `beatSeconds`. Font sizes are 20–22 SVG units so labels stay ≈12px on a phone
    nutrition/
      FoodIntelCard.js               AI food intel card (glycemic load, satiety, processing level, timing, fun fact); cached in ai_food_intel_cache
      EditFoodModal.js               Edit saved food — smart nutrient UI: only shows fields with values by default; "+ Add nutrients" chip picker (Minerals blue, Vitamins purple, Other green); clicking chip adds row; × removes it; AI Fill always visible; macros always shown 2-col; all 38 fields accessible; imports TRACKED_MICRO_KEYS from nutritionUtils
      SavedFoodsTab.js               My Favorites tab — pinned/today/week/older/never groups, direct log flow, pin/edit/delete
      NutrientBars.js                Micronutrient stacked bars (food + supplement segments, color-coded by % DV)
      MealBuilderModal.js            Meal recipe builder — ingredient search, custom ingredients, save as recipe
      SearchModal.js                 OFFs search + manual entry + AI fill + AI micro-fill; dietary warning chips; manual form uses chip picker UI matching EditFoodModal (NUTRIENT_GROUPS, ALL_MICRO_META, dvMode toggle, per-field remove, manualCategory picker)
      ManualFoodForm.js              Shared manual food entry form — name/brand/serving + macros + optional micros with %DV toggle; reads AI prefill from sessionStorage 'manual_prefill'; Save to Favorites checkbox; toast on success/failure; embedded in add-food Manual tab
      DailyLogReview.js              Morning log review bottom sheet (5am–noon, once/day via localStorage key log_review_YYYY-MM-DD); 3 states: Normal / Sparse / Empty; "Fix something" navigates to /life-hub/nutrition?editDate=YYYY-MM-DD
    ThemePicker.js                     Settings → 🎨 Appearance — swatch-card picker for 9 color themes (Villainous default / Midnight / Amethyst / Slate / Rose Gold / Acid / Sunshine / Bubblegum); live-applies via `data-theme` on <html> + persists to localStorage `theme_preset`; exports THEME_PRESETS. Themes override only chrome+accent CSS vars (in globals.css `:root[data-theme=...]` blocks); success/error/warning stay constant. Backgrounds are chosen by color theory to flatter each accent (complementary/harmonious, or neutral charcoal where a complement would fight) — NOT a darkened version of the accent (Phase 139). No-flash inline script in layout.js head stamps the theme before first paint. Life Hub section colors ARE theme-driven (Phase 137) via `src/lib/sectionColors.js` `useSectionColors()` — per-theme SECTION_PALETTES, hex strings so `${color}22` tinting still works; ThemePicker dispatches a `themechange` event for live recolor. Waves 1–3a done = landing + sidebar + bottom nav + 4 section landing pages + measurements/my-week/wraps/health-subpages; functionally complete — chrome + all section landings + major sub-pages recolor. Intentionally left fixed (semantic category palettes, not section identity): stretches type/timing colors, CheckInSheet + brief time-of-day colors, nutrition modal category colors.
    MfaGate.js                         App-wide (root layout) — redirects a signed-in-but-aal1-while-2FA-enrolled session to /login to complete the code; accounts without 2FA unaffected; skips public paths. UX half of 2FA enforcement (DB RLS aal2 rule is the real lock)
    TimezoneSync.js                    App-wide (root layout) — on each app open, updates profiles.timezone to the device's current IANA tz so server-side notifications auto-follow travel; writes only when changed
    (Settings → Notifications): "Wake & Bedtime" card anchors the DEFAULT send time for all 10 notification types; each notification row has its own optional time picker (notification_times override) + ⓘ explainer; no duplicate brief-time preview
    StudyHubSidebar.js                 WORKSPACE sidebar (Phase 169) — 🏠 Dashboard + 2×2 workspace switcher (Study / Test / Labs / Overview) + a collapsible tree of ONLY the current workspace (from `src/lib/studyNav.js`): Study → Reading → cert → domain → chapter links (✓ from guide_progress; unwritten chapters collapse into one "N more chapters coming soon" row), Flashcards → per-cert decks, Study Mode, Reference, Bookmarks; Labs → Study Guide Labs → chapter → labs (✓/● from lab_progress), Practice lab sets, IOS Commands, Tips; Test; Overview. Active node = longest href the path sits under; its ancestors auto-open when the active page changes (user collapses stick otherwise). Owner tools + Settings in the footer. Test-in-progress leave guard on every link. Phone: top bar shows the workspace; ☰ or the title (or the `open-study-menu` event) opens it as a modal overlay (role=dialog, focus moves to ✕ and returns on close, page behind made inert, Escape closes, 40px rows). Leave guard closes the overlay and shows its dialog above it (zIndex 400). ✓/● marks are aria-hidden with `.sr-only` text. Chapter/lab rows use a hanging number column (`num`). Progress ticks refresh on the `labprogresschange` (lab page step toggle) and `guideprogresschange` (ChapterQuiz save) window events. "← Home" only when LIFE_HUB_ENABLED
    StudyHubBottomNav.js               Mobile-only bottom tab bar — 5 tabs: Dashboard + one per workspace (Study/Test/Labs/Overview, active by `workspaceFor(path)`, workspace color, 12px labels); the full menu opens from the top bar (☰ or the workspace title); carries test-in-progress leave-guard (dialog: role=dialog, Escape, zIndex 400); mounted in study-hub/layout.js
    LifeHubSidebar.js                  Life Hub nav — section color system (overview=purple, health=green, nutrition=orange, workouts=blue, goals=teal); Overview section (Dashboard + Monthly Wrap), Goals dropdown (Overview + Measurements + Setup), Health dropdown (Overview + Step Tracker + Heart Rate + Sleep Tracker), Nutrition dropdown (Food Log + Meal Plan + Encyclopedia + Hydration + Supplements), Workouts dropdown (My Plan + History + Exercise Library + Stretching & Mobility + Stretch Library); Hydration and Supplements live under Nutrition group; auto-opens on active routes; SECTION_COLORS constant defines all section accent colors; nav links/dropdowns use 9px vertical padding for tap targets (S14 typography pass)
    LifeHubClientShell.js              'use client' shell; dynamically imports DailyLogReview + CheckInSheet (SSR disabled); fetches wake_time on mount; shows morning check-in within 60min of wake_time, afternoon at wake_time+7h; 30s delay; hasShownRef persists across Life Hub navigation; localStorage gate keys checkin_morning/afternoon_YYYY-MM-DD; mounted in life-hub/layout.js
    CheckInSheet.js                    Bottom-sheet check-in (morning=#f59e0b, afternoon=#a78bfa); energy+mood 1-5 raters; note textarea; extractSoreSpots keyword parser; assembles 8-table context on save; calls /api/checkin/insight; shows AI insight 5s then auto-closes; onInsight(proposed_actions, sore_spots) callback
  (repo root) scripts/lesson-audio/      generate.py + dump.mjs — records lesson narration with the FREE open-source Kokoro-82M voice (Apache-2.0; no API key, no cost). Setup notes are in generate.py's docstring: pip kokoro-onnx (its wheel holds the vocab), weights from the npm package kokoro-q8-shards (sha256 fbae9257…a1478 — Hugging Face is blocked here), voices from npm kokoro-local-runtime. SPOKEN replacements fix pronunciations for the audio only (VLAN → "vee-lan", BPDUs → "B P D U's", PoE, LACP; the LETTER A as a name → "eh" — "PC A", "A lives", "to A", spelled "L A C P" — because the model reads a bare A as the article "uh"; verb "lives" → "livs"; verb "use" → "yooz"); add new ones there after checking `Tokenizer().phonemize` on the word IN CONTEXT (the same word can flip between readings depending on its neighbours). Before recording a new lesson, phonemize every capitalised/hyphenated word and every single-letter name and read the list. Synthesis is per sentence (clean pauses, exact sentence starts), word times inside a sentence are proportional to phoneme count. ~5× real time on 4 CPUs (both voices for a 13-minute lesson ≈ 6 min)
  lib/
    studyNav.js                        Study Hub navigation map (Phase 169) — `WORKSPACES` (key, label, icon, color, home, blurb, path-prefix `match`), `OWNER_WORKSPACE`, `workspaceFor(path)`, `buildTree(key, { guideDone, labProgress })` (tree nodes {id, label, href?, children?, status done/started/soon, muted, openByDefault}), `findActive(tree, path)` (+ ancestors), `defaultOpenIds`. NEW study-hub PAGES must be added to a workspace's `match` + tree here, or they get no sidebar context. Guide chapters/labs appear automatically from the guide + lab data
    useLabProgress.js                  Client hook — loads the user's lab_progress into { 'setId/labId': Set(stepIds) } and reloads on the `labprogresschange` window event; `useLabProgressState()` also returns `loaded`; `labStatus(progress, setId, lab)` → done/started/todo; `labKey`
    owner.js                           OWNER_EMAIL + isOwner(user) — use in new owner-only routes instead of repeating the address
    useExamVersions.js                 Client hook — user's exam blueprint per cert from profiles.exam_versions (one fetch per page load, `examversionschange` event); `saveExamVersion(cert, id)`
    features.js                        `LIFE_HUB_ENABLED` flag (env NEXT_PUBLIC_LIFE_HUB_ENABLED) — Life Hub parked/hidden when false
    iosCliEngine.js                    Tier 1.5 IOS CLI engine — mode state machine (user_exec→priv_exec→global/interface/router/line/vlan config) + abbreviation expansion (PHRASE_RULES, applied repeatedly until stable so stacked shorthand like "sw mode acc" works — add an IOS abbreviation there when a new CLI template uses a command students commonly shorten, e.g. ip helper / spe / dup / sw / ip ro / net … a 0 / stan N pri / ipv6 uni / sw port-s max / acc N per / ip access-g / ip nat ins so … ov / cry key gen rsa mod / tr in / login loc / logg h / logg tr wa / snmp-s com / snmp-s ho … ver 2c) + interface canonicalization (skipped for letter+digit runs touching a ":" so IPv6 hex like 2001:db8:fa1:: is never turned into an interface name) + replay grading; `runCli(payload, lines)` returns transcript steps/prompt/correctness; grades by mode-aware replay so skipping enable/conf t/interface rejects config commands (forces navigation practice); does NOT simulate network (show output not reflective)
    useEscapeKey.js                    Hook — calls handler on Escape keypress; used to make modals keyboard-dismissable (a11y)
    scoreAnswer.js                     Central answer scoring — `scoreAnswer(question, answer)` + `isAnswered(question, answer)`; dispatches on question_type (mc now; multi/cli/ordering/matching add branches); single source of truth used by saveResults, results screen, domain breakdown
    coachMemory.js                     `getCoachMemoryContext(supabase, userId)` — fetches top 8 active coach_memory rows ordered by confidence; returns formatted block or '' when empty; imported by daily-brief, coaching-response, exercise-chat, meal-insight routes
  supabase/
    functions/
      generate-coach-memory/index.ts   Deno Edge Function — runs weekly (Sunday 9pm EST via pg_cron); aggregates 90 days of data per user across 9 tables; one Haiku call returns 5–10 observations; upserts with confidence bumping + stale deactivation
      background-health-sync/
        index.ts                         Deno Edge Function — runs every 2 hours via pg_cron (schedule ID 2); queries all google_health_tokens; processes users sequentially; full 5-data-type sync (steps/HR/sleep/resting-HR/HRV) identical to POST /api/health/sync; verify_jwt: false
        googleHealth.ts                  Deno port of src/lib/googleHealth.js — same 6 exports; Deno.env.get() instead of process.env
      daily-push/
        index.ts                         Deno Edge Function — verify_jwt: false; pg_cron runs every 30 minutes; per-user window computed from goals_profiles.wake_time + bedtime (morning=wake_time, midday=wake_time+6h, evening=bedtime-1h); checks profiles.notification_preferences before each send; 10 notification types (3 briefs + 7 nudges); each type has its own window key for dedup; builds VAPID JWT via Web Crypto; handles 410/404 (expires sub)
        config.toml                      verify_jwt = false
    study/AnswerArea.js                Shared answer-rendering surface for the test flow — dispatches on question_type (mc/multi/ordering/matching/cli); one component for all 4 states via revealed + explanationScope + verboseMarks props; ordering=tap-to-sequence, matching=lettered picker, cli=terminal transcript (Enter runs each line, prompt evolves by mode via iosCliEngine), all show rationale on reveal; new question types add a branch here
    ExamVersionPicker.js               Settings → Study — per-cert exam version buttons + note + warning when the exam date doesn't match the chosen blueprint's start/retire date
    QuestionText.js                    Renders question stems — preserves line breaks; ```fenced``` blocks become scrollable monospace panels; used by test (all views), study, bookmarks, flagged
    ThemeColorSync.js                  Root layout — keeps <meta name="theme-color"> (phone status/nav bar) matched to the active theme's --background; listens for 'themechange'
    QuestionExhibit.js                 Renders question exhibits (topology diagram via LabTopology + monospace CLI/config block, both horizontally scrollable); used in test page (all 3 question views), study mode, bookmarks expanded view
    PwaInstallBanner.js                Dismissible install-to-home-screen banner (captures beforeinstallprompt; iOS shows manual Share→Add instructions); once-dismissed via localStorage; mounted in life-hub layout; improves push reliability
    Toast.js                           Shared toast notifications — exports showToast(message, type); mounted in both hub layouts; success (green ✓, 2.2s) and error (red ✕, 4.5s) variants; fired via 'app-toast' CustomEvent
    EmptyState.js                      Reusable empty-state block (icon + title + subtitle + optional CTA link; compact variant) — used on results/flagged/bookmarks and any list with no data
    InfoChip.js                        Reusable ℹ️ education chip — grey pill, orange when active, toggles inline callout; props: text, label (default "ℹ️"), style; used at 11 touchpoints across 8 pages for domain-knowledge data points
    BookmarkModal.js                   Bookmark reason + notes modal
    DailyStreak.js                     30q/day streak tracker with 28-day calendar heatmap
    DomainTrend.js                     Per-domain score trend SVG chart (no library)
    ScoreChart.js                      Overall score chart
    LabTopology.js                     SVG topology renderer (router/switch/PC/server/cloud; trunk/access/redundant lines)
    FloatingCommandPanel.js            Fixed bottom-right on lab pages — searchable IOS command reference
    FloatingReferencePanel.js          Test page (practice mode only) — cert-filtered quick reference; desktop = bottom-right 📋 button; phones = no floating button, opened by the "📋 Reference" toolbar button via the `toggle-reference-panel` window event (keeps Submit uncovered)
    FloatingChat.js                    Fixed chat bubble on all Study Hub pages EXCEPT /study-hub/test (practice has its own Tutor Chat; simulation/real exam stay aid-free) — session-only tutor chat; listens for the `ask-tutor` window event ({ message, label }) to open and send a prompt (guide "Explain this differently"); a message's `display` label is shown in the bubble but only { role, content } is sent to /api/chat
    LabTimer.js                        Per-lab persistent timer — Start/Pause/Reset, survives navigation
```

---

## Database Tables (Supabase)
| Table | Purpose |
|-------|---------|
| `question_answers` | Every answered question — cert, topic, correct flag, timestamp, question_snapshot JSONB (wrong answers only), learned_at |
| `topic_performance` | Aggregated accuracy per cert+topic — drives spaced repetition and weak domain features |
| `test_sessions` | Completed test records — cert, mode, score_pct, correct, total_questions, duration_seconds, completed_at |
| `paused_tests` | In-progress tests saved as JSON with full state for resume |
| `question_templates` | Template library with variable_sets and is_retired flag; `exhibit` JSONB (topology/config), `question_type` TEXT default 'mc' (mc/multi/ordering/matching/cli), `correct_answers` TEXT[] (multi, null=single), `correct_answer` nullable, `type_payload` JSONB (ordering items / matching terms+defs / cli goal+modes), `rationale` TEXT (PBQ/CLI explanation), `sub_objective` TEXT (official exam sub-objective id this template targets) |
| `bookmarked_questions` | Bookmarks with reason, notes, and full question snapshot |
| `flagged_questions` | User-reported question issues |
| `profiles` | User display name, exam_dates JSONB, daily_goal INT, default_cert TEXT, is_disabled BOOLEAN (owner ban flag, checked in every AI route), settings_pin_hash TEXT (bcrypt hash for Settings page Privacy PIN), authenticator_name TEXT (e.g. "Google Authenticator" — shown on 2FA login screen), notification_preferences JSONB (10 boolean keys: morning_brief/midday_checkin/evening_wrap/workout_reminder/hydration_nudge/study_streak/supplement_reminder/weigh_in_reminder/body_measurement_reminder/wrap_ready; briefs default true, nudges default false), notification_times JSONB (per-type "HH:MM" custom send-time overrides; unset key = derived default from wake/bedtime), timezone TEXT (IANA tz — Edge Function fires notifications at the user's LOCAL time), exam_versions JSONB (per-cert exam blueprint choice, e.g. {"ccna":"v2.0"}; unset = default from examVersions.js) |
| `lab_progress` | Completed lab steps per user (user_id, lab_set_id, lab_id, step_id, completed_at) |
| `lab_notes` | Per-lab freeform notes per user (user_id, lab_set_id, lab_id, notes, updated_at) |
| `guide_progress` | Study Guide chapter progress — user_id, cert, chapter_id, completed_at (NULL = in progress; set when the chapter quiz is passed ≥80%), best_score SMALLINT, last_page SMALLINT (resume), updated_at; PK (user_id, cert, chapter_id); upserts only send the columns they change; RLS own rows + `require_aal2_if_enrolled`; cleared by per-cert/all-study reset and account delete |
| `guide_feedback` | "Report a problem" messages on guide pages — user_id, cert, chapter_id, page, page_title, message (1–2000 chars), created_at; RLS insert/select/delete own + `require_aal2_if_enrolled`; owner reads all via `/api/owner/guide-feedback` (admin client); cleared by resets + account delete |
| `lab_timers` | Per-lab timer state — elapsed_seconds, is_running, last_started_at; unique per user+lab |
| `flashcards` | Generated flashcard decks — saved permanently per cert |
| `flashcard_progress` | Per-card mastery state: mastered flag, consecutive_correct count |
| `google_health_tokens` | OAuth tokens for Google Health API — access_token, refresh_token, expires_at, last_synced_at; one row per user |
| `health_steps_hourly` | Cached step counts — one row per user/date/hour (EST) |
| `health_heart_rate_daily` | Cached daily HR — avg_bpm, min_bpm, max_bpm, sample_count per user/date; resting_bpm (Google-computed via daily-resting-heart-rate endpoint); hrv_rmssd NUMERIC (from daily-heart-rate-variability endpoint) |
| `health_heart_rate_intraday` | Per-user per-date per-hour HR — avg_bpm, min_bpm, max_bpm, sample_count; populated by sync/route.js (background) and workout-hr-sync/route.js (every 90s during active workout); UNIQUE on user_id+date+hour; RLS enabled |
| `health_heart_rate_5min` | Per-user per-date per-5-minute-bucket HR — avg_bpm, min_bpm, max_bpm, sample_count; minute_bucket = estHour*60 + floor(estMin/5)*5 (0–1435); powers the line chart on heart-rate page; UNIQUE on user_id+date+minute_bucket; RLS enabled |
| `health_sleep_sessions` | Cached sleep sessions — stages JSONB, timeline JSONB, is_nap; computed quality columns: onset_minutes, efficiency_pct, awake_count, longest_stretch_min, restlessness TEXT, sleep_score SMALLINT (0–100); keyed by Google session_id |
| `exercises` | Exercise library — name, body_part, equipment, target, secondary_muscles[], instructions[], gif_url (nullable) |
| `workout_profiles` | User's fitness profile — experience, goal, days_per_week, fitness stats, equipment, limitations, available_weights |
| `workout_plans` | AI-generated weekly plans — plan JSONB (7 day objects), plan_notes, progression_notes, schedule JSONB, is_active |
| `goals_profiles` | User's health goals profile — goals TEXT[], height_inches, weight_lbs, age, sex, body_composition, activity_level, activity_level_note TEXT, daily_steps, target_weight_lbs, timeline, notes, ai_overview, biggest_obstacles TEXT[], biggest_obstacles_other, primary_motivations TEXT[], primary_motivations_other, why_goals, dietary_preferences TEXT[], dietary_preferences_other, sleep_hours NUMERIC, weekly_schedule JSONB (`{ mon/tue/wed/thu/fri/sat/sun: 'active_work'|'desk_work'|'day_off'|'travel' }`), wake_time TIME (default 07:00), bedtime TIME (default 23:00); UNIQUE on user_id |
| `body_measurements` | Per-user dated body measurements — weight_lbs, waist_in, hips_in, chest_in, left/right arm/thigh, neck_in; UNIQUE on user_id + date; RLS enabled |
| `daily_checkins` | Energy + mood check-ins per day — energy_level SMALLINT(1–5), mood_level SMALLINT(1–5), sleep_hours NUMERIC(4,1) (manual fallback for Recovery Score when Google Health not connected), note TEXT; afternoon_energy SMALLINT, afternoon_mood SMALLINT, afternoon_note TEXT (Phase 76); sore_spots TEXT[]; UNIQUE on user_id + date; RLS enabled |
| `api_rate_limits` | Per-user per-route per-hour call counts; incremented atomically via `increment_rate_limit` Postgres function |
| `push_subscriptions` | Web Push subscriptions — user_id, endpoint, p256dh, auth_key, user_agent; UNIQUE on user_id+endpoint; RLS: user manages own |
| `push_notification_log` | Delivery dedup log — user_id, sent_date TEXT, `"window"` TEXT (morning/midday/evening + nudge variants), title, body, delivered BOOLEAN; UNIQUE on user_id+sent_date+window; RLS: user SELECT only |
| `recovery_codes` | 2FA recovery codes — user_id, code_hash TEXT (bcrypt), used_at TIMESTAMPTZ (null = unused); generated on 2FA enrollment, displayed once; RLS: user SELECT/UPDATE own rows |
| `invite_codes` | Owner-generated one-time signup codes — code (unique), created_by, used_by (nullable), used_at; RLS: SELECT=public, INSERT=owner, UPDATE=authenticated |
| `join_attempts` | IP-based brute force tracking for /join — ip TEXT, attempted_at, success BOOLEAN; `check_join_rate_limit(ip)` Postgres function counts fails in last hour |
| `manual_steps_daily` | Manual step count per user per day — user_id, date, steps; unique(user_id, date); shown on workouts page when Google Health not connected |
| `water_logs` | Plain water intake entries — user_id, date, amount_oz NUMERIC(6,1), created_at; RLS enabled; one row per tap |
| `supplement_stack` | User's active supplements — name, dose, timing (morning/afternoon/evening/with_meals/pre_workout/post_workout), nutrients JSONB (nutrient→"amount unit"), is_active; RLS enabled |
| `supplement_profiles` | Cached AI supplement info cards — supplement_name (unique, normalized lowercase), ai_profile JSONB, generated_at; shared across all users; SELECT/INSERT/UPDATE open to all authenticated users |
| `supplement_logs` | Daily supplement adherence — user_id, supplement_id (FK supplement_stack), date, taken_at TIMESTAMPTZ; UNIQUE on user_id+supplement_id+date; RLS user-scoped |
| `food_cache` | Shared cached food lookup results — barcode (unique), search_name, full nutrition fields (macros + 26 micronutrients after Phase 60), servings_per_container NUMERIC, source ('off'); Open Food Facts results cached permanently per ODbL license; no RLS (shared read) |
| `my_foods` | User's personal saved food library — name, brand, serving_size_label, servings_per_container NUMERIC, full macro + micronutrient fields, last_logged_at TIMESTAMPTZ, log_count INT, is_pinned BOOLEAN, is_drink BOOLEAN, is_ingredient BOOLEAN, is_snack BOOLEAN; sorted by is_pinned desc → last_logged_at desc → log_count desc → name on GET; `bump_my_food_recency(food_id, uid)` Postgres function increments log_count + sets last_logged_at on every food log; PATCH route toggles is_pinned; RLS user-scoped |
| `ai_food_intel_cache` | Shared AI food intelligence profiles — food_key (normalized name, unique), intel JSONB (glycemic_load, satiety 1–5, nutrient_density 1–5, processing_level, best_time, pairs_well_with, fun_fact + notes for each), generated_at; shared across all users; generated by Haiku on first lookup, cached forever; SELECT/INSERT/UPDATE open to all authenticated |
| `food_log_entries` | Individual food log entries per user/date/meal_slot — name, brand, serving_size_label, servings, all macro + micronutrient fields (already multiplied by servings), source, food_cache_id, my_food_id; RLS user-scoped |
| `workout_logs` | One row per completed workout session — user_id, plan_id (nullable), day_of_week, day_label, date, duration_seconds, created_at, ai_coaching_response TEXT, coaching_feedback_read_at TIMESTAMPTZ (null = unread); hr_zones JSONB (fat_burn_min, cardio_min, hard_min, peak_min, avg_bpm, max_bpm — computed from intraday HR on finish via computeHrZones(); uses 220-age max HR from goals_profiles); RLS enabled |
| `workout_log_sets` | Individual sets per session — log_id, user_id, exercise_id (nullable), exercise_name, set_number, set_type (warmup/working/dropset), weight_lbs, reps, rep_range, created_at; RLS enabled |
| `stretch_logs` | Stretch session logs — user_id, date, stretch_ids TEXT[], session_type (pre_workout/post_workout/standalone), context TEXT CHECK IN ('pre_workout','post_workout','bedtime','standalone'), duration_seconds, logged_at; RLS user-scoped |
| `workout_session_overrides` | Today-only exercise swaps from check-in suggestions — user_id, date, original_exercise, override_exercise, reason, applied_at; RLS user-scoped; workout log reads on mount to substitute exercise names; plan record never modified |
| `daily_briefs` | Cached AI daily brief — brief_text, data_snapshot JSONB, window TEXT (morning/afternoon/evening); UNIQUE on user_id + date + window; morning generated on first Life Hub visit; afternoon upserted as side effect of check-in insight; evening generated on first Life Hub visit after 6pm; RLS user-scoped |
| `my_week` | Per-user per-week daily planner (ROUTINE layer for My Schedule) — week_start DATE (always Monday), day_of_week SMALLINT (0=Mon…6=Sun), day_type, breakfast/lunch/dinner time, workout_time, workout_duration_min, commitments TEXT, day_notes TEXT; UNIQUE on user_id+week_start+day_of_week; RLS user-scoped; day_type synced back to goals_profiles.weekly_schedule on save |
| `schedule_events` | Timed schedule blocks for My Schedule — title, category (work/social/appointment/travel/other), start_time/end_time TIME, notes; recurrence 'weekly' (day_of_week 0–6, repeats every week — work hours/standing commitments) OR 'once' (event_date DATE — one-off like a concert); CHECK enforces the right anchor per recurrence; RLS user-scoped |
| `schedule_notes` | Free-text planning notes for My Schedule — scope ('month'|'week'), period (YYYY-MM or Monday date), note TEXT; UNIQUE on user_id+scope+period; RLS user-scoped |
| `meal_plans` | Weekly meal plan headers — week_start DATE (always a Monday); UNIQUE on user_id + week_start; RLS user-scoped |
| `meal_plan_entries` | Individual planned foods per day/slot — plan_id, day_of_week SMALLINT (0=Mon…6=Sun), meal_slot, name, servings, macros + iron/calcium/vitamin_d/magnesium/potassium; completely separate from food_log_entries (planning only); RLS user-scoped |
| `progress_photos` | User progress photo gallery — storage_path TEXT (Supabase Storage key), taken_date DATE, note TEXT; private bucket `progress-photos`; signed URLs (1hr expiry); magic byte validation (JPEG/PNG/WebP) on upload; RLS user-scoped |
| `monthly_wraps` | Cached monthly AI wrap-up — month TEXT (YYYY-MM), report_data JSONB (aggregated stats), ai_narrative TEXT; generated once per month, never regenerates; UNIQUE on user_id+month; RLS user-scoped |
| `tdee_suggestions` | TDEE calibration queue — suggested_tdee, current_tdee, implied_tdee, avg_calories_logged, weight_change_lbs, data_days, reason, status (pending/accepted/dismissed); RLS user-scoped |
| `coach_memory` | Persistent AI observations about the user — category (nutrition/sleep/workout/physical/lifestyle/goal_progress), observation TEXT, confidence SMALLINT (1–5), data_points INT, first_seen_at, last_confirmed_at, is_active BOOLEAN; RLS: SELECT own rows; INSERT/UPDATE service-role only (Edge Function); populated weekly by `generate-coach-memory` Edge Function |

---

## Features

### Test Modes
- **Practice** — answer one at a time, immediate feedback, tutor chat, bookmark button
- **Simulation** — answer all then submit, no feedback until end
- **Real Exam** — timed (per cert), no feedback, matches real exam question counts

### Pause / Resume
- Explicit **Pause** button saves to Supabase `paused_tests`
- Navigating away via sidebar triggers a confirm dialog; test state saved to `localStorage` on every answer
- `beforeunload` warns on browser refresh/close during active test
- On return: checks `localStorage` first (interrupted tests), falls back to Supabase (manually paused)
- localStorage snapshot cleared on: test complete, pause, resume, "Take Another Test"
- "Return to Test" banner on test setup screen; also resumable via `?resume=<id>` URL

### Bookmarks
- Save any question with a reason: 🔥 Super Hard / 🤔 Confusing / 📢 Show Others / ⭐ Important
- Optional notes field
- Bookmarks page has cert tabs (All / CCNA / Network+ / Security+), reason badges, expandable full question view

### Question Exhibits (Real-Exam Realism)
- `question_templates.exhibit` JSONB (nullable): `{ topology?: {nodes, links}, config_text?: string }` — either or both
- Topology uses the same node/link format as lab files (rendered by LabTopology); config_text is IOS CLI output in a monospace block
- `fillTemplate()` substitutes `{{placeholders}}` inside exhibit labels, sublabels, and config_text from the same variable_sets
- Rendered by `QuestionExhibit` between question text and options; included in bookmark rows (`bookmarked_questions.exhibit`) and wrong-answer `question_snapshot`
- Template generator prompt instructs Claude to add exhibits to 2-3 of each batch of 5 for topology-relevant domains
- 2 hand-seeded exhibit templates exist (CCNA: IP Connectivity interface-down scenario, Network Access trunk allowed-vlan scenario)

### Template System
- Templates are **shared** — `question_templates` has open SELECT RLS for all authenticated users; generation locked to owner only at API level (403 for non-owner)
- Generate Templates panel and all retire/restore buttons in the UI only render for the owner; coverage table and browsing are visible to all users
- Templates use `{{placeholder}}` variables filled from `variable_sets` JSON
- Generate 5 at a time — **count is intentionally locked at 5** (higher counts caused API/JSON truncation crashes)
- Pre-made Templates page: Browse / Duplicates / Approved Similar / Retired tabs
- Duplicate detection: Jaccard word-overlap ≥50%, same cert/domain/difficulty
- Approved duplicate pairs stored in `localStorage`

### Spaced Repetition
- Domain weights multiplied by accuracy-based multipliers before question distribution:
  - < 40% accuracy → 2.5× weight
  - 40–60% → 1.8×
  - 60–75% → 1.3×
  - ≥ 90% → 0.6×

### Daily Streak
- Goal: 30 questions/day
- 28-day calendar heatmap (green = met, blue = partial, grey = none)
- Today outlined in accent-blue

### Domain Trend
- SVG line chart (no library) per cert, per topic
- 80% dashed threshold line
- Trend indicator ▲/▼ vs earliest data point

### Reference Sheets
- CCNA: subnetting /8–/30, IOS commands, OSPF/STP states, private IP ranges
- Network+: 28 port numbers, OSI 7 layers, wireless standards, cable types
- Security+: attack types, encryption algorithms, MFA factors, 8 compliance frameworks
- Available in practice mode only (not simulation or real exam)

### Cert Guide
- 5-tab reference hub: Overview, Overlap, Exam Details, Career & Value, Study Roadmap
- Overview: cert cards with domain weight bars, quick comparison table
- Overlap: expandable shared topic rows with per-cert depth and study tips, overlap % summary
- Exam Details: logistics (questions, time, cost, passing score, retake policy), test day tips
- Career & Value: job roles, salary ranges, DoD 8570/8140 compliance levels, employer value
- Study Roadmap: 3 study paths, time estimates from zero, combined study strategy

### Flashcards
- **Shared deck** — cards are generated once by the owner and readable by all users; `flashcards` RLS SELECT policy is `true` for all authenticated users; write operations still require `user_id = auth.uid()`
- Landing page: per-cert deck stats (mastered / learning / unlearned counts, mastery progress bar)
- Generate Deck, Add 40 More Cards, and + Add Card (in StudySession) buttons only visible to owner (`sethproper40@yahoo.com`); non-owners see "check back soon" when deck is empty
- Per-cert study sessions at `/study-hub/flashcards/[cert]` via `StudySession.js`
- Progress tracked per-user in `flashcard_progress`: `mastered` flag, `consecutive_correct` count
- Weak Domain Section below cert cards — queries `topic_performance` for domains <65% accuracy (≥5 seen), up to 6 cards with accuracy bar and direct link

### Study Mode
- Cert selection → concept card (domain + bullets) → "I'm ready" loads a question for that domain
- Bookmark button available on questions

### Mixed — All Certs Mode
- "Mixed — All Certs" option in the cert selector on Take a Test
- Domains locked to shared overlap topics across all 3 certs
- Generates questions via 3 parallel API calls, shuffles together; Real Exam mode disabled
- Saved as `cert = 'mixed'` — does NOT update individual cert `topic_performance`
- Progress page and Results page include Mixed as a 4th cert (green, `var(--success)`)

### Mark as Learned (Wrong Answer Review)
- In practice mode, when a wrong-answer-review question is revealed, a purple "✓ Mark as Learned" button appears
- One click PATCHes `/api/wrong-answers` → sets `learned_at`; button turns green + disabled
- Wrong-answers GET route filters `learned_at IS NULL` so marked questions never reappear

### AI Documentation Feedback
- Save button on DOCUMENT YOUR WORK textarea calls POST `/api/lab-doc-feedback`
- Returns 1–3 sentences of specific feedback displayed inline with 🤖 icon
- Save button shows "Analyzing..." while waiting; onBlur no longer auto-saves

### Lab Completion Summary
- "Complete Lab — Get Summary" button enabled only when all steps checked AND all document fields filled
- Calls POST `/api/lab-summary` → AI returns 3-section summary: What You Built / Key Concepts Practiced / Keep Practicing
- Modal has Close, Next Lab →, or View Lab Set buttons depending on lab position

### Wrong Answer Review
- Card on Take a Test setup (below Fix My Weaknesses)
- Select cert → shows count of stored wrong answers → "Start Review" loads them as a practice session
- Wrong answers stored as `question_snapshot` JSONB in `question_answers` (nullable, only for incorrect answers)
- API route `/api/wrong-answers?cert=X` deduplicates by question text

### Per-Lab Timer
- `LabTimer.js` mounted in lab page header alongside step completion percentage
- Persistent via `lab_timers` table — survives page refresh, navigation, browser close
- Uses `last_started_at` trick: elapsed = stored_seconds + (now - last_started_at) when running
- Controls: ▶ Start / ⏸ Pause / ↺ Reset; displays MM:SS or HH:MM:SS, green when running

### Fix My Weaknesses
- Button on Take a Test setup; queries `topic_performance`, finds cert with most domains <65% accuracy (≥5 seen)
- Auto-selects cert and those domains in practice mode with a summary panel of targeted domains

### Predicted Exam Score
- Shown on each cert page once ≥1 domain has ≥5 questions answered
- Weighted average of domain accuracy using official exam domain percentages
- Formula: `sum(domainWeight × accuracy) / sum(coveredWeights) × 100`
- Domain breakdown chips shown color-coded by score

### Total Study Time
- Shown on Progress page as 5th stat card
- Sums `duration_seconds` from `test_sessions`; displayed as "Xh Ym" or "Xm"

### Test History (Results page)
- Mode badge per result: Practice (blue), Simulation (yellow), Real Exam (red)
- Discard button removes test session and its `question_answers` from DB
- Discard also available on Return to Test resume banner

### Study Time Tracking
- `duration_seconds` column on `test_sessions` — measured from first question to submit
- `startTimeRef` set in `generateTest()` and both `resumeTest()` paths

### Floating Chat
- 💬 bubble fixed bottom-right on every Study Hub page (mounted in `study-hub/layout.js`)
- Opens 360×520 panel — full conversation, Clear button, starter suggestions
- Light markdown rendering: bold, inline code, code blocks, bullets
- API route `/api/chat` — multi-turn, system prompt tuned for cert study help; session-only history

### Packet Tracer Labs
- Landing page: all lab sets with cert badge, difficulty breakdown, estimated total time
- Set overview: ordered labs with difficulty dots, step count, domain tags; weak-domain labs highlighted yellow
- Individual lab: topology SVG, collapsible step cards, IOS command blocks with copy, verification commands, expected output, progressive hint reveal, pro tips, notes textarea
- Step completion → `lab_progress` table; notes → `lab_notes` table; Prev/Next navigation
- Data-driven: add a new lab set by creating one file in `src/data/labs/` — zero UI changes needed
- `LabTopology.js`: router/switch/PC/server/cloud icons; trunk=blue, redundant=purple, access=grey lines
- Interface labels: dark pill backgrounds, IP/DG in green, labels at 33%/67% along lines with 20px offset
- Accepts two formats: old (`connections` with `fromLabel`/`toLabel`) and new (`links` with single `label` split on `\n`); auto-computes `viewBox` if not provided

### Per-Step Documentation
- Every step has a `document` array — 2–3 prompts teaching real-world documentation habits
- `StepCard` renders "📝 DOCUMENT YOUR WORK" section after hints when `step.document` exists
- Textarea auto-saves to `localStorage` on blur; manual Save button triggers AI feedback
- Storage key: `lab_step_doc_${setId}_${labId}_${stepId}`
- **All steps in all four lab set files have document arrays — do NOT add a step without one**

### Lab Sets
- **CCNA Fundamentals** (`ccna-fundamentals.js`): 8 labs, 49 steps — VLANs/Router-on-a-Stick, DHCP, STP, ACLs, SSH hardening, OSPF, NAT/PAT, Capstone
- **Small Office Network Series** (`small-office-network.js`): 5 labs, 27 steps — Labs 1–4 build VLANs → DHCP → STP redundancy → ACLs on shared topology; Lab 5 full-office capstone
- **Network+ Fundamentals** (`network-plus-fundamentals.js`): 5 labs, 25 steps — Topology docs, VLAN + inter-VLAN routing, wireless WPA2, troubleshooting (explicit 7-step build-then-break-then-fix), port security
- **Security+ Network Labs** (`security-plus-labs.js`): 4 labs, 20 steps — ACL firewall, DMZ three-zone design, device hardening (SSH v2/encrypted passwords/rate limiting), network segmentation (VLANs by trust level)
- **Network+ Guide Labs — Brightwater Vet Clinic** (`network-plus-guide.js`): story labs tied to guide chapters. Chapter 1.1: 4 labs, 21 steps (Day One build + document by layer, CLI levels, save config; Watch the Conversation — ARP/ICMP in Simulation + MAC table + ping off-network (frame to next hop, packet to final destination); Ticket #1042 — L1/L3/L7 faults bottom-up + bonus service-off fault, each fixed in-step; Under the Hood — DNS → TCP handshake → HTTP). Chapter 1.2: 3 labs, 18 steps (Going Online — ISP router, default route, TTL in ping/tracert/PDU details; Exam Room Wi-Fi — AccessPoint-PT + WPA2, laptop WPC300N, MAC table proves bridging; Draw the Line — ACLs on R1 as a stateless filter: first match, implicit deny, the reply-traffic problem → previews 1.3 security groups vs lists). Chapter 1.3: 3 labs, 20 steps (A VPC of Our Own — CloudGW router as the cloud edge, public/private subnets, ISP routes only the public subnet; The NAT Gateway — PAT on CloudGW, show ip nat translations, stateless list breaks replies; A Private Line — site-to-site IPsec R1↔CloudGW: securityk9 licence, IKE policy + PSK, transform set, crypto map, NAT exemption, QM_IDLE + encaps/decaps, ISP sees only ESP → previews 1.4 ports/protocols). Chapter 1.4: 3 labs, 19 steps (Every Door Has a Number — Records service inventory + port map, HTTPS/HTTP port pair and PRO field in Simulation, FTP login on 21 with PT's default cisco/cisco, TFTP backup of R1 on UDP 69 (the backup exposes the VPN key), ARP broadcast vs ICMP unicast with no ports; Doors Only Where Needed — BookingWeb's default FTP found and closed two ways (services off + named ACL PUBLIC-SUBNET out on CloudGW G0/1 allowing only TCP 80/443 + echo-reply), Telnet then SSH-only on R1 (local user, RSA keys, ip ssh version 2), access-class limiting vty to the clinic; Keeping Watch — Records as NTP server (R1 stratum 2), syslog to Records with timestamps + loopback shut/no shut to read severities, SNMP read-only community + MIB Browser Get sysName, UDP 123/514/161 in Simulation → previews 1.5 media). Chapter 1.5: 3 labs, 16 steps (Across the Parking Lot — why fiber at 250 m, Switch-PT fiber modules (power off, PT-SWITCH-NM-1FGE), fiber cable only fits fiber ports, KennelPC online, only layer 1 changes in Simulation, real-world spec (OS2, LC, 10GBASE-LR SFP+, OFNP); The Backup Line — R1 G0/2 → cable modem (RJ45) → coax → Cloud-PT Coaxial7↔Ethernet6 → BackupISP, DSL modem's phone port (RJ11) compared, why failover still needs a route; Reading the Nameplates — SW1 show interfaces status (a-full/a-100/a-1000 → 100BASE-TX/1000BASE-T), R1 media type, hand-set speed/duplex vs autonegotiation, WPC300N + AP radio standard, media map + weakest-link speed → previews 1.6 topologies). Chapter 1.6: 3 labs, 18 steps (Draw the Map — set hostnames (CDP shows hostname, not Display Name), show cdp neighbors/detail on SW1, R1, ISP, classify stars/point-to-point/hub-and-spoke/hybrid, SPOFs + north-south/east-west, no cdp enable on R1's WAN ports; Three Clinics — new file, HQ/North/South 2911s with loopback LANs, /30 links, static + default routes, traceroute hairpin via HQ, HQ powered off = SPOF, add North–South link = full mesh, direct path survives HQ failure; Spine and Leaf — new file, 2 spines + 2 leaves (2911s) + 2 servers, two equal static routes per leaf (ECMP), tracert leaf→spine→leaf, power off Spine1 and traffic continues via Spine2 → previews 1.7 addressing). Chapter 1.7: 3 labs, 18 steps (What Kind of Address Is That? — LobbyTablet set to DHCP with no server → 169.254 APIPA, ipconfig, ping 127.0.0.1 works while the gateway doesn't, Records DHCP pool .100–.149 clear of the static addresses, classify every address by type and class (incl. R1's Loopback0 10.255.255.1 vs 127/8), read C/L lines in show ip route, write the clinic's address plan; Carve the Block — new file, NewBldg 2911 with /25 /26 /27 from 172.16.40.0/24 (the /30 on paper), PCs on the second address of each, "variably subnetted" heading, wrong /24 mask on ExamPC with no ip proxy-arp → gateway works but other subnets fail, 10-host imaging room → .240/28; One Route for Four — North gets loopbacks 10.1.1–3.0/24, HQ can't reach them, binary → 10.1.0.0/22, swap HQ's /24 for the /22, the /23 mistake misses two, classful "10.0.0.0/8 is variably subnetted" headings, same summary on South removes the hairpin → previews 1.8). Chapter 1.8: 3 labs, 18 steps (Two Stacks — ipv6 unicast-routing + 2001:db8:10:1::1/64 on R1, link-local appears, PCs on Automatic (SLAAC/EUI-64) with R1's FE80:: as gateway, Records static ::10, IPv6 and IPv4 pings side by side, C /64 + L /128 routes, NDP Neighbor Solicitation to FF02::1:FF… in Simulation, /64 plan from the /48 + shorten/expand; Across the IPv4 Sea — HQ/South IPv6 loopbacks can't reach each other, Tunnel0 with tunnel mode ipv6ip (default GRE fallback), IPv6 static routes via the far tunnel end, protocol 41 in PDU details, tunnel MTU 1480/1476, DNS64 addresses worked by hand (PT has no NAT64); The Golden Config — ConfigServer TFTP on HQ G0/2, copy running-config tftp as v1 for all three routers, an unrecorded Null0 route on South = drift, copy tftp running-config merges so the rogue line survives, one banner applied to all three saved as v2 with a change log, upgrade runbook from show version/show flash → previews domain 2 / chapter 2.1). Chapter 2.1: 3 labs, 18 steps (Let the Routers Talk — OSPF area 0 on HQ/North/South with router IDs 1.1.1.1/2.2.2.2/3.3.3.3, FULL neighbors, S and O routes side by side (O /32 loopback beats S /24 by longest prefix), statics removed, HQ–South link shut → [110/3] via North, ip ospf cost 10 steers traffic; Two Doors to the Internet — BackupISP test loopback 192.0.2.200, floating static default AD 250 hidden behind AD 1, G0/1 shut → [250/0], FrontDesk fails until PAT (access-list 1 + ip nat inside/outside + overload on G0/2), show ip nat translations, main line back; One Cable, Two Routers — BldgSW VLANs 10/20/30 + trunk, NewBldg G0/0.10/.20/.30 with dot1Q, inter-VLAN pings, BldgR2 + HSRP group 1 VIP 172.16.40.1 (NewBldg .125 priority 110 preempt, BldgR2 .126), failover with ping -t, preemption on recovery → previews 2.2). Chapter 2.2: 3 labs, 18 steps (VLANs Done Properly — vlan.dat in flash, delete + recreate VLAN 30 (Inactive ports), management VLAN 99 SVI 172.16.40.234/29 + ip default-gateway .233 via a NewBldg .99 subinterface, trunk allowed lists (PT shows 1-1005 before), native VLAN 999 on both switch and router subinterfaces, access-port check + save; Two Switches, One Loop — BldgSW2 with two crossover trunks, STP blocks one (Altn BLK), priority 4096 makes BldgSW root and the root's lower port ID decides which BldgSW2 port blocks, PVST+ ~30 s vs rapid-pvst ~1 s failover, LACP channel-group 1 mode active → Po1(SU) with (P) members, native VLAN mismatch CDP log on the member links; A Switch That Routes — new file, 3560 SVIs + ip routing, SVI up/down when its last port goes (show ip route loses the C route), voice VLAN 50 + DHCP pools on CoreSW + PoE phone, PortFast + BPDU guard err-disables a rogue 2960 (crossover cable) with shutdown/no shutdown recovery, read a-full/a-100, MTU/jumbo plan (3560 jumbo only on Gigabit ports) → previews 2.3). Chapter 2.3: 3 labs, 17 steps (Two Access Points, One Network — ExamAP's SSID/channel/security and Port 1 MAC = BSSID, WaitingAP with the same SSID/WPA2-PSK on a non-overlapping channel = one ESSID two BSSIDs, roaming shown by turning ExamAP's radio off during ping -t, a 1/6/11 plan for a future AnnexAP on paper (PT doesn't model interference), AccessPoint-PT-A on 5 GHz invisible to the 2.4 GHz-only WPC300N; A Controller Takes Over — CoreSW VLAN 60 + APS DHCP pool + Fa0/5–6 AP ports + Gi0/1 trunk (native 60, allowed 10,60), WLC-2504 management 10.61.60.2 reached by browser from StaffPC2, two 3702i lightweight APs get DHCP, find the WLC by broadcast and join, a staff dynamic interface (VLAN 10) + Brightwater-Staff WLAN pushed to both APs, StaffLaptop on WPC300N gets 10.61.10.x, one passphrase change reaches every AP, Simulation shows client traffic tunnelled to the WLC in CAPWAP; Logins for Staff, a Lobby for Guests — AuthServer AAA (client WLC1 10.61.60.2, users dana/vet1), WLC RADIUS server 10.61.10.5:1812, WLAN switched to 802.1X, StaffLaptop logs in with WPA2 Enterprise, deleting vet1 locks only that user out, guest VLAN 30 + pool + dynamic interface + Brightwater-Guest WLAN, GuestPhone (Smartphone-PT) on 10.61.30.x, GUEST-IN ACL on interface vlan 30 (bootps, own gateway ping, deny RFC 1918, permit rest), captive portal planned on paper → previews 2.4). Chapter 2.4: 3 labs, 16 steps (Two Closets and a Backbone — find the Main Wiring Closet in the Physical workspace and treat it as the MDF, IDF2SW on a Gi0/2 backbone trunk (documented as fiber), VLANs + voice VLAN desk ports on IDF2SW, Floor2PC gets DHCP from CoreSW across the trunk, IDF2SW placed in an IDF-2 closet (or named for it), horizontal vs backbone vs patch cord cable schedule, patch panel port map 2A-01…; Power, Air, and the Rack — show power inline PoE budget, 10U → 15U → 24U rack elevation, 930 W = 7.75 A on a 120 V/15 A circuit (65% of 12 A), ~3,173 BTU/h, UPS ≈ 1,163 W → 1,500 VA/1,350 W line-interactive, PDU choice, save + reload CoreSW to see an unprotected power blink drop phones/APs/Wi-Fi/floor 2, port-side exhaust for a ToR switch with ports in the hot aisle; Keeping the Closets Healthy — MonitorServer syslog from CoreSW and IDF2SW (mgmt SVI), cut the backbone and see CoreSW's Gi0/2 down/up messages arrive while IDF2SW's can't, temperature/humidity alert plan, MDF pre-action or clean agent + aspirating detection + Class C + EPO, IDF2SW console password/exec-timeout/enable secret/password encryption/banner backing the locked cabinet → previews domain 3 / chapter 3.1). Chapter 3.1: 3 labs, 18 steps (Draw It Three Ways — show cdp neighbors + show interfaces status → L1 diagram (PCs/servers don't run CDP), show vlan brief + show interfaces trunk → L2, show ip interface brief + show ip route → L3 (five C routes), show version → asset inventory with warranty marked unknown, show ip dhcp binding → IPAM sheet (.1–.20 static, .21+ DHCP, so 10.61.10.40 is off limits), trace Floor2PC through every document; The Change Window — CR-1042 with risk/test/backout plans, TFTP backups to MonitorServer before the change, VLAN 70 + SVI + PRINTERS pool on CoreSW, the `switchport trunk allowed vlan 70` mistake cuts off floor 2 and the test plan catches it, backout to 10,20,50 then `allowed vlan add 70` on both ends + Printer2 on Fa0/10, save + after-backups + close the ticket with the incident; The Golden Standard and a Retired Switch — unsaved description found by comparing running vs startup, golden checklist audit with show running-config | include finds missing BPDU guard (drift) fixed as a standard change + compliant backup, show version/show flash: and an upgrade plan (hash before lab test, keep old image), OldSW given old secrets then write erase + delete vlan.dat + reload, every record to update → previews 3.2). Chapter 3.2: 3 labs, 18 steps (Asking the Switches — access-list 10 + snmp-server community Br1ght-mon RO 10 on CoreSW, MIB Browser on StaffPC2 Gets sysName/sysUpTime, two ifInOctets (or show interfaces bytes) readings on Gi0/2 → utilisation, ExamPC2 refused by the ACL and a wrong community looks unreachable, SNMP Get on UDP 161 with the community visible in Simulation, traps to 10.61.10.6 + SNMPv3 authPriv plan (hedged); Following the Conversations — EdgeR 2911 on a CoreSW Fa0/9 `no switchport` routed /30 (10.61.99.0/30) + CloudApp 198.51.100.10 on a crossover, ip flow ingress + ip flow-export 10.61.10.6 9996 v9 to MonitorServer NETFLOW, show ip cache flow (hex Pr 06 / DstP 0050), top talkers but no contents, SPAN Fa0/1 → Fa0/11 Sniffer, Simulation filters as a capture filter + Wireshark capture/display filters, remove the session + SPAN-or-tap choices; Before the Users Notice — IP SLA 1 icmp-echo every 10 s on EdgeR, baseline thresholds 22 + 3×4 = 34% and 2 + 3×1 = 5% with a 10-minute rule, EdgeR syslog + G0/1 shut shows SLA timeouts and %LINK/%LINEPROTO messages, MysteryPC on IDF2SW Fa0/15 found via MAC table + CoreSW DHCP/ARP (not CDP) and the port shut, %SYS-5-CONFIG_I at MonitorServer, one-page monitoring plan → previews 3.3). Chapter 3.3: 3 labs, 18 steps (What Can We Afford to Lose? — BIA answers → RPO/RTO per system (records misses its RPO, floor 2 its RTO), TFTP backup audit + fresh CoreSW/EdgeR backups (EdgeR had none), MTBF 40,000 h with 24 h vs 1 h MTTR (99.94% / ~5.3 h vs 99.9975% / ~13 min), DR site per system (records → warm at North, booking → cloud hot), tabletop "the closet floods" with three injects (backups in the same closet, passwords in one head, Monday delivery), IDF2SW restore runbook; The Restore Drill — validation test: record show vlan brief + Fa0/15 state, delete IDF2SW, cable + bootstrap a spare (vlan 10, Gi0/1 trunk, Vlan10 SVI, default gateway), copy tftp: running-config idf2sw-golden-compliant, compare: VLAN names/VLAN 20 missing (vlan.dat isn't in the config; access VLAN 70 auto-created as VLAN0070) and Fa0/15 open again (backup older than the Lab 43 change = RPO gap), fix + back up, after-action report with measured RTO; Two Doors to the Cloud — CloudSW + EdgeR2, HSRP group 1 VIP 198.51.100.1 (EdgeR pri 110 preempt = active-passive), second equal static route on CoreSW (ECMP outbound = active-active), ping -t failover by shutting EdgeR's interfaces (~10 s hold time), failback via preemption, ≤ 50% capacity rule, off-site config copies to CloudBackup, remaining SPOFs (CoreSW biggest) → previews 3.4). Chapter 3.4: 3 labs, 18 steps (One Server for Every Address — audit CoreSW's five pools (no DNS option, default 1-day lease), CoreServices Server-PT on Fa0/13 (PortFast + BPDU guard), staff scope moved to serverPool starting at .101 so it can't clash with CoreSW's old leases, CoreSW STAFF pool removed, WLC1's staff interface DHCP server changed to 10.61.10.7, PRINTERS pool + ip helper-address on Vlan70 (Printer2 fails before, works after; giaddr picks the pool), guest lease 0 2 (hedged; guests don't get the internal DNS because GUEST-IN blocks 10/8), planned Printer2 reservation .21 + option 43 via the WLC Address box, Fa0/13 shut → APIPA, split-scope plan; Names, Not Numbers — DNS on CoreServices with A records for monitor/auth/wlc/booking.brightwater.internal, nslookup/ping/browser from LobbyPC, StaffPC2's DNS typed by hand (static), CNAME appointments → booking, DNS query on UDP 53 in Simulation (PT labels every nslookup answer non-authoritative), CoreSW ip domain-lookup + ip name-server, IDF2SW ip host monitor + show hosts, paper public zone (SOA/NS/MX/TXT/A/AAAA/CNAME) + reverse zone 10.61.10.in-addr.arpa + primary/secondary, DNSSEC, DoT/DoH; Everyone Agrees on the Time — show clock asterisks (IDF2SW set to 2020 on purpose), CoreServices NTP, ntp server 10.61.10.7 on CoreSW/IDF2SW/EdgeR/EdgeR2, NTP authentication key 1 md5, compare device timestamps in MonitorServer syslog, NTP vs NTS vs PTP choices → previews 3.5). Every step: story line, commands with "type on", you-should-see, checkpoint, document prompts

### Goals & Body Metrics
- Setup flow: 3 steps — Goals (multi-select 8 options), Body Metrics (height/weight/age/sex/body composition/target weight), Starting Point (activity level + daily steps + timeline + notes)
- Body composition selector: sex-dependent options with plain-language labels + body fat % ranges; Male-only "💀 Holy Sh*t" (50%+) option triggers a meme modal that remaps to 'obese' before saving
- Upserts to `goals_profiles` table on finish, then calls `/api/goals/generate-overview` for a personalized 3-paragraph AI overview
- Overview stored in `goals_profiles.ai_overview`, displayed on the Goals page with a 🤖 header
- Goals page shows: AI overview panel, active goals chips, body metrics (with BMI + disclaimer + build label), lifestyle summary, notes
- BMI labels: Underweight (<18.5), Normal (18.5–25), Overweight (25–30), Obese (≥30); BMI disclaimer shown below weight noting it doesn't account for muscle mass
- **Gating**: `/life-hub/workouts`, `/life-hub/workouts/setup`, and `/life-hub/nutrition` show a centered gate overlay (dimmed, "Complete your Goals Setup first" + "Take me there →" button) instead of a hard redirect
- Setup page `?redirect=<path>` param causes `handleFinish()` to route back to the intended destination
- **Workout plan context**: `generate-plan/route.js` fetches `goals_profiles` at generation time and injects body/lifestyle context into the AI prompt
- API: `/api/goals/generate-overview` — POST, any authenticated user, updates `ai_overview` column on their own row
- **Phase 31 built:** Step 3 "Your Context" added to goals setup — Biggest Obstacles, Primary Motivations, Why These Goals (free text), Dietary Preferences, Sleep Hours; all saved to `goals_profiles` and injected into AI overview prompt
- **Phase 32 built:** Body Measurements page at `/life-hub/goals/measurements` — how-to guide, log form (9 fields), history with delta indicators, weight-over-time SVG chart; reset row in Settings
- **Phase 33 built:** Daily Check-In widget on Life Hub home (`/life-hub`) — energy + mood 1–5 ratings, optional note, 28-day heatmap (green/blue/yellow/grey); reset row in Settings
- **Phase 34 built:** Water Tracker at `/life-hub/health/water` — progress ring, quick-add (8/12/16/20/32 oz + custom), today's log with remove, 7-day bar chart; goal persisted to localStorage; reset row in Settings
- **Phase 35 built:** Supplement Stack at `/life-hub/goals/supplements` — add/edit/remove supplements with name, dose, timing, optional nutrient content from label; 🤖 Info button generates and caches AI card per supplement (what it does, cool facts, deficiency signs, too much, food sources, timing, synergies, interactions); nutrient chips on each stack card; reset row in Settings
- **Phase 36 built:** 7 cross-feature improvements — exercise chatbot knows workout profile (experience/goal/limitations); Goals AI overview has Regenerate button + supplement context; Body Measurements shows BMI chip per weight entry; Life Hub home has live stats strip (water/workouts/supplements); Nutrition page shows actual supplement stack with nutrients; Settings Goals section has consistent styling + "Health Tracking" sub-header; workout completion screen shows post-workout nutrition window tip
- **Phase 37 built:** Fatigue signal on Workout Plan page (yellow callout when today's check-in energy ≤ 2); hydration reminder on Workout Log page (dismissible banner when water today < 50% of goal)
- **Phase 45b built:** Supplement caffeine feeds into Drinks & Hydration caffeine total; Daily Brief upgraded with total hydration oz (water + beverages) and caffeine mention; Monthly Wrap includes beverage water in hydration avg + avg_caffeine_mg; Weight chart rebuilt with 7-day rolling average line and smart scale-context callout for big day-to-day jumps
- **Phase 41 built:** Daily Brief (AI paragraph synthesizing all data, cached daily in `daily_briefs` table) + Smart Contextual Check-In (questions adapt based on yesterday: leg day/calorie deficit/short sleep/low-energy streak) + Micro-Insight after saving (rule-based, instant, connects answer to actual data patterns)
- **Phase 40 built:** Goals Setup rebuilt to 5 steps — new "Activity & Exercise" step replaces vague dropdown with specific questions (job type, exercise days/type/duration, consistency, calorie history); new "What Happens Now" closer shows live TDEE breakdown (BMR + NEAT + EAT + adaptation discount) and calibration system explanation; `src/lib/tdee.js` created as shared utility using Katch-McArdle formula; nutrition page updated to import from shared lib; `tdee_suggestions` table created for transparent calorie target updates
- **Phase 42 built:** Daily Brief fix (never regenerates same day); Weekly Meal Plan at `/life-hub/nutrition/meal-plan` — Mon–Sun grid, food search, AI insight analysis (per-day macros + micronutrients vs FDA DV, Claude returns 4–6 typed callouts); `meal_plans` + `meal_plan_entries` tables with RLS
- **Phase 43 built:** TDEE calibration card (checks food logs + weight measurements, queues suggestion if implied TDEE diverges >150 cal, Accept applies custom_tdee override); Progress Photos (private Supabase Storage, JPEG/PNG/WebP magic byte validation, photo grid + lightbox on Measurements page, Reset in Settings); Monthly Wrap AI summary page (`/life-hub/monthly-wrap`) with month picker, stat cards, and cached AI narrative; all three in Life Hub home grid + sidebar
- **Phase 43c built:** Monthly Wrap: auto-generates on 1st of month (background, LifeHubSidebar); history sidebar of all past wraps; current month blocked with "still in progress" state; GET without ?month= returns all months list
- **Phase 43e built:** Nutrition sidebar dropdown — "Nutrition" is now a collapsible dropdown with "Food Log", "Meal Plan", and "Encyclopedia" children; auto-opens on active nutrition routes
- **Phase 44 built:** Nutrient Encyclopedia at `/life-hub/nutrition/encyclopedia` — 16 tracked nutrients, AI profiles cached in `nutrient_profiles` (shared), Gap Report card, Low Energy banner from check-in data, color-coded status grid (food + supplement split bar), right-drawer detail panel (intake, meal plan coverage, workout note, goal chips, AI profile, synergies/competitors); **Phase B:** RDV bars now personalized via `calcMicroTargets(age, sex)` — encyclopedia/route.js returns age+sex from goals_profiles; B12 absorption banner for users 50+
- **Phase 45b built:** Supplement caffeine feeds into Drinks & Hydration caffeine total; Daily Brief upgraded with total hydration oz (water + beverages) and caffeine mention; Monthly Wrap includes beverage water in hydration avg + avg_caffeine_mg; Weight chart rebuilt with 7-day rolling average line and smart scale-context callout for big day-to-day jumps
- **Phase 48 built:** Nutrition UX overhaul — new `AddFoodModal` for meal-slot logging opens on "My Favorites" tab (saved foods with inline Log → servings → slot confirm); "Find Food" tab has OFFs search capped at 8 results with "Save to Favorites" defaulting on; `SavedFoodsTab` component allows direct logging (Log button → servings input + slot chips → done without extra modal); renamed "Saved Foods" → "My Favorites" throughout
- **Phase 48b built:** AddFoodModal rewritten with 3 equal tabs (⭐ My Favorites | ✏️ Enter Manually | 🔍 Search Database) — manual entry is now first-class; "🍳 Build a Meal" moved into AddFoodModal as footer link on Favorites tab; tabs moved above calorie ring with 📅 Weekly Meal Plan as a proper tab; drinks filtered from meal favorites (`is_drink` flag); SavedFoodsTab and Food Log header cleaned up (Create Meal button removed); MealBuilderModal custom ingredient button styled prominently in purple
- **Phase 46 built:** 3 new nutrients added to Encyclopedia (Omega-3, Vitamin K, Choline) — DB columns added to food_cache/my_foods/food_log_entries/meal_plan_entries, OFF extraction updated, food log routes updated; Recovery Score widget on Life Hub home — 5-component composite (sleep/hydration/protein/energy/workout load = 0–100), renders between Daily Brief and Check-In; Life Hub home water stat now includes beverage water_g from food entries
- **Phase 47 built:** Stack Interactions card on Supplements page — rule-based timing warnings and synergy tips (Iron+Calcium clash, Iron+Vitamin C synergy, Caffeine+Iron morning conflict, Zinc high-dose copper depletion, Vitamin D fat absorption tip, Magnesium evening affirmation); Drink Timing chart on Hydration page — 18-bar hourly chart (5am–11pm) with smart callout when hydration is back-loaded or has a midday gap; Daily Brief upgraded with deep/REM sleep minutes from health_sleep_sessions.stages, and supplement interaction warnings injected into Claude's context
- **Phase 55 built:** Orphaned Inputs wired downstream — `biggest_obstacles` injected into workout plan AI prompt (injury/time-aware); `primary_motivations` + `why_goals` + sleep target injected into Daily Brief for tone-shaping and personalized framing; Recovery Score: Stretching component added (standalone=8pts, post_workout=5pts, pre_workout=3pts) from yesterday's stretch_logs; Daily Brief: sore spots + yesterday stretch session injected into Claude context; Stretching page: replaced broken fetch with Supabase client direct queries for workout logs + stretch logs + sore spots in parallel
- **Phase 54 built:** Stretching & Mobility section — `src/data/stretches.js` (38 stretches, 10 muscle groups, dynamic/static/both types, getRecommendedStretches helper); `/api/workouts/stretch-log` (GET + POST); `/life-hub/workouts/stretching` page (sore spots chips, session type toggle, physiological callouts, expandable cards, Select All, sticky log button); `/life-hub/workouts/stretching/library` (full library with type + muscle group filters); sidebar updated; `stretch_logs` table + `sore_spots` column on `daily_checkins`; reset row in Settings
- **Phase 51 built:** Pre/Post Workout Meal Advisor (dismissible banners on food log — post-workout within 2 hrs shows protein/carb window tip + "Log Snack"; pre-workout shows planned label + timing advice all day until logged); `gain_weight` goal option added to setup with 200–500 cal surplus math, gain-framing timeline card, and gain-specific scale expectations; Supplement Adherence Tracking — `supplement_logs` table (RLS), "Mark Taken" toggle + "Mark All" bulk button per day, adherence % chip (green/yellow/grey by consistency), 30-day tracking, reset in Settings
- **Phase 50 built:** Dietary Preferences Wired Downstream — `getDietaryWarnings(food, prefs)` keyword-based checker in nutrition page; amber warning chips on food search results + My Favorites list in AddFoodModal + SearchModal; meal plan search results also show warnings; Encyclopedia adds vegan/vegetarian "Nutrient Watch List" panel (6 risk nutrients for vegan, 3 for vegetarian) that always shows above Low Energy banner — not gated on log days
- **Phase 49 (in progress):** Life Hub navigation restructure + visual identity system — section color theming (Overview=purple, Goals=teal, Health=green, Nutrition=orange, Workouts=blue); sidebar rebuilt with colored section headers, section-aware active states, and new grouping (Supplements + Hydration now under Nutrition, Monthly Wrap now under Overview); Sprint 2: AI Food Intelligence (ai_food_intel_cache, FoodIntelCard, recency sorting, pinning, quick-repeat, personalized timing context via workoutCtx prop passed from NutritionPage → AddFoodModal/SearchModal/SavedFoodsTab → FoodIntelCard); HR Phase 0: health_heart_rate_intraday table, intraday bucketing in sync route, resting HR + HRV fetches, workout-hr-sync route, live polling during active workouts, sleep quality metrics computed on sync; Recovery Score upgraded: HRV 10-pt component (normalized scoring — 90 pts without smartwatch, 100 with; score always expressed as /100); Monthly Wrap + Daily Brief upgraded with watch data (resting HR trend, HRV, sleep avg, workout HR zones) + educational AI prompts that explain what each metric means

### Google Health Integration
- OAuth flow restricted to owner account only (`sethproper40@yahoo.com`) — 403 for all others
- Scopes: `googlehealth.activity_and_fitness.readonly`, `googlehealth.health_metrics_and_measurements.readonly`, `googlehealth.sleep.readonly`
- Token refresh handled automatically in `sync/route.js` — checks `expires_at`, refreshes via `oauth2.googleapis.com/token`
- API endpoint: `health.googleapis.com/v4/users/me/dataTypes/{type}/dataPoints` — `users/me` only, NOT `users/-`
- **Two-path sync**: GET reads Supabase cache (fast); POST fetches from Google and writes to cache
- **Incremental sync**: POST fetches only since `last_synced_at - 1 hour`; first sync = 30 days back
- **Auto-background-sync**: pages load cache instantly, then fire background POST if data >15 min stale

### Step Tracker (`/life-hub/health/steps`)
- Today / Yesterday / Week tabs + Refresh button
- Hourly view: 24-bar chart (Eastern time), goal progress bar (0–10k), summary cards (Total Steps, Peak Hour, Progress %)
- Week view: 7-day bar chart, Total / Daily Avg / Goal Days cards
- Hover tooltips: `position: fixed` overlay following cursor — no chart layout shift
- Peak hour green; past hours blue; future hours grey; goal = 10,000 steps/day

### Sleep Tracker (`/life-hub/health/sleep`)
- Summary cards: Total Sleep, Deep Sleep, REM, Light
- Stage breakdown proportional bar (Deep=accent-blue, REM=accent-purple, Light=success, Awake=warning)
- Full sleep timeline with proportional segments across total duration
- "No sleep data" state (😴) shown correctly when watch not worn

### AI Workout Plan Generator
- 7-step onboarding: experience, goals (multi-select), days per week, schedule (pick actual days), fitness check ("please try"), cardio preferences, equipment + limitations
- Cardio preferences: walk, jump_rope, bike, stair_climb, hiit, shadow_boxing, none (none is mutually exclusive)
- `generate-plan/route.js`: EXERCISE_LIST filtered by available equipment (has_pullup_bar, has_ab_roller flags); cardio suggestions only from user-selected options
- Plan stored as JSONB in `workout_plans.plan` — array of 7 day objects with day_of_week, exercises[], cardio
- Plan page sorts Mon–Sun; day reassignment via dropdown auto-swaps conflicts
- Add/remove exercises via picker modal with AI check-in (permanent vs one-time)
- Add/Change Cardio on rest day cards via picker from `exercises` table (body_part='cardio')

### Settings — Data & Reset
- Per-cert reset: clears `question_answers`, `topic_performance`, `test_sessions`, `paused_tests`, `flashcards`, `flashcard_progress` for that cert only
- All study data reset: same tables across all certs + `bookmarked_questions` + `flagged_questions`
- Workout plan reset: deletes all `workout_plans` rows — keeps the fitness profile intact
- Full workout reset: deletes `workout_plans` + `workout_profiles` — user returns to setup flow on next visit
- Goals profile reset: deletes `goals_profiles` row — user returns to goals setup on next visit; triggers re-gating of workouts/nutrition
- Workout log history reset: deletes `workout_logs` + `workout_log_sets` — PRs and session history gone
- All resets gated behind a confirmation modal (⚠️ warning, explicit "Yes, Reset" button); cannot be triggered by accident
- Success/error message shown inline after completion
- API route: `POST /api/reset` with `{ scope: 'cert'|'all_study'|'workout_plan'|'workout_profile'|'goals_profile'|'workout_logs', cert? }`
- **Pattern for new sections:** as new Life Hub features are built, add their reset row here with the same button style

### Exercise Library
- Sticky left muscle-group nav with counts; scrollable grouped sections; Cardio section at bottom
- Cards: image thumbnail (140px) or 🏋️ placeholder; click opens detail modal
- Detail modal: full-width image, muscle tags, numbered instructions, green "WHERE YOU SHOULD FEEL IT", red "DO NOT"
- 52 strength exercises (dumbbell + bodyweight) + 9 cardio exercises in Supabase `exercises` table; 18 added in Phase 52b await gif_url images
- Images stored in `public/exercises/` as static assets
- To add exercises: save image to `public/exercises/`, push, insert row into `exercises` table
- To add images to the 18 Phase 52b exercises (or any exercise with `gif_url = NULL`): save the image file to `public/exercises/`, push, then run this in the Supabase dashboard SQL editor:
  ```sql
  UPDATE exercises SET gif_url = '/exercises/your-filename.gif' WHERE id = 'the-exercise-id';
  ```
  Example: `UPDATE exercises SET gif_url = '/exercises/dead-bug.gif' WHERE id = 'core-bw-dead-bug';`
  The 18 IDs awaiting images: `arm-db-incline-curl`, `arm-db-zottman-curl`, `arm-db-preacher-curl`, `back-db-reverse-fly`, `back-bw-inverted-row`, `core-bw-crunch`, `core-db-side-bend`, `core-bw-leg-raise`, `core-bw-mountain-climber`, `core-bw-dead-bug`, `core-bw-hollow-hold`, `leg-db-goblet-squat`, `leg-db-step-up`, `leg-db-sumo-squat`, `leg-bw-hip-thrust`, `leg-bw-single-leg-dl`, `sho-db-rear-delt-fly`, `sho-db-push-press`

---

## Gotchas
- **Never hardcode a cert's domain list or weights — import from `src/data/examVersions.js`** (Phase 143). Each cert has versions (CCNA v1.1 + v2.0 default; Security+ SY0-701 + SY0-801 default; Network+ N10-009). DB topic/domain strings are never renamed: use `mapTopic`/`aggregateTopicRows` to fold any stored topic (old or new blueprint) into the selected version, `sourceTopics` when querying templates for a domain, and pass `version` to `/api/generate-questions`. Client pages get the user's choice from `useExamVersions()` (`src/lib/useExamVersions.js`). New templates should use the default version's domain keys + a `sub_objective` id from `examObjectives.js`. Note two domain names contain commas ("5.0 AI, and Network Operations and Management", "2.0 Threats, Vulnerabilities, and Attacks") — fine with supabase-js `.in()`, but never split domain keys on commas.
- **Any SECURITY DEFINER function that takes a user id must start with `perform public.assert_caller_is(<that id>);`** and have EXECUTE revoked from `public`/`anon` — SECURITY DEFINER bypasses RLS, so without the check any caller can write another user's rows. The helper allows `auth.uid()` or the `service_role` JWT (Edge Functions/admin routes) (Phase 142).
- **Never create accounts with client-side `supabase.auth.signUp`** — public signups are OFF in Supabase Auth; `/api/invite/signup` (admin createUser after claiming an invite code) is the only path (Phase 142).
- **Life Hub is parked behind `LIFE_HUB_ENABLED` (`src/lib/features.js`)** — off unless `NEXT_PUBLIC_LIFE_HUB_ENABLED=true` (Vercel env + redeploy). When off, `proxy.js` sends `/` and `/life-hub/*` to `/study-hub` and Settings hides Life Hub resets/notifications/Google Health. Nothing was deleted. New Life Hub-only UI outside `/life-hub` must also be gated on this flag (Phase 141).
- **Phone layout uses shared classes from `globals.css`, not per-page media queries** — inline styles can't hold `@media`, so tag the element: `m-stack` (grid → 1 col), `m-2col`/`m-2up` (2 col), `m-col` (flex row → column, buttons full width), `m-wrap`, `m-pad` (16px card padding), `m-tight`/`m-cards` (tables), `m-only`/`m-hide`, `m-fab-2`/`m-fab-panel` (secondary floating buttons above the chat bubble). A flex child holding wide content (exhibits, `<pre>`) needs `minWidth: 0` or it stretches the page sideways. Inline font sizes <12px are auto-floored to 12px on phones — don't fight it with !important (Phase 141).
- **Render question stems with `<QuestionText>`, not a bare `<p>{q.question}</p>`** — it keeps line breaks and turns ```fenced``` CLI output/scripts into monospace panels (Phase 141).
- **`proxy.js` redirects to `/login` when no `sb-*-auth-token` cookie exists** — any new public page (no login needed) must be added to `PUBLIC_PATHS` (Phase 141).
- **PWA files must stay in `PUBLIC_PATHS` in `src/proxy.js`** (`/manifest.json`, `/sw.js`, `/icons/`, `/offline`, `/.well-known/`) — Chrome fetches the manifest + icons without cookies, so gating them behind `hub_gate` silently breaks "Install app" (falls back to a browser-tab shortcut with the Chrome bar). Any new public static asset the browser fetches on its own (e.g. `assetlinks.json` for a Play Store wrapper) needs the same treatment (Phase 140).
- **A restrictive `require_aal2_if_enrolled` RLS policy sits on 45 personal-data tables** (Phase 133) — `using ((select auth.jwt()->>'aal') = 'aal2' or not public.has_verified_mfa())`. This is the real 2FA lock. Any NEW personal-data table with a `user_id` column must get this same policy in its migration, or a 2FA-enrolled-but-aal1 session could reach it. Excluded on purpose: `recovery_codes` (escape hatch), `api_rate_limits` (infra), `flashcards` (shared). Never DROP the `has_verified_mfa()` helper — the policies depend on it.
- **Authenticated reads carry an explicit `.eq('user_id', user.id)` as defense-in-depth** even though RLS scopes them — after the `question_templates` open-write gap, an explicit filter is the backstop if a policy is ever misconfigured. Cert pages, DomainTrend, flagged, progress all do this now.
- **Wrap user free text for AI prompts with `wrapUserInput()` from `src/lib/aiSafety.js`**, not a bare `<user_input>${x}</user_input>` — the helper strips `</user_input>` from the content so a user can't break out of the data envelope. Use `sanitizeForPrompt()` for untagged context fields the client echoes back. **All AI routes now use it** — never reintroduce a bare `<user_input>${x}</user_input>`.
- **Shared caches are read-only for clients; write them via `createAdminClient()` (service role) from `src/lib/supabaseAdmin.js`** — `food_cache`, `ai_food_intel_cache`, `nutrient_profiles`, `supplement_profiles` are locked (SELECT open, no client write policies). The generating route must write via the admin client or the cache silently won't populate. `exercises`/`stretches` are read-only reference tables (seed via migration/admin only).
- **Shared tables need owner-only write RLS, not just UI/API gating** — `question_templates` had `INSERT`/`UPDATE` policies of `true`, so any authenticated user could write the shared pool despite owner-only buttons. Writes are now `lower(auth.jwt()->>'email') = owner`. When a table is "owner-writes, everyone-reads," enforce it in RLS, not only in the client.
- **`AnswerArea` expects `options` as an ARRAY in A–D order and `correct` as a letter** — guide questions are stored as `{A..D}` objects and must go through `toAnswerQuestion()` (`src/data/guides/index.js`); passing an object crashes with "options.map is not a function". AnswerArea also shuffles matching/ordering with Math.random, so anything that server-renders it (guide drills) must load it with `next/dynamic` `ssr: false` (Phase 163).
- **`test_sessions.cert` CHECK allows ccna / network-plus / security-plus / mixed** — 'mixed' was missing until Phase 163, so Mixed-mode tests silently failed to save. `mode` is free text: practice / simulation / real / guide.
- **Render questions via `<AnswerArea>`, never a bespoke A–D options map** — only `AnswerArea` handles all 5 `question_type`s; a hand-rolled MC block silently breaks on multi/ordering/matching/cli (empty options, null correct). Study mode was fixed to use it.
- **`topic_performance` columns are `total_seen` / `total_correct`** (not `total_count`/`correct_count`). A wrong column name makes the PostgREST select error and return `null` data — the feature silently shows its empty state instead of throwing. Double-check column names against the schema when a section is "always empty."
- **`flashcard_progress` rows are NOT cert-scoped** — a per-deck count must filter by that deck's card ids (`cards.filter(c => progress[c.id]?.mastered)`), not aggregate all of `progress`.
- **Bucket answer/log dates by LOCAL day** (`new Date(ts).toLocaleDateString('en-CA')`), never `ts.slice(0,10)` (UTC) — streaks/daily charts must agree with `DailyStreak` and the rest of the app, which are local.
- **`question_templates.variable_sets` can be `null`** — always coerce to `[]` before `.length`/index (`fillTemplate` guards this). JSONB array columns are not guaranteed non-null.
- **`user_answer` (question_answers) is a `text` column** — array-valued answers (multi/ordering/matching/cli) must be `JSON.stringify`-ed before insert, or PostgREST rejects the whole batch. Same applies to any text column receiving a possibly-array value.
- **`setInterval`/`setTimeout` effects with `[]` deps capture stale closures** — if the callback needs current state or a current prop (e.g. a timer's `onExpire` that saves `answers`), route it through a ref updated each render, not the closure bound on first render.
- **A JSX reference to an out-of-scope identifier is NOT a build error** — it compiles fine and throws `ReferenceError` only at runtime when that component renders. When splitting a render into a separate top-level component, verify every variable it uses is either a prop, a module-level import, or a module const (this caused the Real Exam crash: `RealExam` referenced `TestPageInner`'s `templateBar`). Build passing ≠ page renders.

## Vercel Build Notes
- **`useSearchParams()` requires Suspense** in Next.js production builds — any page using it must wrap the component in `<Suspense>`. Pattern: rename default export to `XxxInner`, export `default function Xxx() { return <Suspense><XxxInner /></Suspense> }`. Fixed on: join, study-hub/test, life-hub/workouts/log, settings, life-hub/goals/setup.

## Important Decisions & Constraints (Don't Re-Litigate These)
| Decision | Reason |
|----------|---------|
| Template batch size locked at 5 | Higher counts caused Anthropic API JSON truncation and crashes |
| Inline styles only — no Tailwind | Chosen early in project; Tailwind was removed. Switching now would touch every file |
| `IOS_COMMANDS` exported from `commands/page.js` | Single source of truth — floating panel imports it instead of duplicating data |
| `lab_step_doc_${setId}_${labId}_${stepId}` localStorage key | Pattern must stay consistent across all lab files or saved docs will be orphaned |
| FloatingReferencePanel practice-mode only | Intentional — simulation and real exam should not have reference aids |
| Mixed cert mode saves as `cert = 'mixed'` | Does NOT pollute individual cert `topic_performance` — required for accurate per-cert tracking |
| 82.5% threshold line on Score Over Time chart | Mirrors typical passing score for all three certs |
| Spaced repetition multipliers (<40% → 2.5×, etc.) | Tuned values — don't adjust without testing impact on question distribution |
| Workout cardio only from user-selected options | User may not have jump rope, ability to walk, etc. — never suggest unavailable cardio |

---

## Token Efficiency Rules
1. **Never use a background agent to edit a single large file.** Background agents read repeatedly and conflict with main-thread edits.
2. **Batch large data edits — don't do one Edit per item.** Read each file once and edit in groups.
3. **Do not spawn a background agent and also work on the same files.** Causes "file modified since read" failures on every Edit call.
4. **Lab data files are large (~1300+ lines each).** Use `offset` and `limit` when reading. Only do a full read when you genuinely need the whole structure.
5. **At context compaction boundaries, large file contents are dropped.** Plan for a re-read after compaction.
6. **For new lab steps, always include a `document` array.** All four lab files have complete coverage — don't create a step without one.

---

## Cost Reference (Anthropic API)
- ~$0.003–$0.005 per question generated
- ~$0.015–$0.025 per template generated (larger prompt)
- 161 active templates were generated via the API (≈ ~$3–4); a further 328 easy/medium templates (Phases 144–159) were written in Claude Code sessions with no API cost
- Active pool after Phase 159: 494 templates (CCNA 164 incl. 18 live CLI, Network+ 164, Security+ 166); every v2.0 / N10-009 / SY0-801 domain now has easy, medium, and hard items

---

## Common Commands
```bash
# Pull latest changes
git push origin HEAD:main

# Start dev server
npm run dev

# Stop dev server
Ctrl+C
```
