// import type {
//   RestaurantHour,
//   RestaurantSetting,
// } from "@/types/restaurant-setting.type";

// export const weekdays = [
//   "Sunday",
//   "Monday",
//   "Tuesday",
//   "Wednesday",
//   "Thursday",
//   "Friday",
//   "Saturday",
// ];

// export function getRestaurantStatus(setting: RestaurantSetting, now: Date) {
//   const parts = new Intl.DateTimeFormat("en-GB", {
//     weekday: "long",
//     hour: "2-digit",
//     minute: "2-digit",
//     hourCycle: "h23",
//     timeZone: setting.timezone,
//   }).formatToParts(now);

//   const weekday = parts.find((part) => part.type === "weekday")?.value ?? "";
//   const day = weekdays.indexOf(weekday);
//   const hour = parts.find((part) => part.type === "hour")?.value;
//   const minute = parts.find((part) => part.type === "minute")?.value;
//   const time = `${hour}:${minute}`;

//   const today = setting.hours.find((item) => item.dayOfWeek === day);
//   const yesterday = setting.hours.find(
//     (item) => item.dayOfWeek === (day + 6) % 7,
//   );

//   const openHours = (item?: RestaurantHour) =>
//     item && !item.isClosed && item.opensAt && item.closesAt
//       ? { opensAt: item.opensAt, closesAt: item.closesAt }
//       : null;

//   const currentHours = openHours(today);
//   const previousHours = openHours(yesterday);

//   if (
//     currentHours &&
//     time >= currentHours.opensAt &&
//     (currentHours.closesAt < currentHours.opensAt ||
//       time < currentHours.closesAt)
//   ) {
//     return true;
//   }

//   // An overnight shift can still be open after midnight.
//   return Boolean(
//     previousHours &&
//     previousHours.closesAt < previousHours.opensAt &&
//     time < previousHours.closesAt,
//   );
// }



import type {
  RestaurantHour,
  RestaurantSetting,
} from "@/types/restaurant-setting.type";


// Weekday names
export const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];


// Convert 15:00 to 3 PM
// Convert 15:30 to 3:30 PM
export function formatRestaurantTime(time: string) {
  const [hourText, minute] = time.split(":");

  const hour = Number(hourText);
  const displayHour = hour % 12 || 12;

  const period = hour >= 12 ? "PM" : "AM";

  return minute === "00"
    ? `${displayHour} ${period}`
    : `${displayHour}:${minute} ${period}`;
}


// Format opening and closing hours
export function formatRestaurantHours(day: RestaurantHour) {
  const { isClosed, opensAt, closesAt } = day;

  if (isClosed || !opensAt || !closesAt) {
    return "Closed";
  }

  const range = `${formatRestaurantTime(opensAt)} – ${formatRestaurantTime(closesAt)}`;

  // Check overnight schedule
  return closesAt < opensAt
    ? `${range} (next day)`
    : range;
}


// Check whether all seven days have the same opening hours
export function haveSameOpeningHours(hours: RestaurantHour[]) {
  if (hours.length !== 7) return false;

  const sortedHours = [...hours].sort(
    (a, b) => a.dayOfWeek - b.dayOfWeek,
  );

  const firstDay = sortedHours[0];

  if (!firstDay) return false;

  return sortedHours.every(
    (day, index) =>
      day.dayOfWeek === index &&
      day.isClosed === firstDay.isClosed &&
      day.opensAt === firstDay.opensAt &&
      day.closesAt === firstDay.closesAt,
  );
}


// Get restaurant open/close status
export function getRestaurantStatus(
  setting: RestaurantSetting,
  now: Date,
) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: setting.timezone,
  }).formatToParts(now);

  const weekday =
    parts.find((part) => part.type === "weekday")?.value ?? "";

  const day = weekdays.indexOf(weekday);

  const hour = parts.find(
    (part) => part.type === "hour",
  )?.value;

  const minute = parts.find(
    (part) => part.type === "minute",
  )?.value;

  const time = `${hour}:${minute}`;

  const today = setting.hours.find(
    (item) => item.dayOfWeek === day,
  );

  const yesterday = setting.hours.find(
    (item) => item.dayOfWeek === (day + 6) % 7,
  );

  const openHours = (item?: RestaurantHour) =>
    item && !item.isClosed && item.opensAt && item.closesAt
      ? {
          opensAt: item.opensAt,
          closesAt: item.closesAt,
        }
      : null;

  const currentHours = openHours(today);
  const previousHours = openHours(yesterday);

  // Check today's opening hours
  if (
    currentHours &&
    time >= currentHours.opensAt &&
    (
      currentHours.closesAt < currentHours.opensAt ||
      time < currentHours.closesAt
    )
  ) {
    return true;
  }

  // Check overnight schedule from previous day
  return Boolean(
    previousHours &&
    previousHours.closesAt < previousHours.opensAt &&
    time < previousHours.closesAt,
  );
}
