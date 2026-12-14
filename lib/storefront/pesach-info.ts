import { CANCELLATIONS, PESACH_RATES } from "./pesach-delivery";

export type Topic = { heading: string; body: string; kashrusLink?: boolean };

export const PESACH_INFO_KEY = "pesach_2027_information";
export const MAX_TOPICS = 30;
export const MAX_HEADING = 60;
export const MAX_BODY = 600;

// Keep a whole topic on one page. The editor uses the same estimate as the
// booklet, including explicit line breaks and words wider than one line.
function lines(text: string, width: number) {
  return text.split("\n").reduce((total, line) => {
    let used = 0;
    let rows = 1;
    for (const word of line.split(/\s+/)) {
      if (used && used + 1 + word.length > width) {
        rows++;
        used = 0;
      }
      used += (used ? 1 : 0) + word.length;
      while (used > width) {
        rows++;
        used -= width;
      }
    }
    return total + rows;
  }, 0);
}

function height(topic: Topic) {
  return 2 * lines(topic.heading, 28) + lines(topic.body, 42) + 2;
}

export function validateTopics(topics: Topic[]) {
  if (!Array.isArray(topics) || topics.length > MAX_TOPICS) return "Please use up to 30 topics.";
  for (const [index, topic] of topics.entries()) {
    if (typeof topic?.heading !== "string" || !topic.heading.trim() || topic.heading.length > MAX_HEADING ||
        typeof topic.body !== "string" || !topic.body.trim() || topic.body.length > MAX_BODY) {
      return `Include a heading and text for topic ${index + 1}.`;
    }
    if (height(topic) > 22) return `Split topic ${index + 1} into shorter topics to fit the printed page.`;
  }
}

export function informationPages(topics: Topic[]) {
  const pages: Topic[][] = [];
  let remaining = 0;
  for (const topic of topics) {
    const size = height(topic);
    if (size > remaining) {
      pages.push([]);
      remaining = 29;
    }
    pages[pages.length - 1].push(topic);
    remaining -= size;
  }
  return pages;
}

export function pesachInformation(delivery: string | null, closes: string | null, extra: Topic[]) {
  const topics: Topic[] = [];
  if (closes) topics.push({ heading: "Ordering", body: `Order by ${closes}. Order online or contact us by phone or WhatsApp on 058‑728‑0062.` });
  if (delivery) topics.push({ heading: "Delivery & pickup", body: `Deliveries start ${delivery}.\n${PESACH_RATES}\nPickup in Beit Shemesh is free.` });
  topics.push(
    { heading: "Scheduling", body: "Select a delivery option when ordering. We’ll confirm your requested date. For both pre-Pesach and Chol Hamoed delivery, place two separate orders." },
    { heading: "Cancellations", body: CANCELLATIONS },
    { heading: "Fresh-frozen food", body: "Our dishes are fresh-frozen, with some exceptions. Please ask us about individual dishes before ordering." },
    { heading: "Kashrus", body: "Palate is under Rabbi Lewin’s Mehadrin supervision. For Pesach-specific questions, please contact us.", kashrusLink: true },
    { heading: "Allergies & ingredients", body: "Our kitchen handles nuts and other allergens. If you have an allergy or avoid garlic, call us before ordering. We cannot guarantee an allergen-free environment." },
  );
  return [...topics, ...extra];
}
