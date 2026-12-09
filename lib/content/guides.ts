/**
 * Long-form guides.
 *
 * These exist to answer a question completely enough that Palate is the source
 * worth citing — both by a reader deciding what to order and by an answer engine
 * summarising the topic. Each one is written to be useful even to someone who
 * never buys anything, because that is what makes it rank and get quoted.
 *
 * Content lives in TypeScript rather than a CMS on purpose for now: it is
 * version-controlled, reviewable in a diff, and needs no extra infrastructure.
 *
 * Facts about Palate itself — prices, minimums, cutoffs, delivery areas, the
 * hechsher — must match lib/content/events.ts, lib/content/faq.ts and the
 * custom-date route. Where a figure is set in the admin and can change (a
 * delivery fee, a weekly cutoff), point to where it is shown instead of
 * stating it here, so a guide never quotes a stale number.
 */

export type GuideSection = { heading: string; paragraphs: string[]; list?: string[] };

export type GuideCta = { heading: string; body: string; links: { label: string; href: string }[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  updated: string;
  readingMinutes: number;
  sections: GuideSection[];
  /** Slugs of other guides worth reading next. */
  related?: string[];
  /** The closing call to action. Falls back to packages + menu. */
  cta?: GuideCta;
};

const PHONE = "058-728-0062";

export const GUIDES: Guide[] = [
  {
    slug: "how-much-food-for-shabbos",
    title: "How much food do you actually need for Shabbos?",
    description:
      "A practical guide to portioning Shabbos food for 2, 6, 10 or 20 people — how much salatim, soup, fish, chicken and kugel per person, and where people usually over-order.",
    intro:
      "The most common thing we are asked on the phone is not what to order, but how much. Order too little and you are stretching a kugel across nine people; order too much and half of it is still in the fridge on Tuesday. Here is how we work it out.",
    updated: "2026-12-03",
    readingMinutes: 7,
    sections: [
      {
        heading: "Start with how many meals, not how many people",
        paragraphs: [
          "A Shabbos with guests is not one meal, it is two or three. Friday night, lunch, and often shalosh seudos. People plan for the number at the table and forget they are feeding them more than once.",
          "Work out your total portions first: eight people across Friday night and lunch is sixteen main-course portions, not eight. Most over-ordering and under-ordering traces back to this one step.",
        ],
      },
      {
        heading: "The rough per-person guide",
        paragraphs: [
          "These are the numbers we use ourselves when someone asks us to build an order over the phone. They assume a normal Shabbos meal with several dishes, not a single-dish dinner.",
        ],
        list: [
          "Salatim and dips: a 250ml container serves about two people across a meal. Four or five different ones on the table is more generous than one of each for everybody.",
          "Soup: one litre serves three to four as a first course.",
          "Fish: a side of salmon serves about eight as a course; a gefilte fish loaf, about eight to ten slices.",
          "Chicken: allow one to one and a half pieces per adult. A 9x13 pan of six pieces feeds four to six.",
          "Meat: 1.5kg of brisket serves six to eight as the main event, more if there is also chicken.",
          "Kugel and sides: a 9x13 pan serves six to eight alongside other dishes.",
          "Composed salads: a 3-litre container serves eight to ten as a side.",
        ],
      },
      {
        heading: "Worked example: Friday night for ten",
        paragraphs: [
          "Ten adults, one meal, a normal spread. Four or five salatim (so around five 250ml containers), three litres of soup, one side of salmon, two 9x13 pans of chicken or 1.5kg of brisket plus one pan of chicken, two kugels and one large salad.",
          "That looks like a lot written down, and it is roughly right. The mistake people make is doubling the mains and keeping the salatim the same — in practice the starters and sides are what make a table feel full.",
        ],
      },
      {
        heading: "Scaling down: Shabbos for two to four",
        paragraphs: [
          "Small households have the opposite problem: almost everything comes in a size meant for more people. The answer is not to order less of everything, but fewer things. Two or three salatim, one soup, and one main per meal is a full Shabbos for two.",
          "Lean on the dishes that keep: soup, a kugel and a main in sauce will all still be good on Sunday, so a 9x13 pan for two is less wasteful than it sounds. Salatim and green salads are the things to buy small.",
        ],
      },
      {
        heading: "Scaling up: twenty or more",
        paragraphs: [
          "Past about fifteen people, the per-person numbers start to come down, because a bigger table means more dishes and nobody takes a full portion of each. Use the guide above for the first ten, then add roughly three-quarters as much again for every further ten.",
          "Add variety rather than volume. A third main or a second kind of kugel does more for a table of twenty-five than a fourth pan of the same chicken.",
        ],
      },
      {
        heading: "Shalosh seudos",
        paragraphs: [
          "Shalosh seudos is lighter than people remember. Challah, a few salatim, a fish and one composed salad is usually plenty, and much of it can be what was left at lunch. If you are buying for it separately, plan on about a third of a lunch.",
        ],
      },
      {
        heading: "Where people usually go wrong",
        paragraphs: [
          "Three patterns come up again and again. Ordering one main per person, when a mixed table of chicken and meat means nobody eats a full portion of either. Under-ordering salatim, which are the cheapest way to make a table look abundant. And forgetting shalosh seudos entirely, then raiding the lunch leftovers.",
          "If you would rather not do this arithmetic at all, our packages are built to serve the number of people they name, with the balance between courses already worked out.",
        ],
      },
    ],
    related: ["reheating-your-order", "storing-and-freezing-leftovers", "hosting-a-three-day-yom-tov"],
  },
  {
    slug: "reheating-your-order",
    title: "Reheating your Palate order for Shabbos",
    description:
      "How to reheat each type of dish — trays, soups, kugels, fish and salatim — including what to do before candle lighting, reheating from frozen, and what should never be heated.",
    intro:
      "Everything we send is cooked and ready; the only job left is getting it hot without drying it out. This is dish by dish, plus what to do on Friday afternoon.",
    updated: "2026-12-03",
    readingMinutes: 5,
    sections: [
      {
        heading: "Before Shabbos",
        paragraphs: [
          "Take what you need out of the fridge about half an hour before you plan to heat it. Food that goes into the oven fridge-cold takes far longer and dries at the edges while the middle catches up.",
          "Heat covered at 160°C. Most 9x13 trays take 25 to 40 minutes. Keep the foil on — it is what stops the surface drying — and only take it off for the last five minutes if you want a crisper top.",
        ],
      },
      {
        heading: "Dish by dish",
        paragraphs: ["A few dishes want slightly different handling."],
        list: [
          "Chicken and meat in sauce: covered, 160°C, 30 to 40 minutes. Spoon some sauce over before it goes in.",
          "Schnitzel and anything crumbed: uncovered so it stays crisp, 180°C, 15 to 20 minutes.",
          "Kugels: covered, 160°C, 30 minutes. Potato kugel takes the longest.",
          "Soup: gently on the hob rather than the oven, and stir it as it comes up to heat.",
          "Salmon: it is already cooked through. Ten to fifteen minutes covered at 150°C is plenty — any more and it tightens.",
          "Rice and grains: add a couple of spoons of water, cover tightly and heat at 160°C for about 20 minutes.",
          "Salatim, dips and composed salads: serve cold, straight from the fridge. Never heat these.",
        ],
      },
      {
        heading: "Reheating from frozen",
        paragraphs: [
          "Thaw in the fridge overnight rather than on the counter, then reheat as above. A tray that goes into the oven still frozen will need close to double the time and tends to dry at the edges before the centre is hot.",
          "If you are short of time, a frozen 9x13 tray can go in covered at 150°C for about an hour; check the middle is properly hot before serving. Soups can be warmed straight from frozen in a pot over a low flame.",
        ],
      },
      {
        heading: "Is it hot enough?",
        paragraphs: [
          "The centre of the tray is the last place to heat up. Push a knife into the middle for a few seconds — it should come out hot to the touch. If you have a thermometer, aim for 75°C in the centre.",
        ],
      },
      {
        heading: "On Shabbos itself",
        paragraphs: [
          "Transfer whatever you want hot for lunch onto your blech or hotplate before candle lighting, according to your family's practice. A tray that has been on a hotplate for hours will dry out, so a little extra sauce or a splash of water under the foil before Shabbos comes in makes a real difference.",
          "Stack sensibly: wetter dishes like meat in sauce do well on the hottest part of the plata, while kugels and rice are happier at the edge.",
          "If you are unsure about anything halachically, ask your rav — we are cooks, not poskim.",
        ],
      },
    ],
    related: ["storing-and-freezing-leftovers", "hosting-a-three-day-yom-tov", "how-much-food-for-shabbos"],
  },
  {
    slug: "planning-a-kiddush",
    title: "Planning a kiddush: quantities, timing and what actually gets eaten",
    description:
      "How to plan a shul kiddush or simcha spread — what to serve, how much per person, and the practical timing that keeps the food looking good until the end.",
    intro:
      "A kiddush is a different problem from a Shabbos meal. People graze standing up, they eat far less than they would sitting down, and the table has to look untouched an hour after it opened. Here is how we plan them.",
    updated: "2026-12-03",
    readingMinutes: 6,
    sections: [
      {
        heading: "How much people actually eat standing up",
        paragraphs: [
          "Plan on about half of what the same person would eat sitting at a table. What matters much more than volume is variety and how the table looks — a kiddush with six well-presented things beats one with three big trays.",
          "For a shul kiddush of fifty, we would typically build around four or five salatim with fresh bread, a substantial meat item like deli roll or cigars, one composed salad, a kugel cut small, and something sweet.",
        ],
      },
      {
        heading: "Count the crowd honestly",
        paragraphs: [
          "Shul kiddushes are notoriously hard to count. A useful rule: take the number of families you expect, multiply by three, and assume the children will eat as much as the adults where cake and kugel are concerned.",
          "If it is a bar mitzvah or aufruf kiddush, expect more than the regular Shabbos crowd — guests come specifically, and they stay longer.",
        ],
      },
      {
        heading: "The things that always run out first",
        paragraphs: [
          "Anything you can pick up without a plate goes first: cigars, deli roll, anything cut into squares. Dips with fresh bread go quickly too. Composed salads that need a fork and a plate go slowest.",
          "If budget is tight, put it into the handheld items and keep the fork-and-plate dishes modest. It will feel more generous for the same money.",
        ],
      },
      {
        heading: "Hot food at a kiddush",
        paragraphs: [
          "Cholent and hot kugel make a kiddush, but only if they can stay hot without being cooked on Shabbos. That means arranging with the shul in advance where the food will sit from Friday afternoon, and on what. Ask your rav and the shul gabbai about their practice before you plan around it.",
        ],
      },
      {
        heading: "Timing and presentation",
        paragraphs: [
          "Cut kugels and anything sliced before it goes out, not during. A tray that has to be cut in front of people looks picked-over within minutes.",
          "Hold back roughly a fifth of each item and refill part-way through rather than putting everything out at once. It costs nothing and the table looks full at the end rather than raided.",
          "If you tell us the headcount and the room, we will tell you honestly what we would order, including where to spend less.",
        ],
      },
    ],
    related: ["how-much-food-for-shabbos", "planning-a-bris", "planning-sheva-brachos"],
    cta: {
      heading: "Planning a kiddush or a Shabbos simcha?",
      body: `Tell us the headcount and the shul, and we will put the order together with you. Call or WhatsApp ${PHONE}.`,
      links: [
        { label: "Shabbos simcha catering", href: "/catering/shabbos-simcha" },
        { label: "Browse the menu", href: "/shabbos" },
      ],
    },
  },
  {
    slug: "planning-a-bris",
    title: "Planning a bris: what to serve, how much, and what to sort out first",
    description:
      "A practical bris planning guide — how many guests to expect, what a morning bris buffet needs, how much food per person, and what to arrange in the first 48 hours.",
    intro:
      "A bris is the simcha with the least notice. You usually have a week, sometimes less, a new baby at home, and a date that depends on the baby's health. This is what we tell parents who call us in that week.",
    updated: "2026-12-03",
    readingMinutes: 6,
    sections: [
      {
        heading: "What to sort out first",
        paragraphs: [
          "The mohel and the shul or hall come first, because they fix the time and the room. Food comes second — but it is the thing people leave too late, and it is the easiest to hand off entirely.",
          "A bris can be postponed if the baby is not well enough. Tell your caterer up front that the date may move, so you can agree in advance what happens if it does.",
        ],
        list: [
          "Confirm the mohel and the time.",
          "Book the room, and ask what the hall provides — tables, urns, a fridge, an oven.",
          "Decide meat or dairy. Most morning brissim are dairy, which is simpler and what guests expect at that hour.",
          "Send one message with the time and address to the people you want there. The guest count follows from that.",
        ],
      },
      {
        heading: "How many people will come",
        paragraphs: [
          "Morning brissim draw a crowd that comes in, eats quickly and leaves for work, so plan on more people than you would invite to a dinner but on them eating less. A weekday-morning bris in shul often draws the regular minyan on top of family and friends.",
          "If you are unsure, order for the family and close friends you know are coming, plus about a quarter again for the people who will turn up after shacharis.",
        ],
      },
      {
        heading: "What a morning bris buffet needs",
        paragraphs: [
          "Breakfast food that people can eat standing, with one plate and one hand. Bagels or rolls with spreads, egg and tuna salads, a couple of green salads, something hot if you can, and pastries with coffee. Hot drinks matter more than people expect at eight in the morning.",
          "A live station — fresh omelets or pancakes — turns a standard buffet into something guests remember, and keeps children busy.",
        ],
      },
      {
        heading: "How much per person",
        paragraphs: [
          "For a standing breakfast buffet, allow about half a bagel or roll and two or three spoons of each spread per guest, and a 9x13 pan of a hot dish such as pasta or quiche for every fifteen to twenty people. Pastries go quickly; allow two small ones per person.",
        ],
      },
      {
        heading: "How our bris catering works",
        paragraphs: [
          "Our bris packages are a full-service dairy buffet: food, premium disposables, tablecloths, setup and breakdown, décor and a balloon centrepiece, and hot and cold drink stations. Pricing is ₪80 per person, with a minimum of 100 guests; live stations and extras such as smoked salmon, pasta trays and salads are priced separately.",
          `Call or WhatsApp ${PHONE} as soon as you know roughly when it will be, and tell us if the date might still move — we will plan around it with you.`,
        ],
      },
    ],
    related: ["planning-a-kiddush", "planning-sheva-brachos", "weekday-orders"],
    cta: {
      heading: "Have a bris coming up?",
      body: `See the bris packages, live stations and add-ons, or call ${PHONE} and we will plan it with you.`,
      links: [
        { label: "Bris catering", href: "/catering/bris" },
        { label: "Dairy menu", href: "/dairy" },
      ],
    },
  },
  {
    slug: "planning-sheva-brachos",
    title: "Hosting a sheva brachos: menu, quantities and timing",
    description:
      "How to host a sheva brachos at home — how many people to plan for, a menu that works for a seated evening meal, quantities, and how to order for a weekday date.",
    intro:
      "Sheva brachos are often hosted by friends and family rather than the couple's parents, at short notice, on a weeknight, in someone's living room. That is a lot to cook after work. Here is how to plan one without spending the day in the kitchen.",
    updated: "2026-12-03",
    readingMinutes: 5,
    sections: [
      {
        heading: "Who comes, and how many",
        paragraphs: [
          "The full sheva brachos need a minyan, and on most nights a panim chadashos — a guest who was not at the wedding — so the guest list is shaped by those two things; ask your rav if you are unsure. Most home sheva brachos are twenty to forty people; ask the couple who they want there before you plan food.",
          "Confirm the count the day before. Guest lists for sheva brachos change more than for almost any other meal.",
        ],
      },
      {
        heading: "A menu that works",
        paragraphs: [
          "It is a seated meal with speeches, so food should be easy to serve in courses and hold well while people talk. A reliable shape:",
        ],
        list: [
          "Challah and four or five salatim on the table as people sit down.",
          "A fish course — salmon is easiest, served at room temperature.",
          "Soup if it is winter; a composed salad if it is summer.",
          "Two mains, usually one chicken and one meat, with two sides such as a kugel and roasted vegetables or rice.",
          "Dessert and coffee during the speeches and before bentching.",
        ],
      },
      {
        heading: "Quantities for a seated meal",
        paragraphs: [
          "Use the same numbers as a Shabbos meal: about one 250ml container of each salatim per two people, a side of salmon per eight, one and a half pieces of chicken per adult, and a 9x13 pan of each side per six to eight. For thirty people that is roughly four pans of chicken, or three pans plus 2kg of meat, and four or five pans of sides.",
        ],
      },
      {
        heading: "Timing on the night",
        paragraphs: [
          "Sheva brachos run long, so keep the mains in a low oven (around 120°C, covered) until the fish course is cleared rather than heating everything at once. Have someone who is not hosting do the plating and clearing; it lets the host sit at the table.",
        ],
      },
      {
        heading: "Ordering for a weekday date",
        paragraphs: [
          "Most sheva brachos fall on weeknights. On our site, choose Weekday order when you pick your date: you can order for any Sunday to Thursday at least two days ahead, and the full menu is available. For a Shabbos sheva brachos, choose that Shabbos from the regular list instead.",
          `For a larger sheva brachos in a hall, with service and setup, call ${PHONE} and we will quote it.`,
        ],
      },
    ],
    related: ["weekday-orders", "how-much-food-for-shabbos", "reheating-your-order"],
    cta: {
      heading: "Hosting a sheva brachos?",
      body: "Pick Weekday order when you choose your date, and order the whole meal — at least two days ahead.",
      links: [
        { label: "Browse the menu", href: "/shabbos" },
        { label: "See packages", href: "/packages" },
      ],
    },
  },
  {
    slug: "weekday-orders",
    title: "Ordering for a weekday: simchas, guests and ordinary Tuesdays",
    description:
      "How Palate weekday orders work — any Sunday to Thursday, at least two days in advance — and what people use them for, from a bris or sheva brachos to a week of meals for a new mother.",
    intro:
      "Our menu is built around Shabbos and Yom Tov, but plenty of the food people need is for a Tuesday. A weekday order lets you pick your own date instead of one of the Shabbos windows.",
    updated: "2026-12-03",
    readingMinutes: 3,
    sections: [
      {
        heading: "How it works",
        paragraphs: [
          "When you choose your order date — before you shop, or at checkout — pick Weekday order and choose the date you need. The same menu, delivery areas and pickup options apply as for Shabbos.",
        ],
        list: [
          "Any Sunday to Thursday.",
          "At least two days in advance: orders for a date close at 23:59 two days before it. Ordering on a Sunday, the earliest date is Tuesday.",
          "Up to six months ahead, if you want to book early for a simcha.",
          "Friday and Shabbos orders go through the regular Shabbos dates instead.",
        ],
      },
      {
        heading: "What people use it for",
        paragraphs: ["The common ones, roughly in order of how often we see them:"],
        list: [
          "Sheva brachos, which almost always fall on weeknights.",
          "Meals for a new mother, or a family going through a hard week.",
          "A shiva house, where neighbours and friends are organising meals.",
          "Guests arriving midweek, a yahrzeit seudah, or a siyum.",
          "Office lunches and meetings that need more than sandwiches.",
        ],
      },
      {
        heading: "Sending food to someone else",
        paragraphs: [
          "Put their address and phone number at checkout, and your own name and email so the confirmation comes to you. Use the delivery notes for anything the driver needs to know — a building code, a floor, or that the house should not be phoned.",
        ],
      },
      {
        heading: "If you need it sooner",
        paragraphs: [
          `Two days is what the kitchen needs to plan, shop and cook. If something has come up and you need food tomorrow, call ${PHONE} — we will tell you honestly whether we can fit it in.`,
        ],
      },
    ],
    related: ["sending-meals-to-a-shiva-house", "planning-sheva-brachos", "planning-a-bris"],
    cta: {
      heading: "Need food for a weekday?",
      body: "Start an order and choose Weekday order when you pick your date.",
      links: [
        { label: "Browse the menu", href: "/shabbos" },
        { label: "Delivery areas", href: "/delivery" },
      ],
    },
  },
  {
    slug: "sending-meals-to-a-shiva-house",
    title: "Sending meals to a shiva house: what helps, and what to avoid",
    description:
      "A practical, respectful guide to sending food to a shiva house — what to send, how much, how to coordinate with others, and the small things that make it easier for the family.",
    intro:
      "When someone is sitting shiva, feeding them is one of the few practical things friends can do. It is also easy to get wrong — too much of one thing, food that needs work, or six people sending lunch on the same day. This is what we have learned from the families we deliver to.",
    updated: "2026-12-03",
    readingMinutes: 5,
    sections: [
      {
        heading: "Coordinate before you send",
        paragraphs: [
          "Most shiva houses end up with a friend or neighbour organising meals, often with a shared sign-up list. Find that person first. It means the family gets dinner every night instead of three dinners on Monday and none on Wednesday.",
          "Ask how many people are eating. It is usually more than the immediate family: siblings from out of town, children, and the people helping in the house.",
        ],
      },
      {
        heading: "What to send",
        paragraphs: [
          "Food that needs nothing more than heating, in trays that can be thrown away. Nobody in a shiva house should be washing your dishes or remembering to return them.",
        ],
        list: [
          "A complete meal rather than a single dish: a main, a starch, a vegetable and a salad.",
          "Food that is easy to eat at odd hours — mourners rarely eat at regular mealtimes.",
          "Plain food over rich food. Simple chicken, rice and roasted vegetables get eaten; elaborate dishes often do not.",
          "Something for the morning: rolls, spreads, cut vegetables and fruit for the visitors' table.",
        ],
      },
      {
        heading: "How much",
        paragraphs: [
          "Ask the organiser for the number, then order as you would for a normal weekday dinner — about one and a half pieces of chicken per adult and a 9x13 pan of each side per six to eight people. Shiva houses are usually over-supplied with cake and under-supplied with vegetables.",
        ],
      },
      {
        heading: "The practical details",
        paragraphs: [
          "Label everything with what it is and how to heat it. Deliver at a time the organiser suggests, and do not expect the family to come to the door — leave it with whoever is helping. A short note saying who sent it is enough; it does not need a reply.",
          "Note that customs differ about the first meal after the funeral, the seudas havra'ah, which is traditionally provided by others. If you are asked to provide it, ask the family or their rav what they would like.",
        ],
      },
      {
        heading: "Ordering from us for a shiva house",
        paragraphs: [
          "Choose Weekday order when you pick your date, put the shiva house address in the delivery address, and use the delivery notes for who to leave it with. Orders need to be in two days ahead; if the timing is tighter than that, call us and we will do what we can.",
          `If you are organising meals for the whole week, call ${PHONE} and we can set up the deliveries together.`,
        ],
      },
    ],
    related: ["weekday-orders", "storing-and-freezing-leftovers", "how-much-food-for-shabbos"],
    cta: {
      heading: "Sending a meal?",
      body: "Choose Weekday order and the shiva house address at checkout, at least two days ahead.",
      links: [
        { label: "Browse the menu", href: "/shabbos" },
        { label: "Delivery areas", href: "/delivery" },
      ],
    },
  },
  {
    slug: "hosting-a-three-day-yom-tov",
    title: "Hosting a three-day Yom Tov: planning six meals without losing your mind",
    description:
      "How to plan food for a three-day Yom Tov (Yom Tov followed by Shabbos) — counting meals, ordering in advance, fridge space, and keeping food fresh until the last meal.",
    intro:
      "When Yom Tov runs straight into Shabbos, you are feeding people for six meals or more, with no chance to shop in between. It is the most logistics-heavy cooking of the year. Here is how to plan it.",
    updated: "2026-12-03",
    readingMinutes: 6,
    sections: [
      {
        heading: "Write down every meal",
        paragraphs: [
          "Before deciding what to make or order, list each meal with who is at it. Guests come and go across a three-day Yom Tov, and the numbers can swing from four to twenty between one meal and the next.",
          "Then mark which meals are the big ones — usually the first night and the Shabbos day meal — and which can be lighter or built from leftovers.",
        ],
      },
      {
        heading: "Plan the leftovers on purpose",
        paragraphs: [
          "Over three days, something will be left from every meal. Instead of fighting that, plan for it: order a little more of the dishes that keep well and serve them again two meals later, and buy the fresh things — salads, fish, desserts — meal by meal.",
        ],
        list: [
          "Keeps well across three days: soups, kugels, meat and chicken in sauce, rice and roasted vegetables.",
          "Best within a day or two: salatim, composed salads, fish, anything crumbed or fried.",
          "Order separately for each big meal: green salads and anything you want to taste freshly made.",
        ],
      },
      {
        heading: "Fridge space is the real limit",
        paragraphs: [
          "The most common problem we hear about is not quantity, it is where to keep it. Clear the fridge before Yom Tov, borrow space from a neighbour, or use a second fridge if you have one. Foil trays stack well when the lids are flat; soups take far less room in containers than in pots.",
          "Keep a written list on the fridge door of what is inside. It saves a lot of opening and searching, and it stops a tray of kugel being found on Sunday.",
        ],
      },
      {
        heading: "Heating across Yom Tov and Shabbos",
        paragraphs: [
          "The halachos of heating food on Yom Tov, and of preparing on Yom Tov for Shabbos, are different from an ordinary Shabbos — including the eruv tavshilin made before Yom Tov. Ask your rav how your family should handle it before Yom Tov, not on the day.",
          "Practically, food that can be heated simply and in its own tray makes the whole three days easier, whatever your family's practice.",
        ],
      },
      {
        heading: "Ordering for Yom Tov",
        paragraphs: [
          "We publish a Yom Tov menu and order dates ahead of each chag, and each date shows when it closes. Order as early as you can — before a long Yom Tov, everyone is ordering at once.",
        ],
      },
    ],
    related: ["storing-and-freezing-leftovers", "reheating-your-order", "how-much-food-for-shabbos"],
    cta: {
      heading: "Planning for Yom Tov?",
      body: "See the holiday menus and order dates as soon as they open.",
      links: [
        { label: "Holiday menus", href: "/holidays" },
        { label: "See packages", href: "/packages" },
      ],
    },
  },
  {
    slug: "storing-and-freezing-leftovers",
    title: "Storing and freezing leftovers: what keeps, what freezes, and what to throw away",
    description:
      "How long Shabbos and Yom Tov leftovers keep in the fridge, which dishes freeze well and which do not, and how to freeze and thaw them safely.",
    intro:
      "Almost every Shabbos ends with something left over. Most of it is perfectly good on Sunday, some of it freezes beautifully, and a few things are best not kept at all. Here is how to tell which is which.",
    updated: "2026-12-03",
    readingMinutes: 4,
    sections: [
      {
        heading: "Get it into the fridge quickly",
        paragraphs: [
          "Cooked food should go back into the fridge within about two hours of being served. Food left on a hotplate or the table all afternoon is the main reason leftovers go off early.",
          "Cover trays tightly, or move food into smaller containers so it cools faster. A deep pot of soup can take hours to cool in the middle; split it up.",
        ],
      },
      {
        heading: "How long things keep in the fridge",
        paragraphs: ["As a general guide, cooked food is best eaten within three to four days. Some things are shorter:"],
        list: [
          "Chicken, meat, kugels, rice and roasted vegetables: three to four days.",
          "Soups: three to four days; bring them fully to the boil when reheating.",
          "Fish: one to two days.",
          "Salatim and dips: as long as they look and smell fresh, usually three to five days — but always use a clean spoon, as a spoon that has touched bread or other food shortens their life.",
          "Green and composed salads: the same day or the next, once dressed.",
        ],
      },
      {
        heading: "What freezes well",
        paragraphs: [
          "Freezing is best done as soon as you know you will not eat something in the next day or two, not on day four.",
        ],
        list: [
          "Soups (without noodles — add those fresh).",
          "Chicken and meat in sauce, and brisket in its gravy.",
          "Kugels, especially lokshen and vegetable kugels.",
          "Cholent, portioned into containers.",
          "Challah, wrapped well.",
        ],
      },
      {
        heading: "What does not freeze well",
        list: [
          "Salads and anything with fresh vegetables.",
          "Mayonnaise-based dips and salads, which separate.",
          "Schnitzel and anything crumbed, which goes soft.",
          "Potatoes in large pieces, which turn grainy; mashed or in a kugel is fine.",
          "Cooked fish, which dries out on reheating.",
        ],
        paragraphs: [],
      },
      {
        heading: "Freezing and thawing",
        paragraphs: [
          "Let food cool before it goes into the freezer, label it with what it is and the date, and use it within two to three months for the best quality. Thaw in the fridge overnight, then reheat until it is hot right through the centre. Do not refreeze food that has already been frozen and thawed.",
        ],
      },
    ],
    related: ["reheating-your-order", "hosting-a-three-day-yom-tov", "how-much-food-for-shabbos"],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
