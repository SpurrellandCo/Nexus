#!/usr/bin/env node
// What one piece would post to TikTok and Instagram, read from its records: the status file (`status.md`), the posting kit
// (`.quickvid/publish.md`) and the script (`.quickvid/script.md`, for TikTok's call-to-action rule), plus what the Content
// Board app's own posting has already done (its delivery log). Read-only, except `--stage <dir>`, which copies each account's
// video and cover into that folder as `<account id>-<file name>` (a local copy uploads faster than a network share) and writes
// each caption to `<account id>-caption.txt`.
//
//   node kit.mjs "<piece folder>" [--platform tiktok|instagram ...] [--accounts <file>] [--deliveries <file>] [--stage <dir>] [--now <ISO>]
//
// Prints JSON. Any entry in an account's `problems` (or the piece's) means: don't post that account until the user has seen it.
// Exit 0 = read, 1 = the piece can't be read (the reason is printed), 2 = bad arguments.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const lib = path.resolve(here, '../../content-backlog/scripts/lib');
const { parseStatusFile, isPieceRelPath } = await import(path.join(lib, 'status-file.mjs'));
const { fold } = await import(path.join(lib, 'status-file-text.mjs'));
const { parsePublishMd, sectionsByAccount } = await import(path.join(lib, 'publish-md.mjs'));
const { parseScheduledValue, isPost, isSkipped } = await import(path.join(lib, 'posted.mjs'));
const { tiktokFlags, isTikTokCut } = await import(path.join(lib, 'tiktok-check.mjs'));
const { localDate } = await import(path.join(lib, 'dates.mjs'));

const PLATFORMS = ['tiktok', 'instagram'];
const MINUTE_MS = 60_000;
const DAY_MS = 24 * 60 * MINUTE_MS;
// How far ahead each platform's own scheduler takes a post. TikTok's is from its help pages; Instagram's (Meta Business Suite)
// is from third-party guides until a real run confirms it (references/instagram-guide.md). The upload itself takes a few
// minutes, so the shortest lead adds a margin.
const WINDOWS = Object.freeze({
  tiktok: { minMs: 15 * MINUTE_MS, maxMs: 10 * DAY_MS, margin: 10 * MINUTE_MS },
  instagram: { minMs: 20 * MINUTE_MS, maxMs: 29 * DAY_MS, margin: 10 * MINUTE_MS },
});
// A date-only plan is due at the brand's posting time, else this (the same rule as Content Board's slot-time.js).
const DEFAULT_DATE_ONLY_TIME = '09:00';
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
const UPLOAD_TOOL_LIMIT = 10 * 1024 * 1024;
// Content Board delivery states that say nothing went out. `in-drafts` (a TikTok draft) is reported separately; every other
// state, including one this script doesn't know, means it went out or may have.
const CLEAR_DELIVERY = new Set(['failed', 'failed-before-send']);
const DRAFT_DELIVERY = 'in-drafts';
const LABEL = /^\s*(?:\*\*)?(video|cover text|cover|caption|title|description|tags|pinned comment|note|sound)(\s*\([^)\n]*\))?:(?:\*\*)?[ \t]*(.*)$/i;
const SPAN = /`([^`\n]+)`/;
const LIMIT_IN_LABEL = /\/\s*(\d{2,5})/;
const COUNT_IN_LABEL = /\(\s*(\d{1,5})\s*\//;

function fail(message, code = 1) {
  process.stderr.write(`${message}\n`);
  process.exit(code);
}

function parseArgs(argv) {
  const out = { piece: null, platforms: [], accounts: path.join(os.homedir(), '.nexus-local', 'accounts.json'), deliveries: null, stage: null, now: Date.now() };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = () => { if (i + 1 >= argv.length) fail(`${arg} needs a value`, 2); i += 1; return argv[i]; };
    if (arg === '--platform') out.platforms.push(next().toLowerCase());
    else if (arg === '--accounts') out.accounts = next();
    else if (arg === '--deliveries') out.deliveries = next();
    else if (arg === '--stage') out.stage = next();
    else if (arg === '--now') { const t = Date.parse(next()); if (Number.isNaN(t)) fail('--now is not a date', 2); out.now = t; }
    else if (arg.startsWith('--')) fail(`unknown option ${arg}`, 2);
    else if (out.piece === null) out.piece = path.resolve(arg);
    else fail('one piece folder at a time', 2);
  }
  if (!out.piece) fail('usage: kit.mjs "<piece folder>" [--platform tiktok|instagram] [--accounts <file>] [--deliveries <file>] [--stage <dir>] [--now <ISO>]', 2);
  for (const p of out.platforms) if (!PLATFORMS.includes(p)) fail(`--platform takes ${PLATFORMS.join(' or ')}`, 2);
  if (out.platforms.length === 0) out.platforms = [...PLATFORMS];
  return out;
}

const readText = (file) => { try { return fs.readFileSync(file, 'utf8'); } catch { return null; } };

/** A JSON file: `{ ok: true, value }`, or why not (`missing` or `unreadable`). */
function readJson(file) {
  const text = readText(file);
  if (text === null) return { ok: false, why: fs.existsSync(file) ? 'unreadable' : 'missing' };
  try { return { ok: true, value: JSON.parse(text) }; } catch { return { ok: false, why: 'unreadable' }; }
}

/** The labelled fields of one `## <place>` section: each runs from its label to the next label (multi-line captions keep their breaks). */
function fieldsOf(body) {
  const fields = Object.create(null);
  let current = null;
  for (const line of body.split(/\r\n|\n|\r/)) {
    const m = LABEL.exec(line);
    if (m) {
      current = m[1].toLowerCase();
      if (!(current in fields)) fields[current] = { label: `${m[1]}${m[2] ?? ''}`, lines: [m[3]] };
      else current = null; // a repeated label: keep the first
    } else if (current) fields[current].lines.push(line);
  }
  const out = Object.create(null);
  for (const [key, { label, lines }] of Object.entries(fields)) {
    while (lines.length && lines[0].trim() === '') lines.shift();
    while (lines.length && lines[lines.length - 1].trim() === '') lines.pop();
    out[key] = { label, text: lines.join('\n') };
  }
  return out;
}

const spanOf = (text) => SPAN.exec(text ?? '')?.[1] ?? null;
const realOrNull = (p) => { try { return fs.realpathSync(p); } catch { return null; } };

/** A file the records name, only ever inside the piece folder (a `..` or an absolute path is refused, links included). */
function fileFacts(pieceDir, rel) {
  if (!rel) return null;
  if (!isPieceRelPath(rel)) return { rel, path: null, exists: false, bytes: 0, outside: true };
  const full = path.resolve(pieceDir, rel);
  const realPiece = realOrNull(pieceDir);
  const realFull = realOrNull(full);
  if (realFull && realPiece && !realFull.startsWith(realPiece + path.sep)) return { rel, path: null, exists: false, bytes: 0, outside: true };
  try {
    const st = fs.statSync(full);
    return { rel, path: full, exists: st.isFile(), bytes: st.size, overUploadToolLimit: st.size > UPLOAD_TOOL_LIMIT };
  } catch {
    return { rel, path: full, exists: false, bytes: 0, overUploadToolLimit: false };
  }
}

function fileProblems(what, f) {
  if (!f) return [`no ${what} is named`];
  if (f.outside) return [`the ${what} path ${f.rel} points outside the piece folder`];
  if (!f.exists) return [`the ${what} ${f.rel} isn't there`];
  if (f.bytes === 0) return [`the ${what} ${f.rel} is empty`];
  return [];
}

/** The slot's instant in this machine's local time (a plan has no zone; Content Board reads it the same way). */
function slotInstant(date, time) {
  const [y, mo, d] = date.split('-').map(Number);
  const [h, mi] = time.split(':').map(Number);
  return new Date(y, mo - 1, d, h, mi).getTime();
}

function whenFor(platform, slot, now, postingTime) {
  if (!slot) return { when: 'no-slot' };
  const brandTime = typeof postingTime === 'string' && TIME.test(postingTime) ? postingTime : null;
  const time = slot.time ?? brandTime ?? DEFAULT_DATE_ONLY_TIME;
  const timeSource = slot.time ? 'plan' : (brandTime ? 'brand posting time' : 'default');
  const w = WINDOWS[platform];
  const at = slotInstant(slot.date, time);
  const lead = at - now;
  const base = { at: new Date(at).toISOString(), localTime: `${slot.date} ${time}`, timeSource };
  if (lead < w.minMs + w.margin) return { ...base, when: 'too-soon', note: `the slot is ${lead < 0 ? 'past' : 'less than ' + Math.round((w.minMs + w.margin) / MINUTE_MS) + ' min away'}: post now, or pick a later time` };
  if (lead > w.maxMs) return { ...base, when: 'too-far', note: `${platform} schedules at most ${Math.round(w.maxMs / DAY_MS)} days ahead: run this again on or after ${localDate(at - w.maxMs)}` };
  return { ...base, when: 'schedule' };
}

/** What Content Board's own posting has done for this account: every entry, the ones that mean it went out or may have, and any TikTok draft. */
function deliveriesFor(deliveries, accountId, project, piece) {
  const entries = deliveries?.entries && typeof deliveries.entries === 'object' ? Object.values(deliveries.entries) : [];
  const tail = fold(`:${project}/${piece}`.trim());
  const mine = entries
    .filter((e) => e && e.accountId === accountId && fold(String(e.cardId ?? '').trim()).endsWith(tail))
    .sort((a, b) => (b.updatedAt ?? 0) - (a.updatedAt ?? 0));
  const summary = (e) => ({ state: e.state, note: e.note ?? null, media: e.mediaName ?? null, updatedAt: e.updatedAt ? new Date(e.updatedAt).toISOString() : null });
  return {
    draft: mine.some((e) => e.state === DRAFT_DELIVERY),
    blocking: mine.filter((e) => !CLEAR_DELIVERY.has(e.state) && e.state !== DRAFT_DELIVERY).map(summary),
    all: mine.map(summary),
  };
}

function tiktokVideo(fm, kitVideo, sectionVideo, problems) {
  if (!sectionVideo) return fm.video ?? kitVideo;
  if (isTikTokCut(sectionVideo) || sectionVideo === fm.video) return sectionVideo;
  problems.push(`the TikTok section names ${sectionVideo}, which is neither a TikTok cut nor the status file's video (${fm.video ?? 'none'}); it may be an old render`);
  return sectionVideo;
}

function accountPlan({ account, fm, kit, sections, script, pieceDir, project, piece, deliveries, postingTime, now }) {
  const platform = account.platform;
  const record = fm.posts?.[platform] ?? null;
  const problems = [];
  const section = sections[platform] ?? null;
  const fields = section ? fieldsOf(section.body) : Object.create(null);
  const plan = { account: account.id, platform, handle: account.handle ?? null, record, section: section?.heading ?? null };

  if (record && isPost(record)) return { ...plan, status: 'posted' };
  if (record && isSkipped(record)) return { ...plan, status: 'skipped' };
  // An account isn't owed a video made before the account's start date (content-backlog's rule: the video file's local date).
  if (!record && account.startDate) {
    const main = fileFacts(pieceDir, fm.video ?? kit.videoPath);
    const made = main?.exists ? fs.statSync(main.path).mtimeMs : null;
    if (made !== null && localDate(made) < account.startDate) return { ...plan, status: 'n/a', note: `made before this account's start date (${account.startDate})` };
  }
  const slot = record ? parseScheduledValue(record) : null;
  if (record && !slot) problems.push(`the record line "${record}" isn't a post, a skip or a plan`);
  if (!section) problems.push(`publish.md has no "## ${platform === 'tiktok' ? 'TikTok' : 'Instagram Reel'}" section`);

  // TikTok posts its own cut when the section names one; everything else posts the video the status file names.
  const sectionVideo = spanOf(fields.video?.text);
  const videoRel = platform === 'tiktok' ? tiktokVideo(fm, kit.videoPath, sectionVideo, problems) : (fm.video ?? kit.videoPath);
  if (platform !== 'tiktok' && sectionVideo && sectionVideo !== videoRel) problems.push(`the ${platform} section names ${sectionVideo}, but the status file's video is ${videoRel}`);
  const video = fileFacts(pieceDir, videoRel);
  const cover = fileFacts(pieceDir, spanOf(fields.cover?.text));
  problems.push(...fileProblems('video', video), ...fileProblems('cover', cover));

  const caption = fields.caption?.text ?? null;
  const captionLength = caption ? [...caption].length : 0;
  const label = fields.caption?.label ?? '';
  const captionLimit = Number(LIMIT_IN_LABEL.exec(label)?.[1] ?? 2200);
  const declared = COUNT_IN_LABEL.exec(label)?.[1];
  if (!caption) problems.push('no caption in this section');
  else {
    if (captionLength > captionLimit) problems.push(`the caption is ${captionLength} characters, over ${captionLimit}`);
    // The kit writes the caption's length in its label; a different count means a caption line was read as a new label.
    if (declared !== undefined && Number(declared) !== captionLength) problems.push(`the caption label says ${declared} characters but ${captionLength} were read: check the caption in publish.md (a line inside it may start with a label word such as "Note:" or "Tags:")`);
  }

  if (platform === 'tiktok') {
    for (const flag of tiktokFlags({ kind: 'reel', sections: kit.sections, draftText: script })) {
      problems.push(`the TikTok ${flag.params.where === 'video' ? 'video (its script)' : 'copy'} sends viewers off TikTok ("${flag.params.phrase}"): post a TikTok cut or change the copy`);
    }
  }

  const delivery = deliveriesFor(deliveries, account.id, project, piece);
  for (const d of delivery.blocking) problems.push(`Content Board already has a "${d.state}" delivery for this account (${d.note ?? 'no note'}, ${d.updatedAt ?? 'no date'}): it may already be out, so check the platform first`);

  return {
    ...plan,
    status: slot ? 'planned' : 'owed',
    slot: slot ?? null,
    ...whenFor(platform, slot, now, postingTime),
    video,
    cover,
    coverText: fields['cover text']?.text ?? null,
    caption,
    captionLength,
    captionLimit,
    pinnedComment: fields['pinned comment']?.text ?? null,
    delivery,
    problems,
  };
}

function stage(dir, plans) {
  fs.mkdirSync(dir, { recursive: true });
  for (const plan of plans) {
    if (plan.status !== 'planned' && plan.status !== 'owed') continue;
    for (const key of ['video', 'cover']) {
      const f = plan[key];
      if (!f?.exists || !f.path) continue;
      const target = path.join(dir, `${plan.account}-${path.basename(f.path)}`);
      fs.copyFileSync(f.path, target);
      f.staged = target;
    }
    if (plan.caption) {
      const file = path.join(dir, `${plan.account}-caption.txt`);
      fs.writeFileSync(file, plan.caption);
      plan.captionFile = file;
    }
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const pieceDir = args.piece;
  const statusText = readText(path.join(pieceDir, 'status.md'));
  if (statusText === null) fail(`no status.md in ${pieceDir}: this needs a piece folder (a project's Reel/ folder)`);
  const parsed = parseStatusFile(statusText);
  if (!parsed.ok) fail(`status.md can't be read: ${parsed.reason ?? JSON.stringify(parsed)}`);
  const fm = parsed.fm;
  if (fm.kind && fm.kind !== 'reel') fail(`this piece is a ${fm.kind}; only reels are posted by this skill so far`);

  const kitText = readText(path.join(pieceDir, '.quickvid', 'publish.md'));
  if (kitText === null) fail('no .quickvid/publish.md (the posting kit): make it with the reel skill first');
  const kit = parsePublishMd(kitText);
  const script = readText(path.join(pieceDir, '.quickvid', 'script.md'));

  const accountsRead = readJson(args.accounts);
  const brand = accountsRead.ok ? accountsRead.value?.brands?.find((b) => b.id === fm.brand) ?? null : null;
  if (!brand) fail(`brand "${fm.brand}" isn't in ${args.accounts}${accountsRead.ok ? '' : ` (${accountsRead.why})`}`);
  const accounts = (brand.accounts ?? []).filter((a) => args.platforms.includes(a.platform) && !a.archived && (!a.kinds || a.kinds.includes('reel')) && a.accepts !== 'images');
  const sections = sectionsByAccount(kit.sections, accounts.map((a) => a.platform));

  const deliveriesFile = args.deliveries ?? path.join(os.homedir(), 'Library', 'Application Support', 'Content Board', 'deliveries.json');
  const deliveriesRead = readJson(deliveriesFile);
  const deliveries = deliveriesRead.ok ? deliveriesRead.value : null;
  const piece = path.basename(pieceDir);
  const project = path.basename(path.dirname(pieceDir));

  const plans = accounts.map((account) => accountPlan({ account, fm, kit, sections, script, pieceDir, project, piece, deliveries, postingTime: brand.postingTime, now: args.now }));
  const problems = [];
  if (fm.status !== 'made' && fm.status !== 'posted') problems.push(`the piece's status is "${fm.status}", not made`);
  if (fm.video && kit.videoPath && fm.video !== kit.videoPath) problems.push(`status.md names ${fm.video} but publish.md's Video: line names ${kit.videoPath}; the status file wins`);
  if (!deliveriesRead.ok) problems.push(`Content Board's delivery log is ${deliveriesRead.why} (${deliveriesFile}), so what the app has already posted can't be checked: confirm with the user that it hasn't posted this piece`);
  if (args.stage) stage(path.resolve(args.stage), plans);

  const out = {
    piece: pieceDir,
    project,
    brand: { id: brand.id, name: brand.name ?? brand.id, voice: brand.video?.voice ?? null, postingTime: brand.postingTime ?? null },
    status: fm.status,
    video: fm.video ?? kit.videoPath,
    now: new Date(args.now).toISOString(),
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    accounts: plans,
    problems,
  };
  process.stdout.write(`${JSON.stringify(out, null, 2)}\n`);
}

main();
