# Bhaaf

A one-page website for a momo shop, where the steamer opens, a momo folds itself and the menu turns as you scroll. Built with [Astro](https://astro.build/), [GSAP](https://gsap.com/) and [Lenis](https://lenis.dev/).

Bhaaf (ਭਾਫ਼, Punjabi for steam) is a fictional shop. The name, address, menu and prices are invented, the pictures are AI-made, and nothing is sold.

![Six scenes from the site: the hero, folding, the steamer, the menu, the combos and the ending](doc/preview.jpg)

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22.23.4 or newer. It includes npm. To check your version, run `node -v`.

1. Download the project (about 70 MB) with [Git](https://git-scm.com/):

   ```sh
   git clone --depth 1 https://github.com/thapa/bhaaf-momos.git
   cd bhaaf-momos
   ```

   Without Git, choose **Code**, then **Download ZIP** at the top of this page. Unzip it and open a terminal in the unzipped folder.

2. Install what it needs. This is only needed once:

   ```sh
   npm install
   ```

3. Start it:

   ```sh
   npm run dev
   ```

4. Open <http://localhost:4353> in your browser.

The page updates as you save changes. To stop it, press `Ctrl+C` in the terminal.

### If something goes wrong

- **An error about the Node.js version:** install the current LTS version from [nodejs.org](https://nodejs.org/), then open a new terminal.
- **Port 4353 is busy:** Astro picks the next free port. Use the address it prints in the terminal.
- **Nothing moves:** your computer is set to reduce motion, so the page shows its still version. Turn that setting off to see the animations.

## Try it

- Scroll to open the steamer and fold a momo 18 times.
- Pick a momo style, and the whole page changes colour.
- Drag the chutney heat, and the title fills up.
- Wipe the foggy shop window with your mouse.
- Add a few things to your plate, then open **Plate** at the top to see the order.

## Make it yours

| To change | Edit |
| --- | --- |
| Shop name, address, hours, menu, prices, combos | `src/data/site.ts` |
| Colours and fonts | The top of `src/styles/global.css` |
| Headings and other text | The matching file in `src/components/` |
| Logo | `src/lib/logo.ts` and `public/favicon.svg` |
| Pictures | `raw-images/`, as described below |
| Animations | `src/scripts/sections/`, one file for each scene |

### Replace a picture

1. Save your PNG over the old one in `raw-images/`, with the same name.
2. Run `npm run images` with that name. For example:

   ```sh
   npm run images steamer-lid
   ```

Keep the same proportions, because the animations depend on them. [doc/slots.md](doc/slots.md) lists the size and framing of every picture.

### Use it for a real shop

- **Orders:** put your WhatsApp number in `whatsapp` in `src/data/site.ts`, with the country code and no `+`. Orders then open in WhatsApp as a ready-written message. While it is empty, the site stays in demo mode.
- **Directions:** put your map link in `mapUrl` in the same file.
- **Search engines:** the site asks not to be listed. Remove the `robots` line in `src/layouts/Base.astro`, and change `Disallow: /` to `Allow: /` in `public/robots.txt`.
- **Demo notes:** remove them from `Hero.astro`, `Styles.astro` and `Footer.astro` in `src/components/`, and from the description in `src/pages/index.astro`.

## Put it online

```sh
npm run build
```

This makes the finished site in `dist/`. Upload that folder to any static host, such as Netlify, Vercel or Cloudflare Pages. It has to sit at the root of a domain, so a subfolder such as `example.com/momos/` will not work as it is.

To check the finished version on your computer first, run `npm run preview`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for editing |
| `npm run build` | Makes the finished site in `dist/` |
| `npm run preview` | Shows the finished site on your computer |
| `npm run images` | Converts every picture in `raw-images/` for the site |

## Browsers

Tested in Chrome on desktop, at sizes from 320 to 1920 pixels wide. It has not been tested on real phones, or in Safari or Firefox.

## Licence

The code is under the [MIT licence](LICENSE). You can use, change and share it, including for paid work, as long as you keep the copyright notice. The packages it uses keep their own licences: GSAP has a [no-charge licence](https://gsap.com/standard-license), and the fonts, Baloo Paaji 2 and Mukta Mahee, are under the SIL Open Font License.

The notes from designing and building the site are in [doc/](doc/README.md).
