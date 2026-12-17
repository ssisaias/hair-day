import { useLocalStorage } from "@uidotdev/usehooks";
import { TaskLocalStorageKey, type Schedule } from "../models/task";

export default function useSchedules() {
  const [schedules] = useLocalStorage<Schedule[]>(TaskLocalStorageKey, []);

  function allSchedulesForDate(date: string) {
    return schedules
      .filter((schedule) => schedule.datetime.includes(date))
      .sort((a, b) => a.datetime.localeCompare(b.datetime));
  }

  return {
    schedules,
    allSchedulesForDate,
  };
}
