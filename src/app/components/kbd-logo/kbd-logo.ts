import { Component } from '@angular/core';

/** Ctrl + Alt + Life as keycaps. Scales with the font size of its container. */
@Component({
  selector: 'app-kbd-logo',
  host: { class: 'inline-flex items-center gap-[0.35em] whitespace-nowrap' },
  template: `
    <kbd class="keycap">Ctrl</kbd>
    <span class="text-muted font-mono font-normal">+</span>
    <kbd class="keycap">Alt</kbd>
    <span class="text-muted font-mono font-normal">+</span>
    <kbd class="keycap text-life">Life</kbd>
  `,
})
export class KbdLogo {}
