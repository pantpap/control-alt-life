import type { Episode, EpisodeCategory } from '../../models/episode';

export type CategoryFilter = 'all' | EpisodeCategory;

/** Lowercases, strips Greek accents and unifies final sigma, so "φυγη" matches "Φυγή". */
function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replaceAll('ς', 'σ');
}

export function filterEpisodes(
  episodes: readonly Episode[],
  query: string,
  category: CategoryFilter,
): readonly Episode[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);

  return episodes.filter((episode) => {
    if (category !== 'all' && episode.category !== category) {
      return false;
    }
    const text = normalize(
      [episode.title, episode.description, episode.guest ?? '', ...episode.tags].join(' '),
    );
    return terms.every((term) => text.includes(term));
  });
}
