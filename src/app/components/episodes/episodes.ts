import { Component, computed, inject, signal } from '@angular/core';
import { CATEGORY_LABELS, EPISODES } from '../../data/episodes';
import type { EpisodeCategory } from '../../models/episode';
import { PlayerService } from '../../services/player.service';
import { formatDate, formatMinutes } from '../../utils/format';
import { Icon } from '../icon/icon';
import { CategoryFilter, filterEpisodes } from './filter-episodes';

@Component({
  selector: 'app-episodes',
  imports: [Icon],
  templateUrl: './episodes.html',
})
export class Episodes {
  protected readonly player = inject(PlayerService);

  protected readonly query = signal('');
  protected readonly category = signal<CategoryFilter>('all');
  protected readonly results = computed(() =>
    filterEpisodes(EPISODES, this.query(), this.category()),
  );
  protected readonly resultLabel = computed(() => {
    const count = this.results().length;
    return count === 1 ? '1 επεισόδιο' : `${count} επεισόδια`;
  });

  protected readonly categoryLabels = CATEGORY_LABELS;
  protected readonly filters: readonly { value: CategoryFilter; label: string }[] = [
    { value: 'all', label: 'Όλα' },
    ...(Object.keys(CATEGORY_LABELS) as EpisodeCategory[]).map((value) => ({
      value,
      label: CATEGORY_LABELS[value],
    })),
  ];
  protected readonly formatDate = formatDate;
  protected readonly formatMinutes = formatMinutes;

  protected search(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected reset(searchInput: HTMLInputElement): void {
    this.query.set('');
    this.category.set('all');
    searchInput.focus();
  }
}
