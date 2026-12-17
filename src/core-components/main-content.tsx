import { useState } from "react";
import { useClickAway } from "@uidotdev/usehooks";
import { cx } from "class-variance-authority";
import React from "react";
import Text from "../components/text";
import InputText from "../components/input-text";
import Calendar from "../components/calendar";
import ButtonIcon from "../components/button-icon";
import Icon from "../components/icon";
import CalendarBlankIcon from "../assets/icons/CalendarBlank.svg?react";
import CaretDownIcon from "../assets/icons/CaretDown.svg?react";
import SunHorizonIcon from "../assets/icons/SunHorizon.svg?react";
import CloudSunIcon from "../assets/icons/CloudSun.svg?react";
import MoonStarsIcon from "../assets/icons/MoonStars.svg?react";
import TrashIcon from "../assets/icons/Trash.svg?react";

const AGENDA_PERIODS = [
  {
    label: "Manhã",
    range: "09h-12h",
    icon: SunHorizonIcon,
    times: ["09:00", "10:00", "11:00", "12:00"],
  },
  {
    label: "Tarde",
    range: "13h-18h",
    icon: CloudSunIcon,
    times: ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
  },
  {
    label: "Noite",
    range: "19h-21h",
    icon: MoonStarsIcon,
    times: ["19:00", "20:00", "21:00"],
  },
] as const;

const DEMO_APPOINTMENTS = [
  { id: "1", time: "11:00", customerName: "Ryan Dorwart" },
  { id: "2", time: "13:00", customerName: "Livia Curtis" },
  { id: "3", time: "14:00", customerName: "Randy Calzoni" },
  { id: "4", time: "16:00", customerName: "Marley Franci" },
  { id: "5", time: "17:00", customerName: "Jaylon Korsgaard" },
  { id: "6", time: "21:00", customerName: "Maria Herwitz" },
] as const;

function formatDateDisplay(date: Date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

interface MainContentProps extends React.ComponentProps<"main"> {
  children?: React.ReactNode;
}

export default function MainContent({
  children,
  className,
  ...props
}: MainContentProps) {
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const dateFieldRef = useClickAway<HTMLDivElement>(() => {
    setIsCalendarOpen(false);
  });

  function handleDateChange(date: Date) {
    setSelectedDate(date);
    setIsCalendarOpen(false);
  }

  return (
    <main
      className={cx(
        "min-h-0 w-full flex-1 overflow-auto bg-gray-800 p-5 md:p-8",
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-2">
            <Text as="h2" variant="body-md-bold">
              Sua agenda
            </Text>
            <Text variant="body-sm-bold" className="font-normal text-gray-300">
              Consulte os seus cortes de cabelo agendados por dia
            </Text>
          </div>

          <div ref={dateFieldRef} className="relative w-full max-w-56 shrink-0">
            <div className="relative">
              <InputText
                id="agenda-date"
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
                  "pointer-events-none absolute top-1/2 right-2 size-5 -translate-y-1/2 transition",
                  isCalendarOpen && "rotate-180",
                )}
              />
            </div>
            {isCalendarOpen && (
              <Calendar
                value={selectedDate}
                onChange={handleDateChange}
                className="absolute top-full right-0 z-10 mt-2 shadow-lg"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {AGENDA_PERIODS.map((period) => {
            const appointments = DEMO_APPOINTMENTS.filter((appointment) =>
              (period.times as readonly string[]).includes(appointment.time),
            );

            return (
              <section
                key={period.label}
                className="flex flex-col rounded-lg border border-solid border-gray-600"
              >
                <div className="flex items-center justify-between gap-3 border-b border-solid border-gray-600 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Icon
                      svg={period.icon}
                      className="size-5 fill-yellow-base"
                    />
                    <Text variant="body-md-bold">{period.label}</Text>
                  </div>
                  <Text variant="body-sm-bold" className="text-gray-300">
                    {period.range}
                  </Text>
                </div>

                <ul className="flex flex-col gap-3 px-4 py-3">
                  {appointments.map((appointment) => (
                    <li
                      key={appointment.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <Text>
                        <Text as="span" variant="body-md-bold">
                          {appointment.time}
                        </Text>
                        {` - ${appointment.customerName}`}
                      </Text>
                      <ButtonIcon
                        type="button"
                        icon={TrashIcon}
                        aria-label={`Remover agendamento de ${appointment.customerName}`}
                      />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
      {children}
    </main>
  );
}
