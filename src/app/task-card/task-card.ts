import { Component, input, output } from '@angular/core';
import { Task } from '../task.model';

@Component({
  imports: [],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  // Data coming down: the parent must pass a task
  readonly task = input.required<Task>();

  // Events going up: the card only reports the click, the parent changes the data
  readonly toggled = output<void>();
  readonly removed = output<void>();
}
