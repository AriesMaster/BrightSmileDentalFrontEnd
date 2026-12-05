import { describe, expect, it } from 'vitest';
import { typewriterWords } from './typewriter';

describe('typewriterWords', () => {
  it('preserves words and assigns increasing character delays', () => {
    const result = typewriterWords('A better way');
    expect(result.map(w => w.letters.map(l => l.letter).join('')).join(' ')).toBe('A better way');
    expect(result.flatMap(w => w.letters.map(l => l.delay))).toEqual(
      [300, 480, 570, 660, 750, 840, 930, 1110, 1200, 1290]
    );
  });
  it('accents only the matching final words', () => {
    expect(typewriterWords('care for your smile.', 'your smile.').map(w => w.accent))
      .toEqual([false, false, true, true]);
    expect(typewriterWords('care for your smile.', 'care').every(w => !w.accent)).toBe(true);
  });
  it('handles empty and repeated whitespace', () => {
    expect(typewriterWords('   ')).toEqual([]);
    expect(typewriterWords(' a   b ').length).toBe(2);
  });
});
