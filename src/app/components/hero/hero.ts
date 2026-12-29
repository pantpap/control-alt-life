import { Component, computed, inject } from '@angular/core';
import { LATEST_EPISODE } from '../../data/episodes';
import { SOCIAL_LINKS } from '../../data/links';
import { PlayerService } from '../../services/player.service';
import { formatDate, formatMinutes } from '../../utils/format';
import { Icon } from '../icon/icon';
import { KbdLogo } from '../kbd-logo/kbd-logo';
import { PlayerControls } from '../player-controls/player-controls';

@Component({
  selector: 'app-hero',
  imports: [Icon, KbdLogo, PlayerControls],
  templateUrl: './hero.html',
})
export class Hero {
  private readonly player = inject(PlayerService);

  protected readonly links = SOCIAL_LINKS;
  protected readonly episode = this.player.episode;
  protected readonly date = computed(() => formatDate(this.episode().publishedAt));
  protected readonly duration = computed(() => formatMinutes(this.episode().durationSeconds));
  protected readonly label = computed(() => {
    if (this.episode().id === LATEST_EPISODE.id) {
      return 'Τελευταίο επεισόδιο';
    }
    return this.player.playing() ? 'Παίζει τώρα' : 'Σε παύση';
  });
}
