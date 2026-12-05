import { Component, computed, input } from '@angular/core';

export function typewriterWords(text: string, accent = '') {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const accentWords = accent.trim().split(/\s+/).filter(Boolean);
  const accentStart = accentWords.length &&
    words.slice(-accentWords.length).join(' ') === accentWords.join(' ')
    ? words.length - accentWords.length : words.length;
  let index = 0;
  return words.map((word, wordIndex) => ({
    accent: wordIndex >= accentStart,
    letters: Array.from(word).map(letter => ({ letter, delay: 300 + 90 * index++ + 90 * wordIndex }))
  }));
}

@Component({
  selector: 'app-typewriter',
  standalone: true,
  host: { 'aria-hidden': 'true' },
  template: `
    @for (word of words(); track $index; let last = $last) {
      <span class="word" [class.accent]="word.accent">@for (letter of word.letters; track $index) {<span
        class="letter" [style.--type-delay]="letter.delay + 'ms'">{{ letter.letter }}</span>}</span>@if (!last) { {{ ' ' }} }
    }
  `,
  styles: [`
    :host { display: inline; }
    .word { display: inline-block; white-space: nowrap; }
    .accent { color: var(--type-accent, #737373); }
    .letter { position: relative; }
    @media (prefers-reduced-motion: no-preference) {
      .letter { animation: type-letter 1ms step-end var(--type-delay) backwards; }
      .letter::after {
        content: '';
        position: absolute;
        inset-inline-end: -1px;
        inset-block-start: .12em;
        height: .8em;
        width: 2px;
        background: currentColor;
        opacity: 0;
        pointer-events: none;
        animation: type-caret 90ms step-end var(--type-delay);
      }
    }
    @keyframes type-letter { from { opacity: 0; } to { opacity: 1; } }
    @keyframes type-caret { from { opacity: 1; } to { opacity: 0; } }
    @media print { .letter { animation: none !important; opacity: 1 !important; } .letter::after { display: none; } }
  `]
})
export class TypewriterComponent {
  readonly text = input.required<string>();
  readonly accent = input('');
  readonly words = computed(() => typewriterWords(this.text(), this.accent()));
}
