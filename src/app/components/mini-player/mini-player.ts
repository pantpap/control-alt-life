import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { PlayerService } from '../../services/player.service';
import { Icon } from '../icon/icon';
import { PlayerControls } from '../player-controls/player-controls';

/**
 * Sticky rather than fixed: as the last element on the page it takes up its own space
 * after the footer, so it can never cover the end of the content.
 */
@Component({
  selector: 'app-mini-player',
  imports: [Icon, PlayerControls],
  templateUrl: './mini-player.html',
  host: { class: 'sticky bottom-0 z-40 block' },
})
export class MiniPlayer {
  private readonly document = inject(DOCUMENT);
  protected readonly player = inject(PlayerService);

  protected close(): void {
    this.player.close();
    // The close button is about to be removed, so keep keyboard focus inside the page.
    this.document.getElementById('main')?.focus({ preventScroll: true });
  }
}
