import { Component, computed, signal } from '@angular/core';
import { TaskCard } from '../task-card/task-card';
import { Task } from '../task.model';

type Filter = 'all' | 'active' | 'done';

@Component({
  imports: [TaskCard],
  selector: 'app-tasks',
  styleUrl: './tasks.scss',
  templateUrl: './tasks.html',
})
export class Tasks {
  // What the user is typing right now
  protected readonly draft = signal('');
  // Every task added so far
  protected readonly tasks = signal<Task[]>([]);
  // Which filter button is selected
  protected readonly filter = signal<Filter>('all');
  protected readonly filters: Filter[] = ['all', 'active', 'done'];

  // computed: worked out from other signals, updates itself, has no .set()
  protected readonly doneCount = computed(() => this.tasks().filter((t) => t.done).length);
  protected readonly remaining = computed(() => this.tasks().length - this.doneCount());

  // Runs again when tasks OR filter changes
  protected readonly visibleTasks = computed(() => {
    const filter = this.filter();
    if (filter === 'all') return this.tasks();
    return this.tasks().filter((t) => t.done === (filter === 'done'));
  });

  protected add() {
    const name = this.draft().trim();
    if (!name) return; // pressing Enter skips the disabled button, so check here too
    this.tasks.update((list) => [...list, { id: Date.now(), name, done: false }]); // a new array, so the signal notices
    console.log(this.tasks());
    this.draft.set(''); // also clears the text box, through [value]
  }

  // map: copy the list, changing only the task with this id
  protected toggle(id: number) {
    this.tasks.update((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  // filter: copy the list, leaving out the task with this id
  protected remove(id: number) {
    this.tasks.update((list) => list.filter((t) => t.id !== id));
  }
}
