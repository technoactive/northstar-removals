/**
 * Moving hints, tips and guidance, edited from Denis' brochure
 * ("Northstar Removals Hints, Tips and Guidance"). The brochure's 15 tips are
 * all here, regrouped into the three stages of a move.
 *
 * This is the single source for /hints-and-tips and for llms-full.txt. The
 * insurance figures and the exclusions list are Northstar's own wording:
 * check with the client before changing either.
 */

export type Tip = {
  title: string;
  body: string;
  /** Optional link to the service the tip mentions. */
  link?: { label: string; href: string };
};

export type TipGroup = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  tips: Tip[];
};

export const tipGroups: TipGroup[] = [
  {
    id: "planning",
    eyebrow: "Before you move",
    title: "Plan ahead",
    intro:
      "The moves that go smoothly are the ones planned early. Start here, as soon as you know you are moving.",
    tips: [
      {
        title: "Start with a moving checklist",
        body: "Write a simple checklist at the outset. It keeps you organised from booking your removal company through to arranging utilities. Decide early whether you want extra services, such as packing or specialist handling for fragile and delicate items.",
      },
      {
        title: "Book your removal company early",
        body: "Book as soon as you have exchanged and have a definite completion date. If you are not there yet, talk to us anyway, especially in spring and summer, and we can pencil in provisional dates. If your dates are flexible, ask about moving on a quieter day at a reduced rate.",
        link: { label: "Request a free quotation", href: "/contact-us" },
      },
      {
        title: "Declutter before you pack",
        body: "Sort your belongings into keep, sell, donate or discard before a single box is packed. Less to move makes packing and unpacking much easier, and it lowers the cost of the move as well.",
      },
      {
        title: "Check your insurance cover",
        body: "Speak to your household insurer first, as your policy may already cover the move. If it does not, Northstar offers fully comprehensive cover of up to £25,000 or £50,000 per vehicle load for your furniture and effects. Tell us about any item worth more than £3,000 so that it is fully protected.",
      },
      {
        title: "Arrange utilities and redirect your post",
        body: "Arrange for water, gas and electricity to be closed off at your old address and up and running at the new one. Set up a Royal Mail redirection, for up to a year, so that no bills or documents go missing. Photograph the meters at both properties for accurate readings. Our crew will help you with this where they can, the water meter especially.",
      },
      {
        title: "Consider storage",
        body: "If there is a gap between leaving your old home and moving into the new one, we can store your belongings securely until you are ready for them, on flexible terms.",
        link: { label: "Storage solutions", href: "/storage-solutions" },
      },
    ],
  },
  {
    id: "packing",
    eyebrow: "Packing",
    title: "Pack and protect",
    intro:
      "Good packing protects your belongings and makes delivery quicker. Do as much or as little of it yourself as you like.",
    tips: [
      {
        title: "Use quality packing materials",
        body: "Good materials are what keep your belongings safe. We supply strong, high-quality cartons: small boxes for heavy items such as books, larger boxes for lighter things, wardrobe cartons with a rail for hanging clothes, and specialist cartons for china and glassware.",
        link: { label: "Packing service and materials", href: "/packing-service" },
      },
      {
        title: "Pack efficiently",
        body: "Doing your own packing saves money. Many customers pack the straightforward items and have us pack only the breakables, as fragile and delicate items are best left to professionals. Label every box clearly with the room it belongs to, so that delivery is quicker and better organised.",
      },
      {
        title: "Protect fragile and valuable items",
        body: "For antiques, fine art and heirlooms, consider our White Glove Service, which includes bespoke packing, export wrapping and crating. If you pack these items yourself, use extra packaging so that they stay secure in the vehicle.",
        link: { label: "White Glove Service", href: "/white-glove-service" },
      },
      {
        title: "Prepare furniture and appliances",
        body: "Dismantle self-assembly furniture before moving day where necessary. We can dismantle flat-pack and system furniture for you at reasonable rates. Fridges, washing machines and cookers should be disconnected, drained and cleaned before the move.",
      },
      {
        title: "Clear attics, lofts and sheds",
        body: "These are the spaces most easily overlooked. Empty and organise them before moving day, and remove anything hazardous: flammable substances cannot be transported.",
      },
    ],
  },
  {
    id: "moving-day",
    eyebrow: "Moving day and after",
    title: "Move in and settle",
    intro:
      "A little preparation in the last few days makes the first night in your new home far more comfortable.",
    tips: [
      {
        title: "Pack an essentials box",
        body: "Keep one box for everything you will need as soon as you arrive: toiletries, a change of clothes, snacks, medication and important documents. You can then settle in without digging through unpacked boxes.",
      },
      {
        title: "Get ready for moving day",
        body: "In the days before the move, set aside clothing, toiletries and anything needed for children or pets. Snacks and drinks for everyone involved are a good idea too.",
      },
      {
        title: "Unpack room by room",
        body: "Start with the rooms you use most, the kitchen first, so that your new home works from day one. If you have booked our unpacking service, we unpack for you and take away the used packing materials.",
      },
      {
        title: "Set up your home comforts",
        body: "Once the unpacking is done, make up the beds and set up your kitchenware and electronics. Then you can relax and settle into your new home.",
      },
    ],
  },
];

/** Items Northstar's insurance does not cover, as listed in the brochure. */
export const insuranceExclusions = [
  "Jewellery",
  "Watches",
  "Precious stones",
  "Money and coins",
  "Bullion",
  "Deeds, bonds and securities",
  "Stamps",
  "Furs",
  "Tobacco and cigars",
];

export const tipCount = tipGroups.reduce((n, g) => n + g.tips.length, 0);
