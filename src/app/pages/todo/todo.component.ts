import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent {

  task: string = '';
  tasks: string[] = [];

  addTask() {
    if (this.task.trim() === '') {
      alert("Please enter a task");
      return;
    }

    this.tasks.push(this.task);
    this.task = '';   // Clear input
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}
