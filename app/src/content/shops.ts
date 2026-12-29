// The example shopfronts. Everything here is made up to show how Savv8 works, and is
// labelled "Example" on the page. No real businesses, and nothing a visitor types is sent.

/** The three things a visitor can change on an example shop. */
export type Slot = "hours" | "menu" | "news";

export type Item = { name: string; price: string };

export type Shop = {
  name: string;
  /** Headline on the shop’s website. */
  title: string;
  /** Button on the shop’s website. */
  button: string;
  /** [now, after the change] */
  hours: [string, string];
  sign: [string, string];
  menuTitle: [string, string];
  items: [Item[], Item[]];
  news: [string, string];
  board: [string, string];
  /** What the owner texts us, and what we say once it’s done. */
  changes: { slot: Slot; text: string; done: string }[];
};

export const cafe: Shop = {
  name: "The Corner Café",
  title: "Breakfast, lunch and good coffee",
  button: "Order to collect",
  hours: ["Open today, 8am to 4pm", "Closed this Monday"],
  sign: ["Open", "Closed Monday"],
  menuTitle: ["Autumn menu", "Winter menu"],
  items: [
    [
      { name: "Tomato soup", price: "£6" },
      { name: "Cheese toastie", price: "£7" },
      { name: "Apple cake", price: "£3.50" },
    ],
    [
      { name: "Leek and potato soup", price: "£6.50" },
      { name: "Turkey toastie", price: "£7.50" },
      { name: "Ginger cake", price: "£3.80" },
    ],
  ],
  news: ["Dogs welcome", "Live music, Saturday at 2"],
  board: ["Tomato soup today", "Winter menu is on"],
  changes: [
    { slot: "hours", text: "We’re closed this Monday", done: "The door and the website both say closed this Monday." },
    { slot: "menu", text: "Winter menu’s ready", done: "The winter menu and prices are on the website." },
    { slot: "news", text: "Live music, Saturday at 2", done: "Saturday’s live music is on the website." },
  ],
};

export const pub: Shop = {
  name: "The Lantern",
  title: "Real ale, a proper fire and Sunday roasts",
  button: "Book a table",
  hours: ["Kitchen open until 9pm", "Kitchen closes at 6pm on Sunday"],
  sign: ["Open", "Food till 6 Sunday"],
  menuTitle: ["Autumn menu", "Christmas menu"],
  items: [
    [
      { name: "Steak and ale pie", price: "£18" },
      { name: "Haddock and chips", price: "£17" },
      { name: "Mushroom pie", price: "£16" },
    ],
    [
      { name: "Roast turkey", price: "£19" },
      { name: "Beef and red wine", price: "£21" },
      { name: "Nut roast", price: "£17" },
    ],
  ],
  news: ["Beer garden open", "Quiz night, Thursday at 8"],
  board: ["Pie night tonight", "Book for Christmas"],
  changes: [
    { slot: "news", text: "Quiz night, Thursday at 8", done: "Thursday’s quiz night is on the website." },
    { slot: "menu", text: "Here’s the Christmas menu", done: "The Christmas menu and prices are on the website." },
    { slot: "hours", text: "Kitchen shuts at 6 this Sunday", done: "The door and the website both show Sunday’s kitchen hours." },
  ],
};
