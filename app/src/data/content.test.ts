import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { NO_NAME, withYou } from './content';

// src の中で {you} を使っている文字列を、ぜんぶ集める
const SRC = join(__dirname, '..');
function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return files(p);
    return /\.tsx?$/.test(n) && !n.endsWith('.test.ts') ? [p] : [];
  });
}
const KEYS = new Set(NO_NAME.map(([a]) => a));
const LINES = files(SRC)
  .flatMap((p) => readFileSync(p, 'utf8').match(/(['`])[^'`\n]*(?<!\$)\{you\}[^'`\n]*\1/g) ?? [])
  .filter((l) => !KEYS.has(l.slice(1, -1))); // 言いかえ表そのものは除く

describe('名前を登録していない人へのセリフ', () => {
  it('{you} を使うセリフが見つかっている', () => {
    expect(LINES.length).toBeGreaterThan(20);
  });
  it('どのセリフにも、名前なしの言い方がある', () => {
    const missing = LINES.filter((l) => NO_NAME.reduce((t, [a, b]) => t.split(a).join(b), l).includes('{you}'));
    expect(missing).toEqual([]);
  });
  it('「あなた」とは呼ばない', () => {
    for (const l of LINES) expect(withYou(l, '')).not.toContain('あなた');
  });
  it('呼びかけを消したあとに、読点だけが残らない', () => {
    for (const l of LINES) expect(withYou(l.slice(1, -1), '')).not.toMatch(/^[、…]*、|、$|、、/);
  });
  it('名前があれば、その名前で呼ぶ', () => {
    expect(withYou('{you}、おかえり', 'みな')).toBe('みな、おかえり');
    expect(withYou('{you}、おかえり', '')).toBe('おかえり');
    expect(withYou('いつもありがとう、{you}', '')).toBe('いつもありがとう');
    expect(withYou('ふかふか…{you}のにおいがする', '')).toBe('ふかふか…いいにおいがする');
    expect(withYou('{you}へ\n…{you}へのおみやげ', '')).toBe('だいじなひとへ\n…おみやげ');
    expect(withYou('{you}っていうんだね', '')).toBe('きてくれたんだね');
  });
});
