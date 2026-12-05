import { afterNextRender, DestroyRef, Directive, ElementRef, inject, NgZone } from '@angular/core';

/** Opt-in pointer response on public-page decorative surfaces. */
@Directive({ selector: '[appMotionPointer]', standalone: true })
export class MotionPointerDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly zone = inject(NgZone);

  constructor() {
    afterNextRender(() => this.zone.runOutsideAngular(() => this.connect()));
  }

  private connect(): void {
    const element = this.host.nativeElement;
    const win = element.ownerDocument.defaultView;
    if (!win || !win.matchMedia || !win.requestAnimationFrame) return;
    const enabled = win.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame: number | null = null;
    let latest: PointerEvent | null = null;

    const reset = () => {
      if (frame !== null) win.cancelAnimationFrame(frame);
      frame = null;
      latest = null;
      for (const name of ['--motion-shift-x', '--motion-shift-y', '--motion-tilt-x', '--motion-tilt-y']) {
        element.style.removeProperty(name);
      }
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType !== 'mouse') return;
      latest = event;
      if (frame !== null) return;
      frame = win.requestAnimationFrame(() => {
        frame = null;
        if (!latest || !enabled.matches) return;
        const rect = element.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const clamp = (value: number) => Math.max(-1, Math.min(1, value));
        const x = clamp((latest.clientX - rect.left) / rect.width * 2 - 1);
        const y = clamp((latest.clientY - rect.top) / rect.height * 2 - 1);
        element.style.setProperty('--motion-shift-x', (x * 18).toFixed(2) + 'px');
        element.style.setProperty('--motion-shift-y', (y * 12).toFixed(2) + 'px');
        element.style.setProperty('--motion-tilt-x', (-y * 4).toFixed(2) + 'deg');
        element.style.setProperty('--motion-tilt-y', (x * 5).toFixed(2) + 'deg');
      });
    };

    element.addEventListener('pointermove', move, { passive: true });
    element.addEventListener('pointerleave', reset);
    element.addEventListener('pointercancel', reset);
    enabled.addEventListener('change', reset);
    this.destroyRef.onDestroy(() => {
      reset();
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', reset);
      element.removeEventListener('pointercancel', reset);
      enabled.removeEventListener('change', reset);
    });
  }
}
