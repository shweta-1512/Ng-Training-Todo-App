import { TaskService } from './task.service';
import { Task } from '../../models/task.model';

describe('TaskService (LocalStorage)', () => {
  let service: TaskService;

  beforeEach(() => {
    // Clear localStorage before every test
    localStorage.clear();
    service = new TaskService();
  });

  afterEach(() => {
    // Clean up after test
    localStorage.clear();
  });

  it('should add a task and store it in localStorage', () => {
    const task: Task = {
      id: 0,
      assignedTo: 'Test User',
      status: 'Not Started',
      dueDate: '2024-01-01',
      priority: 'Low',
      description: 'Test task'
    };

    service.addTask(task);

    const tasks = service.getTasks();

    expect(tasks.length).toBe(1);
    expect(tasks[0].assignedTo).toBe('Test User');
  });

  it('should delete a task from localStorage', () => {
    const task: Task = {
      id: 0,
      assignedTo: 'Delete User',
      status: 'Completed',
      dueDate: '2024-01-01',
      priority: 'High',
      description: 'Delete test'
    };

    service.addTask(task);
    const savedTaskId = service.getTasks()[0].id;

    service.deleteTask(savedTaskId);

    expect(service.getTasks().length).toBe(0);
  });

  it('should update a task in localStorage', () => {
    const task: Task = {
      id: 0,
      assignedTo: 'Old User',
      status: 'Not Started',
      dueDate: '2024-01-01',
      priority: 'Low',
      description: 'Old task'
    };

    service.addTask(task);

    const savedTask = service.getTasks()[0];
    savedTask.assignedTo = 'Updated User';

    service.updateTask(savedTask);

    const updatedTask = service.getTasks()[0];
    expect(updatedTask.assignedTo).toBe('Updated User');
  });
});
