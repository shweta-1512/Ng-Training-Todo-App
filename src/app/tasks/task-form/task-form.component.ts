import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {

  @Input() task?: Task;
  @Output() close = new EventEmitter<void>();

  formTask: Task = {
    id: 0,
    assignedTo: '',
    status: 'Not Started',
    dueDate: '',
    priority: 'Normal',
    description: ''
  };

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    if (this.task) {
      this.formTask = { ...this.task };
    }
  }

 save(): void {
  if (!this.formTask.assignedTo ||
      !this.formTask.dueDate ||
      !this.formTask.status ||
      !this.formTask.priority ||
      !this.formTask.description) {
    return;
  }

  this.task
    ? this.taskService.updateTask(this.formTask)
    : this.taskService.addTask(this.formTask);

  this.close.emit();
}


  cancel(): void {
    this.close.emit();
  }
}
