import { Injectable, computed, signal } from '@angular/core';
import { LATEST_EPISODE } from '../data/episodes';
import type { Episode } from '../models/episode';

export const PLAYBACK_SPEEDS = [1, 1.2, 1.5] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

const TICK_MS = 250;

/** Simulated playback shared by the hero card, the mini-player and the episode list. */
@Injectable({ providedIn: 'root' })
export class PlayerService {
  private readonly activeEpisode = signal<Episode>(LATEST_EPISODE);
  private readonly isPlaying = signal(false);
  private readonly currentPosition = signal(0);
  private readonly currentSpeed = signal<PlaybackSpeed>(1);
  private readonly isOpen = signal(false);

  readonly episode = this.activeEpisode.asReadonly();
  readonly playing = this.isPlaying.asReadonly();
  /** Seconds from the start of the episode. */
  readonly position = this.currentPosition.asReadonly();
  readonly speed = this.currentSpeed.asReadonly();
  /** True once something has been played, until the mini-player is closed. */
  readonly open = this.isOpen.asReadonly();
  readonly progress = computed(() => this.position() / this.episode().durationSeconds);

  private timer: ReturnType<typeof setInterval> | undefined;
  private lastTick = 0;

  /** Starts an episode from the beginning, or toggles it when it is already the active one. */
  select(episode: Episode): void {
    if (episode.id === this.episode().id) {
      this.toggle();
      return;
    }
    this.activeEpisode.set(episode);
    this.currentPosition.set(0);
    this.play();
  }

  toggle(): void {
    if (this.playing()) {
      this.pause();
    } else {
      this.play();
    }
  }

  seek(seconds: number): void {
    this.currentPosition.set(Math.min(Math.max(seconds, 0), this.episode().durationSeconds));
  }

  setSpeed(speed: PlaybackSpeed): void {
    this.advance();
    this.currentSpeed.set(speed);
  }

  close(): void {
    this.pause();
    this.isOpen.set(false);
  }

  private play(): void {
    clearInterval(this.timer);
    this.lastTick = performance.now();
    this.timer = setInterval(() => this.advance(), TICK_MS);
    this.isPlaying.set(true);
    this.isOpen.set(true);
  }

  private pause(): void {
    this.advance();
    clearInterval(this.timer);
    this.isPlaying.set(false);
  }

  /** Uses measured time, because browsers throttle timers in background tabs. */
  private advance(): void {
    if (!this.playing()) {
      return;
    }
    const now = performance.now();
    const next = this.position() + ((now - this.lastTick) / 1000) * this.speed();
    this.lastTick = now;

    if (next >= this.episode().durationSeconds) {
      clearInterval(this.timer);
      this.isPlaying.set(false);
      this.currentPosition.set(0);
    } else {
      this.currentPosition.set(next);
    }
  }
}
