import { Injectable } from '@angular/core';
import { Task } from '../../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private STORAGE_KEY = 'TASKS_DATA';

  constructor() {}

  // Get all tasks from localStorage
  getTasks(): Task[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Save tasks to localStorage
  private saveTasks(tasks: Task[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  // Add new task
  addTask(task: Task): void {
    const tasks = this.getTasks();
    task.id = Date.now();
    tasks.push(task);
    this.saveTasks(tasks);
  }

  // Update task
  updateTask(updatedTask: Task): void {
    const tasks = this.getTasks().map(task =>
      task.id === updatedTask.id ? updatedTask : task
    );
    this.saveTasks(tasks);
  }

  // Delete task
  deleteTask(taskId: number): void {
    const tasks = this.getTasks().filter(task => task.id !== taskId);
    this.saveTasks(tasks);
  }
}
