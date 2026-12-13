export const TaskLocalStorageKey = "tasks";

export const TaskState = {
  CREATING: "CREATING",
  CREATED: "CREATED",
} as const;

export type TaskState = (typeof TaskState)[keyof typeof TaskState];

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  state?: TaskState;
}
