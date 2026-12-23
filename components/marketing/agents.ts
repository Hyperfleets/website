// Everything the product pages say about each agent. All loads, people and prices are sample data.

export type Step = { slug: string; at: number; end: number; title: string; copy: string; href?: string; link?: string };

export type Agent = {
  slug: 'ava' | 'zayn' | 'cara' | 'michael';
  name: string;
  role: string;
  menu: string;
  headline: string;
  intro: string;
  steps: Step[];
  alone: string[];
  yours: string[];
  card: { alt: string; height: number };
  handoff: string;
  passes: string;
  questions: [string, string][];
};

const step = (slug: string, at: number, end: number, title: string, copy: string): Step => ({ slug, at, end, title, copy });

const tms: [string, string] = [
  'Do we have to change our TMS?',
  'No. The agents work on top of the TMS you have, and it stays the official record. Some TMS companies have to approve access first, so ask us about yours.',
];
const ready = (name: string): [string, string] => [
  `Can we use ${name} today?`,
  'Not yet. Hyperfleets is still in development, and the video on this page was recorded with sample data. Email us if you’d like to try it early or help shape it.',
];

export const agents: Agent[] = [
  {
    slug: 'ava',
    name: 'Ava',
    role: 'Intake',
    menu: 'Reads the request, enters the load',
    headline: 'Ava reads the request and enters the load.',
    intro: 'She reads load requests from your customers’ emails and asks for anything that’s missing. The finished load goes straight into your TMS.',
    steps: [
      step('ava', 0, 4.4, 'Gets the request', 'Dana emails for a truck, in plain words.'),
      step('ava', 4.4, 9.6, 'Reads it and replies', 'Ava spots that the weight is missing and asks for it.'),
      step('ava', 9.6, 14.4, 'Gets the answer', 'Dana sends the weight and the PO number.'),
      step('ava', 14.4, 26.8, 'Enters the order', 'Order 1048207 is in the TMS, ready for Zayn, and Dana has a confirmation.'),
    ],
    alone: ['Reads load emails', 'Creates the load in your TMS', 'Asks the customer for missing details', 'Sends the confirmation'],
    yours: ['Taking on a new customer', 'A rate below your floor', 'Freight you don’t usually haul'],
    card: { height: 280, alt: 'Ava asks whether to book a Nashville to Chicago load, because the $500 offer is $1.07 a mile and the floor is $2.00. Buttons: Book it, Decline.' },
    handoff: 'Answers the request',
    passes: 'A complete load',
    questions: [
      ['What if the customer leaves something out?', 'Ava replies and asks for it. The load isn’t booked until there’s an answer.'],
      ['What if she isn’t sure what they meant?', 'She doesn’t guess. The request goes to your team with the original message and the part that’s unclear.'],
      tms,
      ready('Ava'),
    ],
  },
  {
    slug: 'zayn',
    name: 'Zayn',
    role: 'Dispatch',
    menu: 'Finds the driver who can make it',
    headline: 'Zayn finds the driver who can make it.',
    intro: 'He checks every driver’s hours, trailer and distance, then recommends one and shows you why. Nothing is booked until you approve.',
    steps: [
      step('zayn', 0, 3, 'Picks up the new order', 'Order 1048207 needs a refrigerated truck in Lebanon by Thursday at 8 AM.'),
      step('zayn', 3, 5.5, 'Checks every truck', 'He goes through all 20 for trailer, location and driving hours.'),
      step('zayn', 5.5, 12.5, 'Explains the pick', 'Sofia Ramirez in truck 226. The 14 trucks he ruled out each have a reason.'),
      step('zayn', 12.5, 20.5, 'Waits for your OK', 'You press Preassign. The order goes to Sofia, who accepts.'),
    ],
    alone: ['Checks hours, trailers and locations', 'Compares real arrival times', 'Prepares the driver’s instructions', 'Updates dispatch once you approve'],
    yours: ['Which driver gets the load', 'Moving a driver off another load', 'Bending one of your own rules'],
    card: { height: 394, alt: 'Zayn recommends Sofia Ramirez for order 1048207 and explains why. Buttons: Preassign, Find another.' },
    handoff: 'Plans the truck',
    passes: 'A driver, booked',
    questions: [
      ['Does Zayn book drivers without asking?', 'No. He recommends a driver, and dispatch approves before anything is sent.'],
      ['Can he follow our own rules?', 'Yes. Rules like “no new drivers on frozen loads” are checked along with hours and trailer type, and you can see each one in his reasoning.'],
      tms,
      ready('Zayn'),
    ],
  },
  {
    slug: 'cara',
    name: 'Cara',
    role: 'Tracking',
    menu: 'Spots delays and tells everyone',
    headline: 'Cara spots the delay and tells everyone.',
    intro: 'She follows each truck from pickup to delivery. When it’s running late, she works out the new arrival time, tells the customer and brings it to you.',
    steps: [
      step('cara', 0, 3.2, 'Follows the truck', 'Every check call lands on the order: arrived, loaded, on the road.'),
      step('cara', 3.2, 8.1, 'Catches the problem', 'A blown tire will take about 2.5 hours to fix.'),
      step('cara', 8.1, 12.8, 'Tells the customer', 'Dana gets the new arrival time, 8:15 PM instead of 5:45.'),
      step('cara', 12.8, 18.7, 'Brings it to you', 'The late order is on your dashboard until you mark it handled.'),
    ],
    alone: ['Follows every load on the road', 'Updates arrival times in your TMS', 'Tells the customer when it changes', 'Files the signed receipt'],
    yours: ['A delivery that will miss its window', 'Anything that costs extra', 'Freight that may be damaged or too warm'],
    card: { height: 164, alt: 'Cara reports that order 1048207 will be late because of a blown tire, with the new arrival time. Button: Mark handled.' },
    handoff: 'Follows the delivery',
    passes: 'Delivered and signed',
    questions: [
      ['Who does Cara contact?', 'The customer, by email, and your dispatch team, on the dashboard and in the TMS.'],
      ['Will customers get a message about every mile?', 'No. Cara writes when something they’re planning around has changed, like the arrival time.'],
      tms,
      ready('Cara'),
    ],
  },
  {
    slug: 'michael',
    name: 'Michael',
    role: 'Billing',
    menu: 'Checks the paperwork, prepares the bill',
    headline: 'Michael checks the paperwork and prepares the bill.',
    intro: 'He compares the signed receipt with the order and the agreed rate. Anything that doesn’t match is flagged before the invoice goes out.',
    steps: [
      step('michael', 0, 4.5, 'Reads the signed receipt', '20 of 22 pallets arrived, and the truck was held for three hours.'),
      step('michael', 4.5, 7.8, 'Builds the invoice', 'Line haul, fuel and $180 for the wait.'),
      step('michael', 7.8, 10.8, 'Flags what’s different', 'The missing pallets and the extra charge are pointed out before anything is sent.'),
      step('michael', 10.8, 19.6, 'Sends it when you say so', 'You press Send invoice. Dana gets it by email and the order is marked Billed.'),
    ],
    alone: ['Reads signed receipts', 'Checks them against the order and the rate', 'Prepares the invoice', 'Notes anything that’s different'],
    yours: ['Sending the invoice', 'Charges that aren’t in the agreed rate', 'A receipt that doesn’t match the order'],
    card: { height: 287, alt: 'Michael asks to send invoice 77311 for $907.54, noting 20 of 22 pallets and $180 of detention. Buttons: Send invoice, Hold.' },
    handoff: 'Prepares the bill',
    passes: 'An invoice to approve',
    questions: [
      ['Does Michael send invoices himself?', 'Not without your OK. He prepares each one and waits for you to press Send.'],
      ['What if some of the freight is missing?', 'He compares the count on the receipt with the order and tells you before the invoice goes out.'],
      tms,
      ready('Michael'),
    ],
  },
];
