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
  decision: { title: string; facts: [string, string][]; options: { label: string; result: string }[] };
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
  'Not yet. Hyperfleets is still in development, and the video on this page uses sample data. Email us if you’d like to try it early or help shape it.',
];

export const agents: Agent[] = [
  {
    slug: 'ava',
    name: 'Ava',
    role: 'Intake',
    menu: 'Takes the call and enters the load',
    headline: 'Ava takes the call and enters the load.',
    intro: 'She answers the phone, reads load requests and asks for anything that’s missing. The finished load goes straight into your TMS.',
    steps: [
      step('ava', 0, 4, 'Listens to the customer', 'Dana calls for a truck and says it the way she always does.'),
      step('ava', 4, 8.5, 'Fills in the load', 'Pickup, delivery, freight and trailer go into your TMS. The rate comes from Dana’s contract.'),
      step('ava', 8.5, 12.8, 'Asks for what’s missing', 'There’s no dock number, so Ava asks before the call ends.'),
      step('ava', 12.8, 17, 'Saves and confirms', 'The load is ready for dispatch and Dana has it in writing.'),
    ],
    alone: ['Answers calls and reads load emails', 'Creates the load in your TMS', 'Asks the customer for missing details', 'Sends the confirmation'],
    yours: ['Taking on a new customer', 'A price that isn’t in the contract', 'Freight you don’t usually haul'],
    decision: {
      title: 'New customer wants a truck on Friday',
      facts: [['Customer', 'Cedar Lane Bakery'], ['Trip', 'Nashville to Louisville'], ['Why Ava stopped', 'No contract on file']],
      options: [
        { label: 'Send a quote', result: 'Ava replies with your price and holds the load until they accept.' },
        { label: 'Not this time', result: 'Ava lets Cedar Lane know you can’t take it this week.' },
      ],
    },
    handoff: 'Answers the request',
    passes: 'A complete load',
    questions: [
      ['What if the customer leaves something out?', 'Ava asks for it on the call or replies to the email. The missing field stays marked in the load until there’s an answer.'],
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
      step('zayn', 0, 6.2, 'Checks every driver', 'Hours left and trailer type rule out eight of the twelve.'),
      step('zayn', 6.2, 10.9, 'Compares arrival times', 'Ray is closer, but rush hour would make him slower than Marcus.'),
      step('zayn', 10.9, 13.4, 'Asks for your OK', 'You see the pick and the reason, then approve it.'),
      step('zayn', 13.4, 17, 'Tells the driver', 'Marcus gets the pickup details and confirms.'),
    ],
    alone: ['Checks hours, trailers and locations', 'Compares real arrival times', 'Prepares the driver’s instructions', 'Updates dispatch once you approve'],
    yours: ['Which driver gets the load', 'Moving a driver off another load', 'Bending one of your own rules'],
    decision: {
      title: 'No driver fits the Tuesday pickup',
      facts: [['Pickup', 'Memphis, 8:00 AM'], ['Closest fit', 'Ben, free at 9:15 AM'], ['Why Zayn stopped', 'He’d be 75 minutes late']],
      options: [
        { label: 'Ask for 9:15', result: 'Cara asks the shipper for a 9:15 pickup. Ben is held until they answer.' },
        { label: 'Leave it open', result: 'The load stays at the top of your list and Zayn keeps checking for a driver.' },
      ],
    },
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
    intro: 'She follows each truck from pickup to delivery. When it’s running late, she sorts out a new time with the receiver and updates the people waiting on it.',
    steps: [
      step('cara', 0, 4.1, 'Follows the truck', 'Marcus is loaded, on the road and due at 12:45.'),
      step('cara', 4.1, 7.75, 'Notices the slowdown', 'Traffic past Chattanooga adds 20 minutes. The arrival time changes.'),
      step('cara', 7.75, 12.35, 'Checks with the receiver', 'Peachtree Grocers can still take him at 1:05, at Dock 6.'),
      step('cara', 12.35, 17, 'Updates everyone', 'Your TMS, the customer and dispatch all have the new time.'),
    ],
    alone: ['Follows every load on the road', 'Updates arrival times in your TMS', 'Confirms small changes with the receiver', 'Tells the customer and dispatch'],
    yours: ['A delivery that will miss its window', 'Anything that costs extra', 'Freight that may be damaged or too warm'],
    decision: {
      title: 'The Tulsa delivery will miss its window',
      facts: [['Window closes', '4:00 PM'], ['New arrival', '5:10 PM'], ['Why Cara stopped', 'Waiting overnight costs $150']],
      options: [
        { label: 'Book 7 AM', result: 'Cara takes tomorrow’s 7 AM slot, then tells the driver and the customer.' },
        { label: 'I’ll call', result: 'Cara pulls up the receiver’s number and holds her messages until you’re done.' },
      ],
    },
    handoff: 'Follows the delivery',
    passes: 'Delivered and signed',
    questions: [
      ['Who does Cara contact?', 'The people already on the load: the driver, the receiver, the customer and your dispatch team.'],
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
      step('michael', 0, 3.45, 'Gets the signed receipt', 'Marcus sends it from the dock at 1:22 PM.'),
      step('michael', 3.45, 7.35, 'Matches it to the order', '22 pallets, −10°F. The receipt and the order agree.'),
      step('michael', 7.35, 11.95, 'Flags the extra charge', 'A $75 stop isn’t in the agreed rate, so Michael asks you.'),
      step('michael', 11.95, 17, 'Prepares the invoice', '$2,150 with the receipt attached, ready for your OK.'),
    ],
    alone: ['Collects signed receipts', 'Checks them against the order and the rate', 'Prepares the invoice', 'Attaches the paperwork'],
    yours: ['Sending the invoice', 'Charges that aren’t in the agreed rate', 'A receipt that doesn’t match the order'],
    decision: {
      title: 'The receipt is one pallet short',
      facts: [['Order', '22 pallets'], ['Signed for', '21 pallets'], ['Why Michael stopped', 'The count doesn’t match']],
      options: [
        { label: 'Hold it', result: 'The invoice waits while Michael asks the driver for a photo of the load.' },
        { label: 'Bill for 21', result: 'Michael changes the invoice to 21 pallets and notes why.' },
      ],
    },
    handoff: 'Prepares the bill',
    passes: 'An invoice to approve',
    questions: [
      ['Does Michael send invoices himself?', 'No. He prepares them and your billing team sends them.'],
      ['What if a signature is missing?', 'He asks the driver for it and keeps the invoice on hold until it arrives.'],
      tms,
      ready('Michael'),
    ],
  },
];
