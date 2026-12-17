import React from "react";
import { cva, cx } from "class-variance-authority";
import Text from "./text";
import CaretLeftIcon from "../assets/icons/CaretLeft.svg?react";
import CaretRightIcon from "../assets/icons/CaretRight.svg?react";

const WEEKDAYS = ["D", "S", "T", "Q", "Q", "S", "S"] as const;

const MONTHS = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
] as const;

export const calendarVariants = cva(
  "w-max rounded-lg bg-gray-700 p-4 text-gray-100",
);

export const calendarDayVariants = cva(
  `
    relative flex size-8 shrink-0 items-center justify-center
    rounded-sm border border-solid transition cursor-pointer
  `,
  {
    variants: {
      selected: {
        true: "border-yellow-base",
        false: "border-transparent hover:border-gray-400",
      },
      outside: {
        true: "text-gray-500",
        false: "text-gray-100",
      },
      today: {
        true: "after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-3 after:-translate-x-1/2 after:rounded-full after:bg-gray-100",
        false: "",
      },
    },
    defaultVariants: {
      selected: false,
      outside: false,
      today: false,
    },
  },
);

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function getMonthDays(year: number, month: number) {
  const firstOfMonth = new Date(year, month, 1);
  const startOffset = firstOfMonth.getDay();
  const gridStart = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(gridStart);
    date.setDate(gridStart.getDate() + index);
    return date;
  });
}

interface CalendarProps extends Omit<React.ComponentProps<"div">, "onChange"> {
  value?: Date;
  onChange?: (date: Date) => void;
}

export default function Calendar({
  value,
  onChange,
  className,
  ...props
}: CalendarProps) {
  const today = new Date();
  const [viewDate, setViewDate] = React.useState(
    () => value ?? new Date(today.getFullYear(), today.getMonth(), 1),
  );

  React.useEffect(() => {
    if (!value) return;
    setViewDate(new Date(value.getFullYear(), value.getMonth(), 1));
  }, [value]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const days = getMonthDays(year, month);

  function goToPreviousMonth() {
    setViewDate(new Date(year, month - 1, 1));
  }

  function goToNextMonth() {
    setViewDate(new Date(year, month + 1, 1));
  }

  return (
    <div className={cx(calendarVariants(), className)} {...props}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          aria-label="Mês anterior"
          onClick={goToPreviousMonth}
          className="flex size-6 items-center justify-center rounded transition hover:bg-gray-600"
        >
          <CaretLeftIcon className="size-4" />
        </button>

        <Text variant="body-md-bold" className="text-gray-100">
          {MONTHS[month]} {year}
        </Text>

        <button
          type="button"
          aria-label="Próximo mês"
          onClick={goToNextMonth}
          className="flex size-6 items-center justify-center rounded transition hover:bg-gray-600"
        >
          <CaretRightIcon className="size-4" />
        </button>
      </div>

      <div className="mb-1 grid grid-cols-[repeat(7,2rem)] place-items-center gap-2">
        {WEEKDAYS.map((weekday, index) => (
          <Text
            key={`${weekday}-${index}`}
            variant="body-sm-bold"
            className="flex size-8 items-center justify-center text-gray-300"
          >
            {weekday}
          </Text>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(7,2rem)] place-items-center gap-2">
        {days.map((date) => {
          const outside = date.getMonth() !== month;
          const selected = value ? isSameDay(date, value) : false;
          const isToday = isSameDay(date, today);

          return (
            <button
              key={`${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`}
              type="button"
              onClick={() => onChange?.(date)}
              aria-pressed={selected}
              aria-current={isToday ? "date" : undefined}
              className={calendarDayVariants({
                selected,
                outside,
                today: isToday && !selected,
              })}
            >
              <Text variant="body-md" className="text-inherit">
                {date.getDate()}
              </Text>
            </button>
          );
        })}
      </div>
    </div>
  );
}
