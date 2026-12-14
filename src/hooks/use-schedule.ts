import { useLocalStorage } from "@uidotdev/usehooks";
import { TaskLocalStorageKey, type Schedule } from "../models/task";
import { useState } from "react";

export default function useTask() {
  const [schedules, setSchedules] = useLocalStorage<Schedule[]>(TaskLocalStorageKey, []);
  const [isDeletingSchedule, setIsDeletingSchedule] = useState(false);


  function newSchedule(schedule: Schedule, datetime: string, customerName: string) {
    setSchedules([...schedules, { ...schedule, datetime, customerName }]);
  }

  async function deleteSchedule(schedule: Schedule) {
    setIsDeletingSchedule(true);
    setSchedules(schedules.filter((s) => s.id !== schedule.id));
    setIsDeletingSchedule(false);
  }

  return {
    newSchedule,
    deleteSchedule,
    isDeletingSchedule,
  };
}
