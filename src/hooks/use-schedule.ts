import { useLocalStorage } from "@uidotdev/usehooks";
import { useState } from "react";
import { TaskLocalStorageKey, type Schedule } from "../models/task";

export default function useSchedule() {
  const [schedules, setSchedules] = useLocalStorage<Schedule[]>(
    TaskLocalStorageKey,
    [],
  );
  const [isDeletingSchedule, setIsDeletingSchedule] = useState(false);

  function newSchedule(datetime: string, customerName: string) {
    const schedule: Schedule = {
      id: crypto.randomUUID(),
      datetime,
      customerName: customerName.trim(),
    };

    setSchedules([...schedules, schedule]);
    return schedule;
  }

  async function deleteSchedule(schedule: Schedule) {
    setIsDeletingSchedule(true);
    setSchedules(schedules.filter((item) => item.id !== schedule.id));
    setIsDeletingSchedule(false);
  }

  return {
    newSchedule,
    deleteSchedule,
    isDeletingSchedule,
  };
}
