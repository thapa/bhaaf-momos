// The order. Knows prices and wording, nothing about the DOM.
import { SHOP, STYLES, FILLINGS, SIZES, HEAT, COMBOS, PICKUPS, rupees } from '../../data/site.ts';

const KEY = 'bhaaf-plate';
const fresh = () => ({ items: [], heat: 1, pickup: 0 });
let state = fresh();
try {
  state = { ...fresh(), ...JSON.parse(sessionStorage.getItem(KEY) || '{}') };
} catch { /* storage blocked or damaged: start with an empty plate */ }

const save = () => {
  try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch { /* still works for this page view */ }
  document.dispatchEvent(new CustomEvent('plate:change'));
};

export const stylePrice = (styleId, fillingId, sizeId) =>
  STYLES.find((s) => s.id === styleId)[sizeId] + FILLINGS.find((f) => f.id === fillingId).add;

const add = (item) => {
  const same = state.items.find((i) => i.key === item.key);
  if (same) same.qty += 1;
  else state.items.push({ ...item, qty: 1 });
  save();
};
export const addStyle = (styleId, fillingId, sizeId) => {
  const s = STYLES.find((x) => x.id === styleId), f = FILLINGS.find((x) => x.id === fillingId), z = SIZES.find((x) => x.id === sizeId);
  add({ key: `${styleId}-${fillingId}-${sizeId}`, name: `${s.name} ${f.name.toLowerCase()} momos`, detail: `${z.name}, ${z.pieces} pieces`, price: stylePrice(styleId, fillingId, sizeId) });
};
export const addCombo = (id) => {
  const c = COMBOS.find((x) => x.id === id);
  add({ key: `combo-${id}`, name: c.name, detail: c.contents, price: c.price });
};
export const setQty = (key, qty) => {
  state.items = state.items.map((i) => (i.key === key ? { ...i, qty } : i)).filter((i) => i.qty > 0);
  save();
};
export const setHeat = (i) => { state.heat = i; save(); };
export const setPickup = (i) => { state.pickup = i; save(); };
export const plate = () => state;
export const count = () => state.items.reduce((n, i) => n + i.qty, 0);
export const total = () => state.items.reduce((n, i) => n + i.qty * i.price, 0);
export const orderText = () => [
  `Hello ${SHOP.name}, I'd like to order:`,
  ...state.items.map((i) => `${i.qty} x ${i.name} (${i.detail}): ${rupees(i.qty * i.price)}`),
  `Chutney: ${HEAT[state.heat].name}`,
  `Pick up: ${PICKUPS[state.pickup]}`,
  `Total: ${rupees(total())}`,
].join('\n');
