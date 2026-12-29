export type EpisodeCategory = 'career' | 'ai' | 'burnout' | 'freelancing';

export interface Episode {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly description: string;
  readonly category: EpisodeCategory;
  readonly tags: readonly string[];
  readonly guest?: string;
  /** ISO date, for example 2026-12-22. */
  readonly publishedAt: string;
  readonly durationSeconds: number;
}
