import type { IconName } from '../components/icon/icon';

export interface SocialLink {
  readonly label: string;
  readonly url: string;
  readonly icon: IconName;
}
