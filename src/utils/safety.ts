// Private build: safety rails that the settings panel and stored data cannot switch off.
import { Timings } from "../model/timings";
import { UserNode } from "../model/user";
import { localAvatar } from "./avatar";

/** Floors for every pause. Lower values in settings or storage are raised to these. */
export const SAFE_MIN_TIMINGS = {
  timeBetweenSearchCycles: 1000,
  timeToWaitAfterFiveSearchCycles: 10000,
  timeBetweenUnfollows: 4000,
  timeToWaitAfterFiveUnfollows: 120000,
} as const;

/** Most unfollows one run will send. Instagram flags bursts; spread the rest over later days. */
export const MAX_UNFOLLOWS_PER_RUN = 100;

const num = (v: unknown, floor: number): number => (typeof v === "number" && Number.isFinite(v) ? Math.max(floor, v) : floor);

export function clampTimings(t: Timings): Timings {
  return {
    ...t,
    timeBetweenSearchCycles: num(t.timeBetweenSearchCycles, SAFE_MIN_TIMINGS.timeBetweenSearchCycles),
    timeToWaitAfterFiveSearchCycles: num(t.timeToWaitAfterFiveSearchCycles, SAFE_MIN_TIMINGS.timeToWaitAfterFiveSearchCycles),
    timeBetweenUnfollows: num(t.timeBetweenUnfollows, SAFE_MIN_TIMINGS.timeBetweenUnfollows),
    timeToWaitAfterFiveUnfollows: num(t.timeToWaitAfterFiveUnfollows, SAFE_MIN_TIMINGS.timeToWaitAfterFiveUnfollows),
  };
}

export const normUsername = (u: unknown): string => String(u ?? "").trim().replace(/^@/, "").toLowerCase();
export const isValidUsername = (u: unknown): boolean => /^[a-z0-9._]{1,30}$/.test(normUsername(u));

/** Link to a profile on instagram.com; never lets a crafted username turn into another site ("//evil.com"). */
export const profileHref = (u: string): string => (isValidUsername(u) ? `/${encodeURIComponent(normUsername(u))}/` : "#");

/**
 * Whitelist matching by id OR username. The original matched ids only, so usernames pasted into the
 * whitelist (which get a made-up id) were never actually protected.
 */
export function whitelistMatcher(whitelist: readonly UserNode[]): (u: UserNode) => boolean {
  const ids = new Set(whitelist.map(w => w.id));
  const names = new Set(whitelist.map(w => normUsername(w.username)));
  return (u: UserNode) => ids.has(u.id) || names.has(normUsername(u.username));
}

const INSTAGRAM_IMAGE_HOST = /^https:\/\/([a-z0-9-]+\.)*(cdninstagram\.com|fbcdn\.net)\//i;

/** Imported whitelist entries: only real usernames, and pictures only from Instagram's own image servers. */
export function sanitizeImportedUsers(users: readonly UserNode[]): UserNode[] {
  return users
    .filter(u => u && typeof u.id === "string" && isValidUsername(u.username))
    .map(u => {
      const pic = typeof u.profile_pic_url === "string" && INSTAGRAM_IMAGE_HOST.test(u.profile_pic_url) ? u.profile_pic_url : localAvatar(u.username);
      const reel = u.reel && u.reel.owner ? { ...u.reel, owner: { ...u.reel.owner, profile_pic_url: pic } } : u.reel;
      return { ...u, username: normUsername(u.username), profile_pic_url: pic, reel };
    });
}

/** CSV cell that spreadsheet apps cannot run as a formula. */
export function safeCsvCell(value: unknown): string {
  const text = value === null || value === undefined ? "" : String(value).replace(/\r?\n/g, " ");
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}
