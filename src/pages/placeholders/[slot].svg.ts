// Builds one static SVG per image slot: /placeholders/<slot>.svg
import type { APIRoute } from 'astro';
import { SLOT_SIZE } from '../../data/slots';
import { drawSlot } from '../../lib/art';

export const getStaticPaths = () => Object.keys(SLOT_SIZE).map((slot) => ({ params: { slot } }));

export const GET: APIRoute = ({ params }) =>
  new Response(drawSlot(params.slot!), { headers: { 'Content-Type': 'image/svg+xml' } });
