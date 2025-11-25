import { Component, inject, input } from '@angular/core';
import { Title } from "../../components/shared/title/title";
import { TasksService } from '../../services/tasks.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-tasks',
  imports: [Title, MatIconModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  readonly tasks = inject(TasksService);

  addTask(event: Event, input: HTMLInputElement) {
    event.preventDefault();

    const title = input.value.trim();
    if (!title) return

    this.tasks.addItem(title);
    input.value = '';
  }
}
