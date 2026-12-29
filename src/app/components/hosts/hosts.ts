import { Component } from '@angular/core';
import { HOSTS } from '../../data/hosts';

@Component({
  selector: 'app-hosts',
  templateUrl: './hosts.html',
})
export class Hosts {
  protected readonly hosts = HOSTS;
}
