import { Component } from '@angular/core';
import { SOCIAL_LINKS } from '../../data/links';
import { Icon } from '../icon/icon';
import { KbdLogo } from '../kbd-logo/kbd-logo';

@Component({
  selector: 'app-footer',
  imports: [Icon, KbdLogo],
  templateUrl: './footer.html',
})
export class Footer {
  protected readonly links = SOCIAL_LINKS;
  protected readonly year = new Date().getFullYear();
}
