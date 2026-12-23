import type { Agent } from './agents';

// Close-ups of the real app, taken with sample data. Sizes are half the image's pixels.
export const details: Record<Agent['slug'], { title: string; copy: string; alt: string; width: number; height: number }> = {
  ava: {
    title: 'She reads it the way your team would.',
    copy: 'Customers don’t write in form fields. Ava picks out what matters and puts it in the right place in the TMS.',
    alt: 'Order 1048207 in the TMS with shipper, consignee, freight and charges filled in.',
    width: 1025, height: 353,
  },
  zayn: {
    title: 'The closest truck isn’t always the one that can make it.',
    copy: 'Ray Pruitt is just down the road in Murfreesboro, but isn’t free until Saturday. Zayn gives you the reason for every truck he rules out, not only the winner.',
    alt: 'Fourteen trucks Zayn ruled out, each with a reason such as the wrong trailer or not enough driving hours.',
    width: 363, height: 462,
  },
  cara: {
    title: 'One load, from the dock to the signature.',
    copy: 'Every update lands on the order in your TMS, so anyone on your team can see where it stands without calling the driver.',
    alt: 'Nine check calls on order 1048207, from pickup to signed delivery, with a blown tire highlighted.',
    width: 1025, height: 385,
  },
  michael: {
    title: 'He reads the receipt, not only the total.',
    copy: 'This one says 20 pallets arrived out of 22, and that the truck was held for three hours. Michael adds the wait to the invoice and points out both before it’s sent.',
    alt: 'The signed delivery receipt for order 1048207, showing 22 pallets sent, 20 received and a three-hour wait.',
    width: 1025, height: 385,
  },
};
