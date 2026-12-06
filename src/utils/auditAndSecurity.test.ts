import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ACADEMY_COURSES, ACADEMY_LESSONS } from '../data/academyData';
import {
  validateRegistrationInput,
  canViewProfile,
  canEditProfile,
  filterPublicProfiles,
  calculateQuizScore,
} from './authValidation';
import { parseAppLocation } from './appRouting';
import { evaluateSupabaseConfig, DEFAULT_ORION_SUPABASE_URL } from './supabaseClient';
import { dbProfileToUserProfile, isRealSupabaseUserId, localizeAuthErrorSk } from './supabaseAuthService';
import { mergeAcademyProgress, computeNextQuizResult } from './academySyncService';
import { buildSafeAvatarObjectPath, extractProfileAvatarPath } from './supabaseStorageService';

test('Orion Academy: contains exactly 10 courses with unique numeric IDs 1..10', () => {
  assert.equal(ACADEMY_COURSES.length, 10, 'Must have exactly 10 courses');
  const courseIds = ACADEMY_COURSES.map((c) => c.id);
  assert.deepEqual(courseIds, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  ACADEMY_COURSES.forEach((course) => {
    assert.ok(course.title.sk.length > 3, `Course ${course.id} must have Slovak title`);
    assert.ok(course.title.en.length > 3, `Course ${course.id} must have English title`);
    assert.ok(['začiatočník', 'pokročilý', 'expert'].includes(course.difficulty), `Course ${course.id} has valid difficulty`);
    assert.equal(course.lessonsCount, 10, `Course ${course.id} specifies 10 lessons`);
    assert.ok(course.icon.length > 0, `Course ${course.id} has icon`);
  });
});

test('Orion Academy: contains exactly 100 lessons, 10 per course, with valid structured content and quizzes', () => {
  assert.equal(ACADEMY_LESSONS.length, 100, 'Must have exactly 100 lessons');

  const lessonIds = ACADEMY_LESSONS.map((l) => l.id);
  const uniqueIds = new Set(lessonIds);
  assert.equal(uniqueIds.size, 100, 'All 100 lesson IDs must be unique');
  assert.equal(lessonIds[0], 1);
  assert.equal(lessonIds[99], 100);

  // Group by courseId
  const courseCounts: Record<number, number> = {};
  ACADEMY_LESSONS.forEach((lesson) => {
    courseCounts[lesson.courseId] = (courseCounts[lesson.courseId] || 0) + 1;

    assert.ok(lesson.title.sk.trim().length > 3, `Lesson ${lesson.id} has non-empty SK title`);
    assert.ok(lesson.title.en.trim().length > 3, `Lesson ${lesson.id} has non-empty EN title`);
    assert.ok(lesson.intro.sk.trim().length > 10, `Lesson ${lesson.id} has informative intro`);
    assert.ok(lesson.content.sk.trim().length > 20, `Lesson ${lesson.id} has scientific content`);
    assert.ok(lesson.objectives.length >= 2, `Lesson ${lesson.id} has at least 2 objectives`);
    assert.ok(lesson.terms.length >= 1, `Lesson ${lesson.id} defines key scientific terms`);
    assert.ok(lesson.facts.length >= 1, `Lesson ${lesson.id} provides scientific fact`);
    assert.ok(lesson.practicalTask.sk.length > 10, `Lesson ${lesson.id} provides practical task`);
    assert.ok(lesson.summary.sk.length > 10, `Lesson ${lesson.id} provides summary`);

    // Quiz validation
    assert.ok(lesson.quiz.length >= 1, `Lesson ${lesson.id} has quiz question`);
    lesson.quiz.forEach((q, qIndex) => {
      assert.ok(q.question.sk.length > 5, `Lesson ${lesson.id} Q${qIndex} has question text`);
      assert.equal(q.options.length, 4, `Lesson ${lesson.id} Q${qIndex} has 4 options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4, `Lesson ${lesson.id} Q${qIndex} has valid correctIndex`);
      assert.ok(q.explanation.sk.length > 5, `Lesson ${lesson.id} Q${qIndex} has explanation`);
    });
  });

  // Verify exactly 10 lessons for each course 1..10
  for (let c = 1; c <= 10; c++) {
    assert.equal(courseCounts[c], 10, `Course ${c} must contain exactly 10 lessons`);
  }
});

test('Orion ID: validates registration form strictly and returns localized errors', () => {
  const validResult = validateRegistrationInput({
    email: 'pozorovatel@observatorium.sk',
    password: 'SuperSecret123',
    confirmPassword: 'SuperSecret123',
    username: 'arnutovce_astro',
    termsAccepted: true,
  });
  assert.equal(validResult.valid, true);
  assert.equal(Object.keys(validResult.errors).length, 0);

  const badEmail = validateRegistrationInput({
    email: 'neplatny-email',
    password: 'SuperSecret123',
    confirmPassword: 'SuperSecret123',
    username: 'astro_test',
    termsAccepted: true,
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);

  const shortPass = validateRegistrationInput({
    email: 'test@orion.sk',
    password: 'short',
    confirmPassword: 'short',
    username: 'astro_test',
    termsAccepted: true,
  });
  assert.equal(shortPass.valid, false);
  assert.ok(shortPass.errors.password);

  const noNumPass = validateRegistrationInput({
    email: 'test@orion.sk',
    password: 'OnlyLettersPassword',
    confirmPassword: 'OnlyLettersPassword',
    username: 'astro_test',
    termsAccepted: true,
  });
  assert.equal(noNumPass.valid, false);
  assert.ok(noNumPass.errors.password);

  const mismatchPass = validateRegistrationInput({
    email: 'test@orion.sk',
    password: 'Password123',
    confirmPassword: 'Password456',
    username: 'astro_test',
    termsAccepted: true,
  });
  assert.equal(mismatchPass.valid, false);
  assert.ok(mismatchPass.errors.confirmPassword);

  const noTerms = validateRegistrationInput({
    email: 'test@orion.sk',
    password: 'Password123',
    confirmPassword: 'Password123',
    username: 'astro_test',
    termsAccepted: false,
  });
  assert.equal(noTerms.valid, false);
  assert.ok(noTerms.errors.terms);

  const badUsername = validateRegistrationInput({
    email: 'test@orion.sk',
    password: 'Password123',
    confirmPassword: 'Password123',
    username: 'ab',
    termsAccepted: true,
  });
  assert.equal(badUsername.valid, false);
  assert.ok(badUsername.errors.username);
});

test('Orion ID & Profiles: enforces profile visibility and editing authorization', () => {
  const publicUser = { id: 'u-1', username: 'starlight', isPublic: true };
  const privateUser = { id: 'u-2', username: 'shadow_sky', isPublic: false };
  const currentUserA = { id: 'u-1', username: 'starlight' };
  const currentUserB = { id: 'u-3', username: 'meteor_man' };

  assert.equal(canViewProfile(publicUser, null), true, 'Guest can view public profile');
  assert.equal(canViewProfile(publicUser, currentUserB), true, 'User B can view public profile');

  assert.equal(canViewProfile(privateUser, null), false, 'Guest cannot view private profile');
  assert.equal(canViewProfile(privateUser, currentUserB), false, 'User B cannot view private profile of User A');
  assert.equal(canViewProfile(privateUser, { username: 'shadow_sky' }), true, 'Owner can view own private profile');

  assert.equal(canEditProfile(publicUser, currentUserA), true, 'Owner can edit profile');
  assert.equal(canEditProfile(publicUser, currentUserB), false, 'Other user cannot edit profile');
  assert.equal(canEditProfile(publicUser, null), false, 'Guest cannot edit profile');

  const directory = [
    { username: 'user1', isPublic: true },
    { username: 'user2', isPublic: false },
    { username: 'user3', isPublic: true },
  ];
  const publicOnly = filterPublicProfiles(directory);
  assert.equal(publicOnly.length, 2);
  assert.deepEqual(publicOnly.map((u) => u.username), ['user1', 'user3']);
});

test('Orion Academy Quiz Evaluator: calculates scores and pass/fail thresholds', () => {
  const correct = [0, 2, 1, 3];

  const perfect = calculateQuizScore({ 0: 0, 1: 2, 2: 1, 3: 3 }, correct);
  assert.equal(perfect.scorePct, 100);
  assert.equal(perfect.correctCount, 4);
  assert.equal(perfect.passed, true);

  const passed75 = calculateQuizScore({ 0: 0, 1: 2, 2: 1, 3: 0 }, correct);
  assert.equal(passed75.scorePct, 75);
  assert.equal(passed75.passed, true);

  const failed50 = calculateQuizScore({ 0: 0, 1: 2, 2: 0, 3: 0 }, correct);
  assert.equal(failed50.scorePct, 50);
  assert.equal(failed50.passed, false);

  const zero = calculateQuizScore({ 0: 1, 1: 1, 2: 2, 3: 0 }, correct);
  assert.equal(zero.scorePct, 0);
  assert.equal(zero.passed, false);
});

test('App Routing: parses hash routes, subpaths, password recovery, and GitHub Pages 404 redirects', () => {
  assert.deepEqual(parseAppLocation('#orion-academy'), { page: 'orion-academy' });
  assert.deepEqual(parseAppLocation('#domov'), { page: 'domov' });

  assert.deepEqual(parseAppLocation('#profil/starlight_zk'), { page: 'profil', username: 'starlight_zk' });
  assert.deepEqual(parseAppLocation('#lekcia/15'), { page: 'lesson-detail', lessonId: 15 });
  assert.deepEqual(parseAppLocation('#lesson/7'), { page: 'lesson-detail', lessonId: 7 });

  assert.deepEqual(parseAppLocation('#orion-id'), { page: 'komunita-profilov' });
  assert.deepEqual(parseAppLocation('#/orion-id?mode=forgot'), { page: 'komunita-profilov' });
  assert.deepEqual(parseAppLocation('#/orion-id/recovery'), { page: 'komunita-profilov' });
  assert.deepEqual(parseAppLocation('#access_token=abc123&type=recovery'), { page: 'profil' });
  assert.deepEqual(parseAppLocation('#access_token=abc123&type=signup'), { page: 'profil' });
  assert.deepEqual(parseAppLocation('#register'), { page: 'komunita-profilov' });
  assert.deepEqual(parseAppLocation('#rezervacie'), { page: 'kontakt' });

  assert.deepEqual(parseAppLocation('', '', '?p=/profil/novak'), { page: 'profil', username: 'novak' });
  assert.deepEqual(parseAppLocation('', '', '?p=/orion-academy'), { page: 'orion-academy' });
  assert.deepEqual(parseAppLocation('', '', '?p=/lekcia/25'), { page: 'lesson-detail', lessonId: 25 });

  assert.deepEqual(parseAppLocation('#neznama-cesta-404'), { page: 'domov' });

  const expiredRecovery = parseAppLocation('#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired');
  assert.equal(expiredRecovery.page, 'profil');
});

test('Stage 3 Supabase Config: accepts sb_publishable_ key, blocks sb_secret_ key, and validates Orion project', () => {
  const pubOk = evaluateSupabaseConfig(DEFAULT_ORION_SUPABASE_URL, 'sb_publishable_example_public_key_123');
  assert.equal(pubOk.configured, true);
  assert.equal(pubOk.keyType, 'publishable');
  assert.equal(pubOk.projectRef, 'yfekbzitudruubcgeaiw');
  assert.equal(pubOk.isBlockedSecret, false);

  const secretBlocked = evaluateSupabaseConfig(DEFAULT_ORION_SUPABASE_URL, 'sb_secret_dangerous_key_999');
  assert.equal(secretBlocked.configured, false);
  assert.equal(secretBlocked.isBlockedSecret, true);

  const missingKey = evaluateSupabaseConfig(DEFAULT_ORION_SUPABASE_URL, '');
  assert.equal(missingKey.configured, false);
});

test('Stage 3 Profile Mapping, Localized Errors & Sandbox Isolation: fail-closed privacy and UUID guard', () => {
  const mapped = dbProfileToUserProfile({
    id: '550e8400-e29b-41d4-a716-446655440000',
    handle: 'spis_astronom',
    display_name: 'Ján Kováč',
    bio: 'Pozorovateľ zo Spiša',
    equipment: 'Bresser Spica 130/650',
    preferred_units: 'imperial',
    is_public: true,
    created_at: '2026-12-05T10:00:00Z',
  });
  assert.equal(mapped.username, 'spis_astronom');
  assert.equal(mapped.displayName, 'Ján Kováč');
  assert.equal(mapped.equipment, 'Bresser Spica 130/650');
  assert.equal(mapped.preferredUnits, 'imperial');
  assert.equal(mapped.isPublic, true);

  const defaultPrivate = dbProfileToUserProfile({
    id: '550e8400-e29b-41d4-a716-446655440001',
    handle: 'tajny',
  });
  assert.equal(defaultPrivate.isPublic, false, 'Omitted is_public must fail closed to false');
  assert.equal(defaultPrivate.preferredUnits, 'metric');

  const adminMapped = dbProfileToUserProfile({
    id: '550e8400-e29b-41d4-a716-446655440002',
    handle: 'orion_arnutovce',
    display_name: 'Observatórium Orion Arnutovce',
    role: 'admin',
    is_public: true,
  });
  assert.equal(adminMapped.role, 'admin');
  assert.equal(defaultPrivate.role, 'member', 'Omitted role must fail closed to member');

  const adminSql = fs.readFileSync(
    path.resolve(process.cwd(), 'supabase/migrations/008_admin_observatorium_orion_arnutovce.sql'),
    'utf8'
  );
  assert.ok(adminSql.includes("email_confirmed_at IS NOT NULL"), 'Admin migration must require confirmed email');
  assert.ok(adminSql.includes("'Observatórium Orion Arnutovce'"));
  assert.equal(/password|encrypted_password/i.test(adminSql), false, 'Migration 008 must never hardcode passwords');

  assert.equal(isRealSupabaseUserId('550e8400-e29b-41d4-a716-446655440000'), true);
  assert.equal(isRealSupabaseUserId('sandbox-1733400000'), false);
  assert.equal(isRealSupabaseUserId('guest'), false);

  assert.match(localizeAuthErrorSk('Invalid login credentials'), /Nesprávna e-mailová adresa/);
  assert.match(localizeAuthErrorSk('Email not confirmed'), /nebola potvrdená/);
  assert.match(localizeAuthErrorSk('otp_expired'), /vypršala/);
  assert.match(localizeAuthErrorSk('duplicate key value violates unique constraint "profiles_handle_key"'), /prezývka/);
});

test('Stage 3 Academy Sync Merge & Avatar Paths: merges progress without data loss and blocks traversal', () => {
  const local = {
    completedLessonIds: [1, 2],
    quizScores: { 1: 80, 2: 90, 3: 50 },
  };
  const remote = {
    completedLessonIds: [2, 4],
    quizScores: { 2: 75, 3: 60, 4: 100 },
  };
  const merged = mergeAcademyProgress(local, remote);
  assert.deepEqual(merged.completedLessonIds, [1, 2, 4]);
  assert.equal(merged.quizScores[1], 80);
  assert.equal(merged.quizScores[2], 90);
  assert.equal(merged.quizScores[3], 60);
  assert.equal(merged.quizScores[4], 100);

  const uid = '550e8400-e29b-41d4-a716-446655440000';
  const objPath = buildSafeAvatarObjectPath(uid, 'image/webp');
  assert.ok(objPath.startsWith(`${uid}/avatar-`));
  assert.ok(objPath.endsWith('.webp'));
  assert.equal(
    extractProfileAvatarPath(`https://yfekbzitudruubcgeaiw.supabase.co/storage/v1/object/authenticated/profile-avatars/${objPath}`),
    objPath
  );
  assert.equal(
    extractProfileAvatarPath('https://yfekbzitudruubcgeaiw.supabase.co/storage/v1/object/authenticated/profile-avatars/../../etc/passwd'),
    null
  );
  assert.equal(extractProfileAvatarPath('../secret.png'), null);
  assert.equal(extractProfileAvatarPath('..%2F..%2Fsecret.png'), null);
  assert.equal(extractProfileAvatarPath('uid\\..\\secret.png'), null);
});

test('Orion Academy Monotonic Quiz Guard: preserves best_score, 70% completion threshold, bounds 0..100, and original completed_at', () => {
  const belowThreshold = computeNextQuizResult({
    scorePct: 69,
    nowIso: '2026-12-06T10:00:00Z',
  });
  assert.equal(belowThreshold.bestScore, 69);
  assert.equal(belowThreshold.isCompleted, false);
  assert.equal(belowThreshold.completedAt, null);

  const exactPass = computeNextQuizResult({
    scorePct: 70,
    nowIso: '2026-12-06T10:05:00Z',
  });
  assert.equal(exactPass.bestScore, 70);
  assert.equal(exactPass.isCompleted, true);
  assert.equal(exactPass.completedAt, '2026-12-06T10:05:00Z');

  // Retake on second device scores 50 when remote already had 95 and earlier completed_at
  const lowerRetake = computeNextQuizResult({
    scorePct: 50,
    localBest: 0,
    localCompleted: false,
    remoteBest: 95,
    remoteCompleted: true,
    remoteCompletedAt: '2026-12-01T18:30:00Z',
    nowIso: '2026-12-06T10:10:00Z',
  });
  assert.equal(lowerRetake.bestScore, 95);
  assert.equal(lowerRetake.isCompleted, true);
  assert.equal(lowerRetake.completedAt, '2026-12-01T18:30:00Z');

  // Higher score improves bestScore while preserving original completedAt
  const higherRetake = computeNextQuizResult({
    scorePct: 100,
    localBest: 80,
    localCompleted: true,
    remoteBest: 80,
    remoteCompleted: true,
    remoteCompletedAt: '2026-12-01T18:30:00Z',
    nowIso: '2026-12-06T10:15:00Z',
  });
  assert.equal(higherRetake.bestScore, 100);
  assert.equal(higherRetake.isCompleted, true);
  assert.equal(higherRetake.completedAt, '2026-12-01T18:30:00Z');

  // Bounds 0..100 clamping
  assert.equal(computeNextQuizResult({ scorePct: -25 }).bestScore, 0);
  assert.equal(computeNextQuizResult({ scorePct: 145 }).bestScore, 100);
});

test('Migration 004 Security Audit: private.is_profile_public, public_profiles_catalog, monotonic trigger, and Storage RLS', () => {
  const sql = fs.readFileSync(
    path.resolve(process.cwd(), 'supabase/migrations/004_orion_academy_and_profiles_rls.sql'),
    'utf8'
  );
  const sqlNoComments = sql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.equal(/DROP\s+TABLE/i.test(sqlNoComments), false, 'Migration 004 must never drop existing tables');
  assert.equal(/DROP\s+TRIGGER[^\n]*on_orion_auth_user_created/i.test(sqlNoComments), false, 'Migration 004 must preserve on_orion_auth_user_created');
  assert.equal(/SELECT\s+\*\s+FROM\s+public\.profiles/i.test(sqlNoComments), false, 'Public catalog must never use SELECT *');
  assert.ok(sqlNoComments.includes('CREATE SCHEMA IF NOT EXISTS private'));
  assert.ok(sqlNoComments.includes('DROP FUNCTION IF EXISTS public.is_profile_public(text)'));
  assert.ok(sqlNoComments.includes('CREATE OR REPLACE FUNCTION private.is_profile_public(target_user_id text)'));
  assert.ok(sqlNoComments.includes('REVOKE ALL ON FUNCTION private.is_profile_public(text) FROM PUBLIC'));
  assert.ok(sqlNoComments.includes('GRANT EXECUTE ON FUNCTION private.is_profile_public(text) TO anon, authenticated'));
  assert.ok(sqlNoComments.includes('SET search_path = pg_catalog, public'), 'All functions in migration 004 must lock search_path');
  assert.ok(sqlNoComments.includes('ADD COLUMN IF NOT EXISTS equipment text'), 'Migration 004 must ensure equipment column exists on profiles');
  assert.ok(sqlNoComments.includes('REVOKE ALL ON public.profiles FROM PUBLIC, anon'));
  assert.ok(sqlNoComments.includes('REVOKE UPDATE (role) ON public.profiles FROM PUBLIC, anon, authenticated'));
  assert.ok(sqlNoComments.includes('DROP POLICY IF EXISTS "profiles_select_public_or_own" ON public.profiles'));
  assert.ok(sqlNoComments.includes('USING (auth.uid() = id)'));
  assert.ok(sqlNoComments.includes('CREATE OR REPLACE VIEW public.public_profiles_catalog'));
  assert.ok(sqlNoComments.includes('security_barrier = true'), 'Public catalog view must enable security_barrier');
  assert.equal(/security_invoker\s*=\s*true/i.test(sqlNoComments), false, 'Catalog must not enable security_invoker because anon lacks table access');
  assert.ok(sqlNoComments.includes('GRANT SELECT ON public.public_profiles_catalog TO anon, authenticated'));
  assert.ok(sqlNoComments.includes('public.academy_progress_guard_monotonic()'));
  assert.ok(sqlNoComments.includes('ALTER TABLE public.academy_progress ENABLE ROW LEVEL SECURITY'));
  assert.ok(sqlNoComments.includes('REVOKE ALL ON public.academy_progress FROM anon'));
  assert.ok(sqlNoComments.includes('USING (auth.uid() = user_id)'));
  assert.ok(sqlNoComments.includes('WITH CHECK (auth.uid() = user_id)'));
  assert.ok(sqlNoComments.includes('private.is_profile_public((storage.foldername(name))[1])'));
  assert.ok(sqlNoComments.includes('pg_catalog.array_length(storage.foldername(name), 1) = 1'));
  assert.ok(sqlNoComments.includes("pg_catalog.strpos(name, '..') = 0"));
  assert.ok(sqlNoComments.includes('auth.uid() IS NOT NULL'));
  assert.ok(sqlNoComments.includes("'profile-avatars'"));
  assert.ok(sqlNoComments.includes('2097152'));
});

test('Auth Error Localization & Expired Session Security: Slovak user-friendly messages without internal leaks', () => {
  assert.match(localizeAuthErrorSk('Invalid login credentials'), /Nesprávna e-mailová adresa alebo heslo/);
  assert.match(localizeAuthErrorSk('otp_expired'), /vypršala/);
  assert.match(localizeAuthErrorSk('duplicate key value violates unique constraint profiles_handle_key'), /prezývka/);
  assert.match(localizeAuthErrorSk('Auth session missing!'), /vypršala/);
  assert.match(localizeAuthErrorSk('PGRST116 0 rows'), /nenašiel/);
  assert.match(localizeAuthErrorSk('Failed to fetch'), /internetové pripojenie/);
});

test('GitHub Actions deploy.yml Audit: enforces audit, tests, fail-fast Supabase key check, and zero secrets in dist', () => {
  const workflow = fs.readFileSync(
    path.resolve(process.cwd(), '.github/workflows/deploy.yml'),
    'utf8'
  );
  assert.ok(workflow.includes('bun audit'));
  assert.ok(workflow.includes('npx tsc --noEmit'));
  assert.ok(workflow.includes('npm test'));
  assert.ok(workflow.includes('npm run build'));
  assert.ok(workflow.includes('if [ -z "$VITE_SUPABASE_PUBLISHABLE_KEY" ]; then'));
  assert.ok(workflow.includes('exit 1'));
  assert.ok(workflow.includes('sb_secret_'));
  assert.ok(workflow.includes('service_role'));
  assert.ok(workflow.includes('yfekbzitudruubcgeaiw.supabase.co'));
});




