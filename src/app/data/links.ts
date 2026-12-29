import type { SocialLink } from '../models/social-link';

// PLACEHOLDER: generic domains. Replace with the show, channel and invite URLs before launch.
export const SPOTIFY: SocialLink = {
  label: 'Spotify',
  url: 'https://spotify.com',
  icon: 'spotify',
};
export const YOUTUBE: SocialLink = {
  label: 'YouTube',
  url: 'https://youtube.com',
  icon: 'youtube',
};
export const DISCORD: SocialLink = {
  label: 'Discord',
  url: 'https://discord.gg',
  icon: 'discord',
};

export const SOCIAL_LINKS: readonly SocialLink[] = [SPOTIFY, YOUTUBE, DISCORD];
