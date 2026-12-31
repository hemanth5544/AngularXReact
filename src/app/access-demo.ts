import { signal } from '@angular/core';
import { App } from './app';

// Practice file for private / protected / public / readonly.
// Uncomment ONE "TEST" line at a time, read the error, then comment it again.

// ---------- Part 1: your real App title ----------
export class AppVisitor {
  tryTitle(app: App) {
    // TEST 1: app.title.set('hacked');

  }
}

// ---------- Part 2: all the keywords together ----------
export class Owner {
  private readonly privateTitle = signal('private');
  protected readonly protectedTitle = signal('protected');
  public readonly publicTitle = signal('public');

  // Same class: everything is accessible.
  changeAll() {
    this.privateTitle.set('changed');
    this.protectedTitle.set('changed');
    this.publicTitle.set('changed');

    // TEST 2: this.publicTitle = signal('new box');
  }
}

// A child class (extends Owner)
export class Child extends Owner {
  tryFromChild() {
    this.publicTitle.set('from child');
    this.protectedTitle.set('from child');
    // TEST 3: this.privateTitle.set('from child');
  }
}

// An unrelated class
export class Stranger {
  tryFromOutside(owner: Owner) {
    owner.publicTitle.set('from stranger');
    // TEST 4: owner.protectedTitle.set('from stranger');
    // TEST 5: owner.privateTitle.set('from stranger');
  }
}
