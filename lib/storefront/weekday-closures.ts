/** Inclusive Israel delivery dates, shared by the picker and the custom-date API. */
export function weekdayClosure(day: string) {
  if (day >= "2027-04-18" && day <= "2027-05-01") {
    return "Regular weekday deliveries resume Sunday, 2 May. For Pesach orders, choose “Pesach” under Shabbos & Yom Tov.";
  }
  if (day >= "2026-09-29" && day <= "2026-10-10") {
    return "We are closed for that date. Please choose a date after 10 October.";
  }
  return "";
}
