import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tasks } from './tasks';

describe('Tasks', () => {
  let component: Tasks;
  let fixture: ComponentFixture<Tasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tasks],
    }).compileComponents();

    fixture = TestBed.createComponent(Tasks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('counts characters, adds a task and clears the box', async () => {
    const page = fixture.nativeElement as HTMLElement;
    const input = page.querySelector('input')!;
    const button = page.querySelector('button')!;
    const type = async (text: string) => {
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };

    expect(button.disabled).toBe(true);
    await type('   ');
    expect(button.disabled).toBe(true);

    await type('Buy milk');
    expect(page.textContent).toContain('8 characters');
    expect(button.disabled).toBe(false);

    button.click();
    await fixture.whenStable();
    expect(page.textContent).toContain('Total tasks: 1');
    expect(input.value).toBe('');
    expect(button.disabled).toBe(true);
  });

  it('completes, filters and deletes tasks', async () => {
    const page = fixture.nativeElement as HTMLElement;
    const input = page.querySelector('input')!;
    const rows = () => [...page.querySelectorAll('li')].map((li) => li.textContent!.trim());
    const click = async (label: string) => {
      const button = [...page.querySelectorAll('button')].find(
        (b) => b.textContent!.trim() === label,
      )!;
      button.click();
      await fixture.whenStable();
    };
    const addTask = async (name: string) => {
      input.value = name;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
      await click('Add');
      // ids come from Date.now(), so wait for the next millisecond
      await new Promise((resolve) => setTimeout(resolve, 2));
    };

    expect(rows()).toEqual(['No tasks yet']);
    await addTask('Milk');
    await addTask('Bread');
    expect(page.textContent).toContain('Remaining: 2');

    await click('Done'); // first row
    expect(page.textContent).toContain('Remaining: 1');
    expect(page.textContent).toContain('Done: 1');

    await click('active');
    expect(rows().length).toBe(1);
    expect(rows()[0]).toContain('Bread');

    await click('done');
    expect(rows().length).toBe(1);
    expect(rows()[0]).toContain('Milk');

    await click('Delete');
    expect(rows()).toEqual(['Nothing done yet']);
    expect(page.textContent).toContain('Total tasks: 1');

    await click('all');
    await click('Done');
    expect(page.textContent).toContain('All tasks done!');
  });
});
