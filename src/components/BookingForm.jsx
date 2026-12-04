import { useEffect, useState } from "react";
import {
  CaretLeftIcon,
  CaretRightIcon,
  CheckCircleIcon,
  CircleNotchIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { sendBookingEmail } from "../utils/emailService";
import {
  servicesList,
  servicesData,
  NOT_SURE_SERVICE,
} from "../data/servicelist";
import Button from "./ui/Button";

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  time: "",
  message: "",
};

const labelClass = "mb-2 block font-ui text-sm font-medium text-mauve-900";
const inputClass =
  "w-full border border-mauve-400 bg-white px-4 py-3.5 font-ui text-base text-mauve-900 placeholder:text-mauve-500 transition-colors hover:border-mauve-600 focus:border-mauve-800 focus:outline-none focus:ring-1 focus:ring-mauve-800";
const optionFocus =
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-mauve-800";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const timeSlots = Array.from({ length: 20 }, (_, i) => {
  const hour = 8 + Math.floor(i / 2);
  return `${String(hour).padStart(2, "0")}:${i % 2 ? "30" : "00"}`;
});
const slotsForDay = (weekday) =>
  weekday === 5 ? timeSlots.filter((slot) => slot < "17:00") : timeSlots;

const treatmentOptions = [
  ...servicesList.map((name) => ({
    value: name,
    label: name,
    detail: [servicesData[name].duration, servicesData[name].price],
  })),
  {
    value: NOT_SURE_SERVICE,
    label: "Not sure yet",
    detail: ["We assess you first"],
  },
];

function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstDay + 6) % 7;
  const days = [];
  for (let i = 0; i < offset; i += 1) days.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) days.push(day);
  return days;
}

function toIsoDate(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function fromIsoDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

const longDate = (iso) =>
  fromIsoDate(iso).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

function summarise({ service, date, time }) {
  const parts = [];
  if (service)
    parts.push(service === NOT_SURE_SERVICE ? "Assessment first" : service);
  if (date) parts.push(time ? `${longDate(date)} at ${time}` : longDate(date));
  return parts.join(", ");
}

function validateBookingForm({ name, email, phone, service, date, time }) {
  if (!service.trim()) return "Choose a treatment, or “Not sure yet”.";
  if (!date.trim()) return "Pick a date for your appointment.";
  if (!time.trim()) return "Pick a time for your appointment.";
  if (!name.trim()) return "Enter your full name.";
  if (!email.trim()) return "Enter your email so we can confirm.";
  if (!phone.trim()) return "Enter a phone number we can reach you on.";
  return "";
}

function Step({ number, title, children }) {
  const headingId = `booking-step-${number}`;
  return (
    <section
      aria-labelledby={headingId}
      className="border-t border-mauve-300 pt-8"
    >
      <h2
        id={headingId}
        className="flex items-baseline gap-4 font-display text-3xl leading-none text-mauve-900"
      >
        <span aria-hidden="true" className="text-mauve-500">
          {number}
        </span>
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function BookingForm({ prefilledService = "" }) {
  const [formData, setFormData] = useState({
    ...initialFormState,
    service: prefilledService,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [booked, setBooked] = useState(null);

  const today = new Date();
  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const days = getCalendarDays(calYear, calMonth);
  const atCurrentMonth =
    calYear === today.getFullYear() && calMonth === today.getMonth();

  useEffect(() => {
    if (!prefilledService) return;
    setFormData((current) => ({ ...current, service: prefilledService }));
  }, [prefilledService]);

  const update = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
    if (submitMessage) setSubmitMessage("");
  };

  const handleInputChange = (e) => update(e.target.name, e.target.value);

  const handleDateSelect = (day) => {
    const iso = toIsoDate(calYear, calMonth, day);
    const weekday = new Date(calYear, calMonth, day).getDay();
    setFormData((current) => ({
      ...current,
      date: iso,
      time: slotsForDay(weekday).includes(current.time) ? current.time : "",
    }));
    if (submitMessage) setSubmitMessage("");
  };

  const shiftMonth = (delta) => {
    const next = new Date(calYear, calMonth + delta, 1);
    setCalYear(next.getFullYear());
    setCalMonth(next.getMonth());
  };

  const isUnavailable = (day) => {
    const date = new Date(calYear, calMonth, day);
    return date < startOfToday || date.getDay() === 0;
  };

  const availableSlots = formData.date
    ? slotsForDay(fromIsoDate(formData.date).getDay())
    : timeSlots;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationMessage = validateBookingForm(formData);
    if (validationMessage) {
      setSubmitMessage(validationMessage);
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");

    try {
      const result = await sendBookingEmail(formData);
      if (result.success) {
        setBooked({ summary: summarise(formData), email: formData.email });
        setFormData({ ...initialFormState, service: prefilledService || "" });
      } else {
        setSubmitMessage(result.message);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitMessage("The request didn't go through. Try again, or call us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (booked) {
    return (
      <div role="status" className="border-t border-mauve-300 pt-10">
        <CheckCircleIcon
          size={40}
          weight="light"
          aria-hidden="true"
          className="text-mauve-700"
        />
        <h2 className="mt-5 font-display text-4xl leading-none text-mauve-900 md:text-5xl">
          Booking request sent
        </h2>
        <p className="mt-5 font-ui text-lg text-mauve-900">{booked.summary}</p>
        <p className="mt-3 max-w-[48ch] font-ui text-base leading-relaxed text-mauve-700">
          We&apos;ll email {booked.email} within 24 hours to confirm your
          appointment.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setBooked(null)}
          className="mt-10 max-sm:w-full"
        >
          Book another appointment
        </Button>
      </div>
    );
  }

  const summary = summarise(formData);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-12">
      <Step number={1} title="Choose a treatment">
        <fieldset>
          <legend className="sr-only">Treatment</legend>
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {treatmentOptions.map((option) => {
              const checked = formData.service === option.value;
              return (
                <label
                  key={option.value}
                  className={`relative flex cursor-pointer flex-col justify-between gap-3 border p-4 transition-colors ${optionFocus} ${
                    option.value === NOT_SURE_SERVICE ? "col-span-2" : ""
                  } ${
                    checked
                      ? "border-mauve-800 bg-mauve-800 text-white"
                      : "border-mauve-300 bg-white text-mauve-900 hover:border-mauve-600"
                  }`}
                >
                  <input
                    type="radio"
                    name="service"
                    value={option.value}
                    checked={checked}
                    onChange={handleInputChange}
                    className="sr-only"
                  />
                  <span className="font-display text-xl leading-tight sm:text-2xl">
                    {option.label}
                  </span>
                  <span
                    className={`font-ui text-xs sm:text-sm ${
                      checked ? "text-mauve-100" : "text-mauve-700"
                    }`}
                  >
                    {option.detail.map((line) => (
                      <span key={line} className="block whitespace-nowrap">
                        {line}
                      </span>
                    ))}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </Step>

      <Step number={2} title="Pick a date and time">
        <div className="grid gap-10 xl:grid-cols-[1fr_15rem]">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p
                aria-live="polite"
                className="font-display text-2xl text-mauve-900"
              >
                {monthNames[calMonth]} {calYear}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() => shiftMonth(-1)}
                  disabled={atCurrentMonth}
                  className="flex size-10 items-center justify-center rounded-full border border-mauve-300 text-mauve-800 transition-colors hover:border-mauve-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-mauve-300"
                >
                  <CaretLeftIcon size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => shiftMonth(1)}
                  className="flex size-10 items-center justify-center rounded-full border border-mauve-300 text-mauve-800 transition-colors hover:border-mauve-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mauve-800"
                >
                  <CaretRightIcon size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 text-center font-ui text-xs text-mauve-700">
              {dayNames.map((name) => (
                <span key={name} className="py-2">
                  {name}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {days.map((day, index) => {
                if (!day) return <span key={`empty-${index}`} />;
                const iso = toIsoDate(calYear, calMonth, day);
                const selected = formData.date === iso;
                const unavailable = isUnavailable(day);
                const isToday =
                  new Date(calYear, calMonth, day).getTime() ===
                  startOfToday.getTime();
                return (
                  <button
                    key={iso}
                    type="button"
                    disabled={unavailable}
                    aria-pressed={selected}
                    aria-label={longDate(iso)}
                    onClick={() => handleDateSelect(day)}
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
                    {day}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 font-ui text-sm text-mauve-700">
              Closed on Sundays. Saturdays by appointment.
            </p>
          </div>

          <fieldset disabled={!formData.date} className="group min-w-0">
            <legend className="mb-4 font-ui text-sm font-medium text-mauve-900">
              {formData.date ? longDate(formData.date) : "Choose a date first"}
            </legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 xl:grid-cols-3">
              {availableSlots.map((slot) => {
                const checked = formData.time === slot;
                return (
                  <label
                    key={slot}
                    className={`flex cursor-pointer items-center justify-center rounded-full border py-2.5 font-ui text-sm transition-colors group-disabled:cursor-not-allowed group-disabled:opacity-40 ${optionFocus} ${
                      checked
                        ? "border-mauve-800 bg-mauve-800 text-white"
                        : "border-mauve-300 bg-white text-mauve-900 hover:border-mauve-600 group-disabled:hover:border-mauve-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="time"
                      value={slot}
                      checked={checked}
                      onChange={handleInputChange}
                      className="sr-only"
                    />
                    {slot}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      </Step>

      <Step number={3} title="Your details">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="name" className={labelClass}>
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={handleInputChange}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleInputChange}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleInputChange}
              className={inputClass}
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className={labelClass}>
              Anything we should know?{" "}
              <span className="font-normal text-mauve-700">(optional)</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Symptoms, injuries or goals"
              className={`${inputClass} resize-none`}
            />
          </div>
        </div>
      </Step>

      <div className="border-t border-mauve-300 pt-8">
        <p className="font-ui text-sm text-mauve-700">Your appointment</p>
        <p className="mt-1 min-h-[1.75rem] font-display text-2xl leading-snug text-mauve-900">
          {summary || "Choose a treatment, date and time above"}
        </p>

        {submitMessage ? (
          <p
            role="alert"
            className="mt-5 flex items-center gap-2 border border-error-200 bg-error-50 px-4 py-3 font-ui text-sm text-error-700"
          >
            <WarningCircleIcon
              size={16}
              weight="fill"
              aria-hidden="true"
              className="shrink-0"
            />
            {submitMessage}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full py-4"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <CircleNotchIcon
                size={16}
                aria-hidden="true"
                className="animate-spin"
              />
              Sending request
            </span>
          ) : (
            "Send booking request"
          )}
        </Button>
        <p className="mt-4 text-center font-ui text-sm text-mauve-700">
          We confirm by email within 24 hours.
        </p>
      </div>
    </form>
  );
}
