/** Pesach 5787. Only the standard component qualifies for free delivery. */
export const STANDARD = 120;
export const FREE_OVER = 3500;
export const SPECIFIC = 100;
export const CHOL_HAMOED = 350;
export const STANDARD_TERMS = `Standard delivery is ₪${STANDARD}, free on food orders over ₪${FREE_OVER.toLocaleString("en-US")}.`;
export const CANCELLATIONS = "No cancellations after Rosh Chodesh Nissan ends on Thursday evening, 8 April 2027 (Israel time).";
export const PESACH_RATES = `${STANDARD_TERMS} A specific date adds ₪${SPECIFIC} even when standard delivery is free. Chol Hamoed delivery is a flat ₪${CHOL_HAMOED}, with the date arranged separately.`;

// Requests only, from the first delivery through erev Pesach, excluding Shabbos.
export const REQUEST_DATES = ["2027-04-14", "2027-04-15", "2027-04-16", "2027-04-18", "2027-04-19", "2027-04-20", "2027-04-21"];

export type PesachDelivery = { kind: "standard" } | { kind: "specific"; date: string } | { kind: "chol-hamoed" };

export function validDelivery(value: unknown): value is PesachDelivery {
  if (!value || typeof value !== "object" || !("kind" in value)) return false;
  if (value.kind === "specific") return "date" in value && typeof value.date === "string" && REQUEST_DATES.includes(value.date);
  return (value.kind === "standard" || value.kind === "chol-hamoed") && !("date" in value);
}

export function requestDateLabel(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", month: "short", day: "numeric", timeZone: "Asia/Jerusalem" });
}

export function pesachDeliveryLabel(option: PesachDelivery) {
  if (option.kind === "chol-hamoed") return "Chol Hamoed · date to arrange";
  if (option.kind === "specific") return `Requested ${requestDateLabel(option.date)} · subject to confirmation`;
  return "Standard delivery from 14 April";
}

export function pesachFeeAgorot(subtotalAgorot: number, option: PesachDelivery) {
  if (option.kind === "chol-hamoed") return CHOL_HAMOED * 100;
  const base = subtotalAgorot > FREE_OVER * 100 ? 0 : STANDARD;
  return (base + (option.kind === "specific" ? SPECIFIC : 0)) * 100;
}

/** Store only the selected service and an allowed date. Fee always comes from the food total. */
export function deliveryRecord(option: PesachDelivery, subtotalAgorot: number) {
  return {
    kind: option.kind,
    ...(option.kind === "specific" ? { date: option.date } : {}),
    fee: pesachFeeAgorot(subtotalAgorot, option) / 100,
  };
}
