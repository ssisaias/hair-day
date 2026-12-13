import { useLocalStorage } from "@uidotdev/usehooks";
import { TaskLocalStorageKey, TaskState, type Task } from "../models/task";
import { delay } from "../helpers/utils";
import { useState } from "react";

export default function useTask() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(TaskLocalStorageKey, []);
  const [isUpdatingTask, setIsUpdatingTask] = useState(false);
  const [isDeletingTask, setIsDeletingTask] = useState(false);

  function prepareTask() {
    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        state: TaskState.CREATING,
        title: "",
        completed: false,
      },
    ]);
  }

  function updateTask(task: Task, title: string) {
    setTasks(
      tasks.map((t) =>
        t.id === task.id ? { ...task, title, state: TaskState.CREATED } : t,
      ),
    );
  }

  async function updateTaskStatus(task: Task) {
    setIsUpdatingTask(true);
    await delay(1500);
    setTasks(
      tasks.map((t) =>
        t.id === task.id ? { ...t, completed: !t.completed } : t,
      ),
    );
    setIsUpdatingTask(false);
  }

  async function deleteTask(task: Task) {
    setIsDeletingTask(true);
    await delay(1500);
    setTasks(tasks.filter((t) => t.id !== task.id));
    setIsDeletingTask(false);
  }

  return {
    prepareTask,
    updateTask,
    updateTaskStatus,
    deleteTask,
    isUpdatingTask,
    isDeletingTask,
  };
}
