import { useState } from "react";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import { longDate, startOfToday, toIsoDate } from "../../lib/dates";

const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const navButtonClass =
  "flex size-10 items-center justify-center rounded-full border border-mauve-300 text-mauve-800 transition-colors hover:border-mauve-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-mauve-300";

function monthGrid(year, month) {
  const leadingBlanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return [
    ...Array(leadingBlanks).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];
}

export default function Calendar({ value, onSelect }) {
  const today = startOfToday();
  const [month, setMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const atCurrentMonth =
    month.getFullYear() === today.getFullYear() &&
    month.getMonth() === today.getMonth();

  const shiftMonth = (delta) =>
    setMonth(new Date(month.getFullYear(), month.getMonth() + delta, 1));

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p aria-live="polite" className="font-display text-2xl text-mauve-900">
          {month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => shiftMonth(-1)}
            disabled={atCurrentMonth}
            className={navButtonClass}
          >
            <CaretLeftIcon size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => shiftMonth(1)}
            className={navButtonClass}
          >
            <CaretRightIcon size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 text-center font-ui text-xs text-mauve-700">
        {DAY_NAMES.map((name) => (
          <span key={name} className="py-2">
            {name}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {monthGrid(month.getFullYear(), month.getMonth()).map((date, index) => {
          if (!date) return <span key={`blank-${index}`} />;
          const iso = toIsoDate(date);
          const selected = value === iso;
          const unavailable = date < today || date.getDay() === 0;
          const isToday = date.getTime() === today.getTime();
          return (
            <button
              key={iso}
              type="button"
              disabled={unavailable}
              aria-pressed={selected}
              aria-label={longDate(iso)}
              onClick={() => onSelect(iso)}
              className={`mx-auto flex size-10 items-center justify-center rounded-full font-ui text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800 ${
                selected
                  ? "bg-mauve-800 text-white"
                  : unavailable
                    ? "cursor-not-allowed text-mauve-300 line-through decoration-mauve-300"
                    : `text-mauve-900 hover:bg-mauve-200 ${
                        isToday ? "ring-1 ring-mauve-500" : ""
                      }`
              }`}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
      <p className="mt-4 font-ui text-sm text-mauve-700">
        Closed on Sundays. Saturdays by appointment.
      </p>
    </div>
  );
}
