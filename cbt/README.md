# Phase 2 examination engine

Run engine.sql once as the database owner against the existing Phase 1 Supabase schema after review. It expects an empty cbt_attempts table (verified during development). If attempts have since been created, pause and backfill their historical marking rules before enforcing NOT NULL. Keep cbt_private outside exposed schemas. No service key, scheduler or new service is required.

Use an authenticated supabase-js client with a permanent account.

```js
import { openExam } from './session.mjs'
const exam = await openExam(db, testId, update => {
  if (update.error) console.error(update.error) // show save failure, reload if update.reload
})
// Check exam.state.submitted before displaying exam.state.items.
// Sanitize authored HTML and validate image URLs before rendering.
exam.answer(position, ['a', 'c']) // or decimal string, boolean, null to clear
const result = await exam.submit()
exam.close()
```

Opening a test resumes its unfinished attempt. Display remaining() in milliseconds. Saves are debounced 200 ms and submitted changes are flushed atomically. Only acknowledged responses survive disconnection. Wait for saves before navigating away. A stale revision requires reopening. After expiry only previously saved responses count. The next sync (heartbeat, submission or reopen) records the final score even if the browser was closed. No background job updates dormant rows. Reopen again to begin a permitted retake.

Publication and validity gate new starts. Existing attempts retain their original deadline capped at valid_until. All permanent signed-in accounts can start published tests within the window. Mixed quotas round to the nearest whole question and shortages roll back. Empty filters match all. The live public_pool view classifies published CMS questions. Public practice answers remain public by design. Use active exclusive_questions for confidential material. Keep solutions out of prompts and options.

MSQ compares exact sets (A–D or 1–4), NAT compares exact signed decimals, TF accepts true/false. Blank responses score zero. Only aggregate results are returned.

Run the isolated PostgreSQL fixture from the repository root with
`npm install --no-save --package-lock=false @electric-sql/pglite@0.6.4 && node cbt/test.mjs`.
It substitutes auth and the Phase 1 schema, including a representative public pool row. It does not test hosted PostgREST or multi-connection contention.

## Chapter practice

Apply practice.sql after engine.sql. A null test_id denotes a student-built paper.
Public chapter counts use the same solved view as selection. A matching legacy
solution, CMS solution text or solution image is required. Use 1–200 questions
and at least one per chosen chapter. Default practice timing is three
minutes per question, adjustable before starting. One unfinished custom paper per student can be resumed. Review marks
and navigation persist within the browser tab. Responses persist in Supabase.
The review RPC returns only the owner's submitted public practice snapshots.

verify-practice.sql exercises selection and review inside a rolled-back transaction
with the current academy chapter names. Run with a privileged test connection.

## Format-specific marks and analysis

Apply scoring.sql after practice.sql. This supersedes the one-point example above
and the test-wide marking fields for new papers. MSQ (including MCQ) and TF earn
+4 or −0.5, NAT earns +2 or zero, and skips earn zero. In-progress papers without
item rules keep their previous marks. Owner-only post-submission analysis ranks
chapters by correct / total. Accuracy excludes skips. PDF export uses browser
printing and contains only public question content, with the answer key and worked solutions after solutions.sql is applied.

## Admin studio

Apply studio.sql after solutions.sql. Admin links use the existing Admin session.
The RPC verifies cms_private.cms_is_admin() on every call. Active exclusive
questions can enter papers, while private solutions stay in the question bank.
A draw samples the current search results when building the test. Paper references
and order are fixed at save time. Question edits affect future attempts only.
If a question is removed, deactivated or changes format, update the paper before
students start it. Existing attempts retain their question and marking snapshots.
Publishing lists a paper for all signed-in students, with the configured validity
window, attempts and fixed duration. Saving as draft unpublishes a live paper.
Student practice durations accept 1–600 minutes before starting.

Run test.mjs with PGlite for the isolated mixed-paper and scoring tests. The
rollback script verify-practice.sql additionally checks student denial and timing.

## Student sign-in

Keep email confirmation enabled. In Supabase Auth URL Configuration, allow
https://deep-maths-academy.github.io/cbt/ for signup and recovery links.
Email delivery and provider quotas are independent of the website. Check Auth
logs for over_email_send_rate_limit before requesting more confirmation emails.
Student sessions use dma-student, separate from the Admin session.

Run python tests/student-login.py http://localhost:8090/cbt/ from this directory
against a local site server with Python Playwright and Chromium installed.
The test intercepts authentication and data requests, including password reset.
