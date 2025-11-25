import { effect, Injectable, signal } from '@angular/core';
import { Task } from '../model/task.entity';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private readonly _items = signal<Array<Task>>([]);

  constructor() {
    this.load();

    effect(() => {
      const items = this._items();
      localStorage.setItem('tasks', JSON.stringify(items));
    });
  }

  readonly items = this._items.asReadonly();

  toggle(id: string) {
    this._items.update((items) =>
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  delete(id: string) {
    this._items.update((items) => items.filter((item) => item.id !== id));
  }

  addItem(title: string, description?: string) {
    const newItem: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
    };
    this._items.update((items) => [...items, newItem]);
  }

  private load() {
    const data = localStorage.getItem('tasks');
    if (data) {
      this._items.set(JSON.parse(data));
    } else {
      this._items.set([
         { id: crypto.randomUUID(), title: 'Sample Task 1', description: 'This is a sample task.', completed: false },
    { id: crypto.randomUUID(), title: 'Sample Task 1', description: 'This is a sample task.', completed: true },
    { id: crypto.randomUUID(), title: 'Sample Task 3', description: 'This is a sample task.', completed: false },
      ]);
    }
  }

}
