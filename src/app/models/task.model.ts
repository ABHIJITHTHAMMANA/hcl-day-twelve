export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface Task {
  id: number;
  employeeId: number;
  title: string;
  dueDate: string;
  status: TaskStatus;
}
