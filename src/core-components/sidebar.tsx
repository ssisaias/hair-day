import { useState } from "react";
import { useClickAway } from "@uidotdev/usehooks";
import { cx } from "class-variance-authority";
import Text from "../components/text";
import InputText from "../components/input-text";
import TimeSelect from "../components/time-select";
import Calendar from "../components/calendar";
import Button from "../components/button";
import useSchedules from "../hooks/use-schedules";
import useSchedule from "../hooks/use-schedule";
import {
  formatDateDisplay,
  formatDateKey,
  formatScheduleDatetime,
} from "../helpers/datetime";
import CalendarBlankIcon from "../assets/icons/CalendarBlank.svg?react";
import CaretDownIcon from "../assets/icons/CaretDown.svg?react";
import UserSquareIcon from "../assets/icons/UserSquare.svg?react";

const TIME_PERIODS = [
  {
    label: "Manhã",
    times: ["09:00", "10:00", "11:00", "12:00"],
  },
  {
    label: "Tarde",
    times: ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  },
  {
    label: "Noite",
    times: ["19:00", "20:00", "21:00"],
  },
] as const;

export default function Sidebar() {
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const { allSchedulesForDate } = useSchedules();
  const { newSchedule } = useSchedule();
  const bookedSchedules = allSchedulesForDate(formatDateKey(selectedDate));

  const dateFieldRef = useClickAway<HTMLDivElement>(() => {
    setIsCalendarOpen(false);
  });

  const canSchedule =
    Boolean(selectedTime) && customerName.trim().length > 0;

  function isTimeBooked(time: string) {
    return bookedSchedules.some((schedule) => schedule.datetime.includes(time));
  }

  function handleDateChange(date: Date) {
    setSelectedDate(date);
    setSelectedTime(null);
    setIsCalendarOpen(false);
  }

  function handleSchedule() {
    if (!selectedTime || !customerName.trim()) return;
    if (isTimeBooked(selectedTime)) return;

    newSchedule(
      formatScheduleDatetime(selectedDate, selectedTime),
      customerName,
    );
    setSelectedTime(null);
    setCustomerName("");
  }

  return (
    <aside className="flex w-full flex-1 flex-col p-5 md:p-6">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Text as="h2" variant="body-md-bold">
            Agende um atendimento
          </Text>
          <Text variant="body-sm-bold" className="font-normal text-gray-300">
            Selecione data, horário e informe o nome do cliente para criar o
            agendamento
          </Text>
        </div>

        <div className="flex flex-col gap-2">
          <Text variant="body-md-bold">Data</Text>
          <div ref={dateFieldRef} className="relative">
            <div className="relative">
              <InputText
                id="schedule-date"
                icon={CalendarBlankIcon}
                readOnly
                value={formatDateDisplay(selectedDate)}
                onClick={() => setIsCalendarOpen((open) => !open)}
                onFocus={() => setIsCalendarOpen(true)}
                className="cursor-pointer pr-9"
                aria-expanded={isCalendarOpen}
                aria-haspopup="dialog"
              />
              <CaretDownIcon
                className={cx(
                  "pointer-events-none absolute top-1/2 right-2 size-5 -translate-y-1/2 fill-gray-100 transition",
                  isCalendarOpen && "rotate-180",
                )}
              />
            </div>
            {isCalendarOpen && (
              <Calendar
                value={selectedDate}
                onChange={handleDateChange}
                className="absolute top-full left-0 z-10 mt-2 shadow-lg"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Text as="h3" variant="body-md-bold">
            Horários
          </Text>
          {TIME_PERIODS.map((period) => (
            <div key={period.label} className="flex flex-col gap-2">
              <Text variant="body-sm-bold" className="text-gray-300">
                {period.label}
              </Text>
              <div className="flex flex-wrap gap-2">
                {period.times.map((time) => (
                  <TimeSelect
                    key={time}
                    selected={selectedTime === time}
                    disabled={isTimeBooked(time)}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </TimeSelect>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <Text variant="body-md-bold">Cliente</Text>
          <InputText
            id="schedule-client"
            icon={UserSquareIcon}
            placeholder="Nome do cliente"
            value={customerName}
            onChange={(event) => setCustomerName(event.target.value)}
          />
        </div>

        <Button
          type="button"
          className="w-full uppercase"
          disabled={!canSchedule}
          onClick={handleSchedule}
        >
          Agendar
        </Button>
      </div>
    </aside>
  );
}
