// The one place image paths live. Put a file in public/img/, set its path here
// (for example 'steamer-lid': '/img/steamer-lid.webp') and it replaces the drawn
// placeholder everywhere that slot is used. Leave '' to keep the placeholder.
export const SLOTS: Record<string, string> = {
  'hero-wall': '/img/hero-wall.webp', // Behind the hero. Leave '' for plain red.
  'hero-wall-phone': '/img/hero-wall-phone.webp',
  'steamer-lid': '/img/steamer-lid.webp',
  'steamer-tier-full': '/img/steamer-tier-full.webp',
  'steamer-tier-empty': '/img/steamer-tier-empty.webp',
  'steamer-pot': '/img/steamer-pot.webp',
  'fold-disc': '/img/fold-disc.webp',
  'fold-filling': '/img/fold-filling.webp',
  'fold-sealed': '/img/fold-sealed.webp',
  thali: '/img/thali.webp',
  'style-steamed': '/img/style-steamed.webp',
  'style-fried': '/img/style-fried.webp',
  'style-tandoori': '/img/style-tandoori.webp',
  'style-kurkure': '/img/style-kurkure.webp',
  'style-afghani': '/img/style-afghani.webp',
  'chutney-bowl': '/img/chutney-bowl.webp',
  'combo-solo': '/img/combo-solo.webp',
  'combo-toothpicks': '/img/combo-toothpicks.webp',
  'combo-fog': '/img/combo-fog.webp',
  'combo-half': '/img/combo-half.webp',
  'combo-gali': '/img/combo-gali.webp',
  'shop-window': '/img/shop-window.webp',
  'finale-lid': '/img/finale-lid.webp',
  'finale-tray': '/img/finale-tray.webp',
};

// How wide each group shows on screen, so phones can pick the smaller copy.
export const SLOT_SHOWN: [string, string][] = [
  ['fold-sealed', '(max-width:899px) 70vw, 45vw'],
  ['style-', '(max-width:899px) 48vw, 28vw'],
  ['combo-', '(max-width:899px) 66vw, 31vw'],
  ['chutney-', '(max-width:899px) 40vw, 34vw'],
];

// Intrinsic size of every slot, so nothing shifts when a real photo lands.
export const SLOT_SIZE: Record<string, [number, number]> = {
  'steamer-lid': [600, 400],
  'steamer-tier-full': [600, 400],
  'steamer-tier-empty': [600, 400],
  'steamer-pot': [600, 400],
  'fold-disc': [600, 600],
  'fold-filling': [600, 600],
  'fold-sealed': [600, 600],
  thali: [800, 800],
  'style-steamed': [800, 600],
  'style-fried': [800, 600],
  'style-tandoori': [800, 600],
  'style-kurkure': [800, 600],
  'style-afghani': [800, 600],
  'chutney-bowl': [800, 800],
  'combo-solo': [800, 800],
  'combo-toothpicks': [800, 800],
  'combo-fog': [800, 800],
  'combo-half': [800, 800],
  'combo-gali': [800, 800],
  'shop-window': [1600, 900],
  'finale-lid': [1000, 1000],
  'finale-tray': [1600, 900],
};
