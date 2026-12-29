import { Component } from '@angular/core';
import { TOPICS } from '../../data/topics';

@Component({
  selector: 'app-topics',
  templateUrl: './topics.html',
})
export class Topics {
  protected readonly topics = TOPICS;
}
