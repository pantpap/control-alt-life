const dateFormat = new Intl.DateTimeFormat('el-GR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/** 125 becomes "2:05". */
export function formatTime(totalSeconds: number): string {
  const seconds = Math.floor(totalSeconds);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function formatDate(isoDate: string): string {
  return dateFormat.format(new Date(`${isoDate}T12:00:00`));
}

export function formatMinutes(totalSeconds: number): string {
  return `${Math.round(totalSeconds / 60)} λεπτά`;
}
