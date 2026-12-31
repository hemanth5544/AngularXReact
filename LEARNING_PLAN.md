# Angular learning plan: 28 days

Based on the roadmap.sh Angular roadmap. Day 1 is Friday 1 January 2027, and Day 28 is Thursday 28 January.

**Assumed pace:** about 2 hours a day. If you miss a day, carry on from where you stopped; don't skip ahead.

**What you build:** one app, **TaskFlow** (a task and project manager), in this repo. Every day adds to it.

## Daily routine

1. **Learn (30 min):** read the day's topics on [angular.dev](https://angular.dev).
2. **Build (75 min):** do the hands-on task. Type the code yourself.
3. **Check (15 min):** meet the "Done when" line, answer the question without notes, and commit.

Run the app with `npm start` and the tests with `npm test`.

## Your version changes some of the roadmap

This project uses Angular 22, so parts of the roadmap (and many tutorials) show older styles.

| Older style | Use this first |
|---|---|
| NgModules | Standalone components (the default) |
| `*ngIf`, `*ngFor` | `@if`, `@for` |
| `@Input()`, `@Output()` | `input()`, `output()`, `model()` |
| `@ViewChild`, `@ContentChild` | `viewChild()`, `contentChild()` |
| Zone.js | Zoneless (the default) |
| `ChangeDetectionStrategy.Default` | `OnPush` (the default); the old behaviour is now `Eager` |
| `@angular/animations` | CSS with `animate.enter` and `animate.leave` |

You still learn the older styles, because existing codebases use them.

---

## Week 1: Components and templates

### [ ] Day 1: Setup and component anatomy
- **Learn:** what Angular is and its history (AngularJS vs Angular), architecture, project files, component metadata (`selector`, `template`, `styles`, `imports`)
- **Build:**
  - Commit the current Angular 22 upgrade.
  - Clean up `app.html`. It contains a full HTML page, but that already lives in `index.html`; a component holds only its own markup.
  - Add `<h1>Hello, {{ title() }}</h1>` and `<router-outlet />`. This fixes the failing test and the unused import warning.
  - Remove the `Eager` line from `app.ts` to use the default, `OnPush`.
  - Generate `header` and `footer` components and show them.
- **Done when:** `npm test` passes and `npm run build` shows no warnings.
- **Question:** how does `main.ts` get your component onto the page?

### [ ] Day 2: Data binding
- **Learn:** interpolation, property, attribute, event and two-way binding, template statements, template reference variables, basic `signal()`
- **Build:** a task input with an Add button, a live character count, and a button disabled when the input is empty.
- **Done when:** typing updates the count, and Add stores the task in a signal.
- **Question:** what is the difference between `[disabled]` and `[attr.aria-label]`?

### [ ] Day 3: Control flow and computed state
- **Learn:** `@if`, `@else if`, `@else`, `@for` with `track` and `@empty`, `@switch`, `@case`, `@default`, `@let`, `computed()`
- **Build:** the task list with complete, delete, All/Active/Done filters, and an empty message.
- **Done when:** the filtered list and remaining count are `computed()`.
- **Question:** why does `@for` need `track`?

### [ ] Day 4: Component communication
- **Learn:** parent-child interaction, `input()`, `output()`, `model()`, and the older `@Input` and `@Output`
- **Build:** split the page into `task-form`, `task-list`, `task-card` and `task-filter`.
- **Done when:** the parent owns the data and children only receive inputs and emit outputs.
- **Question:** when would you use `model()` instead of `input()` plus `output()`?

### [ ] Day 5: Lifecycle, queries and dynamic components
- **Learn:** lifecycle hooks, `viewChild()`, `contentChild()`, `<ng-content>`, view encapsulation, `NgComponentOutlet`
- **Build:** a reusable `modal` with projected content, and autofocus on the task input.
- **Done when:** the same modal shows two different contents.
- **Question:** what is the difference between a view child and a content child?

### [ ] Day 6: Pipes
- **Learn:** common pipes, pipe precedence, custom pipes, pure vs impure pipes and change detection
- **Build:** due dates with `date`, plus custom `timeAgo` and `truncate` pipes.
- **Done when:** both custom pipes work on the task card.
- **Question:** why can a pure pipe miss a change inside a mutated array?

### [ ] Day 7: Review and mini-project
- **Build:** add priorities, a search box and Tailwind styling. Then rebuild `task-card` from memory in a scratch component.
- **Done when:** you can explain every line of `task-list`.

---

## Week 2: Directives, services, routing and forms

### [ ] Day 8: Directives
- **Learn:** attribute, structural and custom directives, host bindings and listeners
- **Build:** `appHighlight` (colour by priority), `appClickOutside` (closes the modal) and a simple structural `appIfRole`.
- **Done when:** all three are used in the app.
- **Question:** what does the `*` in `*appIfRole` expand to?

### [ ] Day 9: Services and dependency injection
- **Learn:** `@Injectable`, `inject()`, injector hierarchy, `providers` vs `viewProviders`, `InjectionToken`
- **Build:** move task data into `TaskService`, and add a `StorageService` that saves to `localStorage`.
- **Done when:** tasks survive a page refresh and no component touches `localStorage`.
- **Question:** what happens if you provide a service in a component instead of root?

### [ ] Day 10: Routing basics
- **Learn:** route configuration, router outlets, router links, route parameters
- **Build:** `/tasks`, `/tasks/:id`, `/projects`, `/about` and a 404 page, with an active link style.
- **Done when:** opening `/tasks/1` directly works.
- **Question:** why use `routerLink` instead of `href`?

### [ ] Day 11: Advanced routing
- **Learn:** `loadComponent`, `loadChildren`, guards, resolvers, router events, nested outlets
- **Build:** lazy load `/projects`, add a fake login with a guard, and a loading bar driven by router events.
- **Done when:** the Network tab shows a separate file loading for `/projects`.
- **Question:** why is a route guard not real security?

### [ ] Day 12: Template-driven and reactive forms
- **Learn:** template-driven forms, reactive forms, typed forms, built-in validators
- **Build:** a template-driven login form and a reactive task edit form with error messages.
- **Done when:** invalid forms cannot be submitted and errors show after touch.
- **Question:** when would you choose each type?

### [ ] Day 13: Advanced forms
- **Learn:** `FormArray`, dynamic forms, custom validators, `ControlValueAccessor`, an introduction to Signal Forms
- **Build:** a dynamic subtask list, a "no past dates" validator and a custom star-rating control.
- **Done when:** the star rating works with `formControlName`.
- **Question:** what do the `ControlValueAccessor` methods do?

### [ ] Day 14: Review and mini-project
- **Build:** a full create, edit and delete flow for projects, each with its own tasks.
- **Done when:** it uses routing, a service and a reactive form without copied tutorial code.

---

## Week 3: HTTP, RxJS, signals and state

### [ ] Day 15: HTTP client
- **Learn:** `provideHttpClient`, GET, POST, PUT and DELETE, typed responses, `httpResource`
- **Build:** load tasks from [JSONPlaceholder](https://jsonplaceholder.typicode.com) with loading, error and empty states. Its writes are fake and are not saved.
- **Done when:** all three states are visible (use offline mode for the error).
- **Question:** when does an `HttpClient` request actually get sent?

### [ ] Day 16: Interceptors
- **Learn:** functional interceptors, error handling, retry
- **Build:** interceptors for a fake auth header, a global loading spinner and error toasts. Send the header only to your own API URL.
- **Done when:** no component contains spinner or toast code for HTTP.
- **Question:** in what order do interceptors run?

### [ ] Day 17: RxJS basics
- **Learn:** observable pattern and lifecycle, `Subject`, `BehaviorSubject`, RxJS vs promises, `takeUntilDestroyed`, `async` pipe
- **Build:** a focus timer using `interval`, with start, pause and cleanup.
- **Done when:** the timer stops when you leave the page.
- **Question:** name two differences between a promise and an observable.

### [ ] Day 18: RxJS operators
- **Learn:** filtering (`filter`, `distinctUntilChanged`), rate limiting (`debounceTime`), transformation (`map`, `switchMap`, `mergeMap`, `concatMap`, `exhaustMap`), combination (`combineLatest`, `forkJoin`)
- **Build:** a live API search that cancels old requests, and a dashboard that loads users and tasks together.
- **Done when:** fast typing shows cancelled requests in the Network tab.
- **Question:** which mapping operator suits a Save button, and why?

### [ ] Day 19: Signals in depth, zones and zoneless
- **Learn:** `effect()`, `linkedSignal()`, `toSignal()`, `toObservable()`, signal inputs, queries and models, change detection, Zone.js vs zoneless
- **Build:** convert the search to signals with RxJS interop, and add a dark mode saved by an `effect()`.
- **Done when:** the search component has no manual `subscribe`.
- **Question:** why should you avoid setting signals inside `effect()`?

### [ ] Day 20: State management
- **Learn:** signal-based services, NgRx (store, actions, reducers, selectors, effects), NgRx SignalStore; read an overview of NGXS and Elf
- **Build:** a signal store service for tasks, then the projects feature in NgRx. Check that the NgRx version supports Angular 22 before installing.
- **Done when:** you can compare the two versions in three sentences.
- **Question:** when is NgRx worth the extra code?

### [ ] Day 21: Review and mini-project
- **Build:** a dashboard with totals, overdue tasks, progress by project and recent activity.
- **Done when:** all numbers are derived state, never stored twice.

---

## Week 4: Tooling, testing and production

### [ ] Day 22: Modules, CLI and libraries
- **Learn:** NgModule architecture, feature modules, lazy loading modules, dependencies; Angular CLI, local setup, build environments, schematics, CLI builders, AoT compilation; Angular DevTools, Language Service; using and creating libraries
- **Build:** a small `legacy` feature using an NgModule, dev and production environment files, and a `ui` library holding your modal.
- **Done when:** the app imports the modal from the library.
- **Question:** how does an NgModule differ from a standalone component?

### [ ] Day 23: Testing, part 1
- **Learn:** Vitest basics, testing services, services with dependencies, pipes and HTTP requests
- **Build:** tests for `TaskService`, `timeAgo` and the API service with `HttpTestingController`.
- **Done when:** the tests pass with no real network calls.
- **Question:** why mock a dependency?

### [ ] Day 24: Testing, part 2
- **Learn:** component bindings, component templates, directives, debugging tests, code coverage, end-to-end testing
- **Build:** tests for `task-card`, `task-form` and `appHighlight`, plus one Playwright test that adds a task.
- **Done when:** you have a coverage report and have tested one important gap.
- **Question:** what should an end-to-end test cover that a unit test should not?

### [ ] Day 25: Performance
- **Learn:** `@defer`, `NgOptimizedImage`, slow computations, zone pollution, bundle size
- **Build:** defer the dashboard charts, optimise images and profile a list of 1,000 tasks.
- **Done when:** you have written down before and after numbers.
- **Question:** which `@defer` triggers exist, and when would you use `on viewport`?

### [ ] Day 26: SSR, SSG and hydration
- **Learn:** server-side rendering, static generation, hydration; read an overview of AnalogJS
- **Build:** commit first, then run `ng add @angular/ssr`. Prerender `/about` and fix any code that uses `localStorage` on the server.
- **Done when:** "View page source" shows real content with no hydration errors.
- **Question:** what does hydration do?

### [ ] Day 27: Security and accessibility
- **Learn:** XSS, sanitization, trusting safe values, Trusted Types, CSRF, `HttpClient` XSRF protection, cross-site script inclusion; ARIA attributes, accessible UI components, containers, focus on routing, link identification
- **Build:** show a task description through `[innerHTML]` and watch Angular sanitize it. Then use the whole app with only the keyboard and fix the problems.
- **Done when:** a task can be created, edited and deleted without a mouse.
- **Question:** why is `bypassSecurityTrustHtml` dangerous with user input?

### [ ] Day 28: Internationalization, animation and deployment
- **Learn:** `@angular/localize`, locale IDs, translation files, multiple locales; transitions and triggers, complex sequences, reusable animations, route transitions; deployment
- **Build:** translate one page into a second language, animate tasks in and out, add route transitions, and deploy the app.
- **Done when:** TaskFlow has a public URL and a README.
- **Question:** what would you improve first, and why?

---

## Notes

Write down anything that confused you, with the day number. Go through this list on Days 7, 14 and 21.

-
