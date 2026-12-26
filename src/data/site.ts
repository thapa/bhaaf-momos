// Everything the shop owner would change lives here. All of it is provisional:
// Bhaaf is a fictional shop. No component hard-codes these values.
export const SHOP = {
  name: 'Bhaaf',
  wordmark: 'BHAAF',
  gurmukhi: 'ਭਾਫ਼',
  tagline: 'Lift the lid.',
  address: 'Westvilla, Dinanagar, Punjab',
  hours: '4 pm to 10:30 pm, every day',
  // International format without "+", for example '919800000000'. Empty = demo mode.
  whatsapp: '',
  // Full map link. Empty = the button copies the address instead.
  mapUrl: '',
};

// Used by the top bar, the phone menu and the footer.
export const LINKS = [['Menu', '#styles'], ['Combos', '#counter'], ['Chutney', '#chutney'], ['Folds', '#folds'], ['Find us', '#find-us']];

export const STYLES = [
  { id: 'steamed', name: 'Steamed', line: 'The original. Nothing to hide behind.', half: 60, full: 110, ground: '#C4161C', text: '#FFF7EC' },
  { id: 'fried', name: 'Fried', line: 'Same momo, louder.', half: 70, full: 130, ground: '#F2B705', text: '#170E0D' },
  { id: 'tandoori', name: 'Tandoori', line: 'Punjab got involved.', half: 90, full: 170, ground: '#E8551F', text: '#170E0D' },
  { id: 'kurkure', name: 'Kurkure', line: 'Crunch you can hear across the gali.', half: 90, full: 160, ground: '#8CCB5E', text: '#170E0D' },
  { id: 'afghani', name: 'Afghani', line: 'Cream, pepper, silence.', half: 100, full: 190, ground: '#F3E6CF', text: '#170E0D' },
];

export const FILLINGS = [
  { id: 'veg', name: 'Veg', add: 0, veg: true },
  { id: 'paneer', name: 'Paneer', add: 20, veg: true },
  { id: 'chicken', name: 'Chicken', add: 30, veg: false },
];

export const SIZES = [
  { id: 'half', name: 'Half plate', pieces: 5 },
  { id: 'full', name: 'Full plate', pieces: 10 },
];

export const HEAT = [
  { id: 'halki', name: 'Halki', gloss: 'mild', line: 'For cousins visiting from Delhi.', level: 18 },
  { id: 'theek', name: 'Theek', gloss: 'just right', line: 'You can still taste the momo.', level: 42 },
  { id: 'tez', name: 'Tez', gloss: 'hot', line: 'Keep water close.', level: 70 },
  { id: 'rehem', name: 'Rehem', gloss: 'mercy', line: "It means mercy. You won't get any.", level: 100 },
];

export const COMBOS = [
  { id: 'solo', name: 'Solo', contents: 'Half steamed and a chai', price: 75, alt: 'A small plate of five steamed momos with a glass of chai' },
  { id: 'toothpicks', name: 'Two Toothpicks', contents: 'Full steamed and two chutneys', price: 120, alt: 'A full plate of steamed momos with two chutneys and two toothpicks' },
  { id: 'fog', name: 'Fog Breaker', contents: 'Thukpa and half steamed', price: 160, alt: 'A bowl of noodle soup with steamed momos' },
  { id: 'half', name: 'Half and Half', contents: 'Half tandoori, half Afghani', price: 180, alt: 'A plate split between tandoori and Afghani momos' },
  { id: 'gali', name: 'The Whole Gali', contents: 'One full plate of all five', price: 699, alt: 'A large plate holding all five momo styles' },
];

export const CALLOUTS = [
  { part: 'lid', side: 'right', name: 'Lid', text: 'Down for twelve minutes.' },
  { part: 'full', side: 'left', name: 'Momos', text: 'A finger apart, so they can swell.' },
  { part: 'empty', side: 'right', name: 'Tier', text: 'Oiled, so nothing sticks.' },
  { part: 'pot', side: 'left', name: 'Pot', text: 'A rolling boil before anything goes in.' },
];

export const PICKUPS = ["As soon as it's ready", 'In 30 minutes', 'In an hour'];

export const rupees = (n: number) => `₹${n}`;
export const cheapest = (prices: number[]) => rupees(Math.min(...prices));
