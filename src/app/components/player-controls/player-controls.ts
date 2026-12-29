import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { PLAYBACK_SPEEDS, PlayerService } from '../../services/player.service';
import { formatTime } from '../../utils/format';
import { Icon } from '../icon/icon';

const BAR_COUNT = 72;
const WAVE_HEIGHT = 40;

/** Builds a stable pseudo-random waveform from the episode id, as one SVG path. */
function buildWaveform(seed: string): string {
  let state = [...seed].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
  let path = '';
  for (let bar = 0; bar < BAR_COUNT; bar++) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const phrase = 0.55 + 0.45 * Math.sin(bar / 4 + (state % 7) / 7);
    const height = 5 + (state / 2 ** 32) * phrase * (WAVE_HEIGHT - 5);
    path += `M${bar * 4 + 1} ${(WAVE_HEIGHT - height) / 2}h2v${height}h-2z`;
  }
  return path;
}

@Component({
  selector: 'app-player-controls',
  imports: [Icon, NgTemplateOutlet],
  templateUrl: './player-controls.html',
  host: { class: 'block' },
})
export class PlayerControls {
  /** Single-row layout for the mini-player. */
  readonly compact = input(false);

  protected readonly player = inject(PlayerService);
  protected readonly speeds = PLAYBACK_SPEEDS;
  protected readonly waveViewBox = `0 0 ${BAR_COUNT * 4} ${WAVE_HEIGHT}`;
  protected readonly waveform = computed(() => buildWaveform(this.player.episode().id));
  protected readonly elapsed = computed(() => formatTime(this.player.position()));
  protected readonly total = computed(() => formatTime(this.player.episode().durationSeconds));
  protected readonly unplayedPercent = computed(() => (1 - this.player.progress()) * 100);

  protected seek(event: Event): void {
    this.player.seek((event.target as HTMLInputElement).valueAsNumber);
  }

  protected cycleSpeed(): void {
    const next = (this.speeds.indexOf(this.player.speed()) + 1) % this.speeds.length;
    this.player.setSpeed(this.speeds[next]);
  }
}
