export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
  dueDate?: string;
}

export type RootStackParamList = {
  Main: undefined;
  AddTask: undefined;
  TaskDetail: { taskId: string };
};

export type TabParamList = {
  Home: undefined;
  Profile: undefined;
};
