import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskCard } from './task-card';

describe('TaskCard', () => {
  let fixture: ComponentFixture<TaskCard>;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCard],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCard);
    // task is a required input, so the test must pass one, like a parent does
    fixture.componentRef.setInput('task', { id: 1, name: 'Milk', done: false });
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  it('shows the task it receives', async () => {
    expect(page.textContent).toContain('Milk');
    expect(page.querySelector('.toggle-button')!.textContent).toContain('Done');

    fixture.componentRef.setInput('task', { id: 1, name: 'Milk', done: true });
    await fixture.whenStable();
    expect(page.querySelector('.toggle-button')!.textContent).toContain('Undo');
  });

  it('reports clicks to the parent', () => {
    const events: string[] = [];
    fixture.componentInstance.toggled.subscribe(() => events.push('toggled'));
    fixture.componentInstance.removed.subscribe(() => events.push('removed'));

    page.querySelector<HTMLButtonElement>('.toggle-button')!.click();
    page.querySelector<HTMLButtonElement>('.delete-button')!.click();
    expect(events).toEqual(['toggled', 'removed']);
  });
});
