import { Component } from '@angular/core';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {

  tasks: Task[] = [];
  selectedTask?: Task;
  showForm = false;

  constructor(private taskService: TaskService) {
    this.loadTasks();
  }

  loadTasks(): void {
    this.tasks = this.taskService.getTasks();
  }

  addNew(): void {
    this.selectedTask = undefined;
    this.showForm = true;
  }

  editTask(task: Task): void {
    this.selectedTask = { ...task };
    this.showForm = true;
  }

  deleteTask(taskId: number): void {
    if (confirm('Do you want to delete this task?')) {
      this.taskService.deleteTask(taskId);
      this.loadTasks();
    }
  }

  onFormClose(): void {
    this.showForm = false;
    this.loadTasks();
  }
}
