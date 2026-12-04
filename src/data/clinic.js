export const PHONE = { href: "tel:+41761234567", label: "+41 76 123 45 67" };

export const EMAIL = "physioplus@example.com";

export const ADDRESS = {
  short: "Bahnhofstrasse 1, 8001 Zurich",
  full: "Bahnhofstrasse 1, 8001 Zurich, Switzerland",
};

export const OPENING_HOURS = [
  { day: "Monday – Thursday", short: "Mon–Thu", time: "08:00–18:00" },
  { day: "Friday", short: "Fri", time: "08:00–17:00" },
  { day: "Saturday", time: "By appointment" },
  { day: "Sunday", time: "Closed" },
];

export const WEEKDAY_HOURS = OPENING_HOURS.filter((entry) => entry.short);
