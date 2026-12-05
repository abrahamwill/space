/**
 * Project thumbnails, "device stage" (Option D on the design canvas, Build reference page).
 *
 * Each project sits on its brand's primary colour, shown on the device it was built for, with a short
 * loop that tells its story. Devices never leave the frame; only small accents (a coin, a tap ring)
 * come and go. Compositions are drawn in container units on a 16:10 stage (100cqw × 62.5cqw), so the
 * same markup works at card, lab-window and house-window sizes. Motion lives in styles/thumb-stage.css.
 *
 * The markup is static and trusted (no user input), so it is shared as an HTML string between the
 * Astro home page and the React house windows.
 */

export type StageId = 'goko' | 'nusa' | 'gm' | 'ph' | 'pet';

const IMG = '/images/thumbs';
const SHADOW = '0 1.6cqw 5cqw rgba(0,0,0,.28)';

/**
 * Each project's stage: a second colour from its own app (palette A), so the five read as distinct
 * while staying true to each product.
 */
export const STAGE_BG: Record<StageId, string> = {
  goko: '#ffcd49', // GokoMart --coin, the GokoKoin yellow; its apps are white
  nusa: '#057a55', // NusaFinance, the deep end of its --n-cta gradient; its app is near-black
  gm: '#9945ff', // gm.xyz, the Solana purple from its tipping colours; its app is near-black
  ph: '#ff8a3d', // Prototype Hub --p-tangerine, its live-cursor colour; its app is light
  pet: '#40485c', // the pet game's night-scene slate (sampled); the game screen is dark
};

/** Start offsets so a grid of stages never moves in step. */
const DELAY: Record<StageId, number> = { goko: 0, nusa: -1.7, gm: -3.4, ph: -5.1, pet: -6.8 };

const dot = (c: string) => `<span style="width:.9cqw;height:.9cqw;border-radius:50%;background:${c}"></span>`;
const chrome = (dark: boolean) =>
  `<div style="display:flex;align-items:center;gap:.7cqw;height:3.2cqw;padding:0 1.3cqw;background:${dark ? '#202020' : '#efeff1'};border-bottom:.5px solid ${dark ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.12)'}">${dot('#ff5f57')}${dot('#febc2e')}${dot('#28c840')}</div>`;

/** A browser window at the page's real proportions. */
const win = (o: { img: string; box: string; ratio: string; cls?: string; imgCls?: string; dark?: boolean }) =>
  `<div class="${o.cls ?? ''}" style="position:absolute;${o.box};border-radius:1.4cqw;overflow:hidden;background:${o.dark ? '#101010' : '#fff'};box-shadow:${o.dark ? '0 0 0 1px rgba(255,255,255,.12),' : '0 0 0 .5px rgba(0,0,0,.16),'}${SHADOW}">${chrome(!!o.dark)}<div style="overflow:hidden"><img class="${o.imgCls ?? ''}" src="${o.img}" alt="" loading="lazy" decoding="async" style="display:block;width:100%;aspect-ratio:${o.ratio};object-fit:cover;object-position:0 0"></div></div>`;

/** A phone. Its inline transform is the resting pose, which reduced motion keeps. */
const phone = (o: { img: string; box: string; cls?: string; imgCls?: string; rest?: string; origin?: string }) =>
  `<div class="${o.cls ?? ''}" style="position:absolute;${o.box};aspect-ratio:9/19.5;box-sizing:border-box;padding:.7cqw;border-radius:3.6cqw;background:#151517;box-shadow:${SHADOW};transform:${o.rest ?? 'none'};transform-origin:${o.origin ?? '50% 50%'}"><div style="width:100%;height:100%;border-radius:2.9cqw;overflow:hidden;background:#fff"><img class="${o.imgCls ?? ''}" src="${o.img}" alt="" loading="lazy" decoding="async" style="display:block;width:100%;height:100%;object-fit:cover;object-position:50% 0%"></div></div>`;

const liveCursor = (tag: string, color: string) =>
  `<span style="display:flex;align-items:flex-start;gap:.2cqw"><svg viewBox="0 0 24 24" style="width:3.6cqw;height:3.6cqw;overflow:visible"><path d="M3 2 L3 19 L8 14.5 L11.5 22 L14.5 20.6 L11 13.3 L17.5 13.3 Z" fill="${color}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"></path></svg><span style="margin-top:2.6cqw;padding:.3cqw 1cqw;border-radius:999px;background:${color};color:#17171b;font-size:1.9cqw;font-weight:600;line-height:1.3">${tag}</span></span>`;

const STAGES: Record<StageId, string> = {
  // GokoMart, two doors: a coin added at the portal's "Tambah GokoKoins" hops into the member's app.
  goko: [
    win({ img: `${IMG}/goko-portal.webp`, box: 'left:9cqw;top:10cqw;width:62cqw', ratio: '1194/780' }),
    phone({ img: `${IMG}/goko-app.webp`, box: 'left:68cqw;top:10cqw;width:20cqw', cls: 'tsg-phone' }),
    `<span class="tsg-tap" style="position:absolute;left:53.6cqw;top:20.9cqw;width:6cqw;height:6cqw;border-radius:50%;border:.5cqw solid #0f6e4c;box-sizing:border-box;transform:translate(-50%,-50%);opacity:0"></span>`,
    `<span class="tsg-cx" style="position:absolute;left:51cqw;top:18.3cqw;width:5.2cqw;height:5.2cqw;opacity:0"><img class="tsg-cy" src="/images/thumbs/gokokoin.svg" alt="" style="display:block;width:100%;height:100%;filter:drop-shadow(0 0 .25cqw rgba(120,72,0,.55)) drop-shadow(0 .6cqw 1cqw rgba(90,50,0,.35))"></span>`,
  ].join(''),
  // NusaFinance, rupiah to DeFi: the web app drifts, the on-ramp card floats, the Rp-to-coin swap turns.
  nusa: [
    win({ img: `${IMG}/nusa-web.webp`, box: 'left:8cqw;top:7.6cqw;width:68cqw', ratio: '1210/784', imgCls: 'tsn-pan', dark: true }),
    `<img class="tsn-card" src="${IMG}/nusa-onramp.webp" alt="" loading="lazy" decoding="async" style="position:absolute;left:70cqw;top:15.9cqw;width:23cqw;aspect-ratio:620/827;object-fit:cover;border-radius:1.6cqw;box-shadow:0 0 0 1px rgba(255,255,255,.12),${SHADOW}">`,
    `<img class="tsn-coin" src="/images/work/nusa/coins.webp" alt="" loading="lazy" decoding="async" style="position:absolute;left:64cqw;top:39cqw;width:11cqw;aspect-ratio:1">`,
  ].join(''),
  // gm.xyz, one link for everything: three screens fan out like a hand of cards; the profile scrolls.
  gm: [
    phone({ img: `${IMG}/gm-tip.webp`, box: 'left:39.5cqw;top:9cqw;width:21cqw', cls: 'tsm-l', rest: 'translateX(-15cqw) rotate(-9deg)', origin: '50% 125%' }),
    phone({ img: `${IMG}/gm-claim.webp`, box: 'left:39.5cqw;top:9cqw;width:21cqw', cls: 'tsm-r', rest: 'translateX(15cqw) rotate(9deg)', origin: '50% 125%' }),
    phone({ img: `${IMG}/gm-profile.webp`, box: 'left:39.5cqw;top:9cqw;width:21cqw', cls: 'tsm-c', imgCls: 'tsm-scroll' }),
  ].join(''),
  // Prototype Hub, review together: a teammate's cursor walks the prototype while the thread scrolls.
  ph: [
    win({ img: `${IMG}/ph-review.webp`, box: 'left:5cqw;top:9cqw;width:70cqw', ratio: '1200/750' }),
    `<div style="position:absolute;left:66cqw;top:14cqw;width:28cqw;height:37.4cqw;border-radius:1.6cqw;overflow:hidden;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.16),${SHADOW}"><img class="tsp-scroll" src="${IMG}/ph-comments.webp" alt="" loading="lazy" decoding="async" style="display:block;width:100%;height:100%;object-fit:cover;object-position:50% 0%"></div>`,
    `<span class="tsp-cur" style="position:absolute;left:5cqw;top:9cqw;transform:translate(30cqw,24cqw)">${liveCursor('Tari', '#ff8a3d')}</span>`,
  ].join(''),
  // Pet game, in your hands: the phone sways like it's being played and the room drifts on screen.
  pet: `<div class="tsq-phone" style="position:absolute;left:15cqw;top:12.2cqw;width:70cqw;box-sizing:border-box;padding:.9cqw;border-radius:4cqw;background:#151517;box-shadow:0 0 0 .25cqw rgba(255,255,255,.16),${SHADOW};transform:rotate(-3deg)"><div style="border-radius:3.1cqw;overflow:hidden"><img class="tsq-room" src="${IMG}/pet-room.webp" alt="" loading="lazy" decoding="async" style="display:block;width:100%;aspect-ratio:900/507;object-fit:cover;transform:scale(1.12)"></div></div>`,
};

/** The stage for a work entry (content collection id) or a lab project. */
export const stageFor = (key: string): StageId | undefined =>
  ({ gokomart: 'goko', nusa: 'nusa', 'gm-xyz': 'gm', proto: 'ph', 'prototype-hub': 'ph', pet: 'pet' } as Record<string, StageId>)[key];

/**
 * The stage's HTML. Its root fills whatever box it's put in (that box needs a size and position),
 * paints the brand colour edge to edge, and centres the 16:10 composition inside.
 */
export const stageHTML = (id: StageId) =>
  `<div class="ts-wrap" aria-hidden="true" style="background:${STAGE_BG[id]}"><div class="ts-stage" style="--d:${DELAY[id]}s">${STAGES[id]}</div></div>`;
