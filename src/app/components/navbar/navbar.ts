import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { SPOTIFY } from '../../data/links';
import { Icon } from '../icon/icon';
import { KbdLogo } from '../kbd-logo/kbd-logo';

@Component({
  selector: 'app-navbar',
  imports: [Icon, KbdLogo],
  templateUrl: './navbar.html',
  host: { class: 'sticky top-0 z-50 block', '(document:keydown.escape)': 'dismiss()' },
})
export class Navbar {
  private readonly menuButton = viewChild.required<ElementRef<HTMLButtonElement>>('menuButton');

  protected readonly spotify = SPOTIFY;
  protected readonly menuOpen = signal(false);
  protected readonly sections = [
    { href: '#episodes', label: 'Επεισόδια' },
    { href: '#topics', label: 'Θεματολογία' },
    { href: '#hosts', label: 'Παρουσιαστές' },
    { href: '#community', label: 'Κοινότητα' },
  ] as const;

  protected dismiss(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
      this.menuButton().nativeElement.focus();
    }
  }
}
