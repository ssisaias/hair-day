import { useLocalStorage } from "@uidotdev/usehooks";
import { TaskLocalStorageKey, TaskState, type Task } from "../models/task";
import { delay } from "../helpers/utils";
import { useEffect, useState } from "react";

export default function useTasks() {
  const [tasksData] = useLocalStorage<Task[]>(TaskLocalStorageKey, []);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState(true);

  useEffect(() => {
    async function fetchTasks() {
      await delay(3000);
      setIsLoadingTasks(false);
    }

    fetchTasks();
  }, []);

  useEffect(() => {
    if (!isLoadingTasks) {
      setTasks(tasksData);
    }
  }, [tasksData, isLoadingTasks]);

  return {
    tasks,
    tasksCount: tasks.filter((task) => task.state === TaskState.CREATED).length,
    concludedTasksCount: tasks.filter((task) => task.completed).length,
    isLoadingTasks,
  };
}
