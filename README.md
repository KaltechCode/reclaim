# Reclaim Your Health

Homepage recreation of the supplied Reclaim design. The page is a static Astro site: Plus Jakarta Sans, Tailwind CSS 4, and a small amount of client script for the menu, forms, and assessment.

## Requirements

Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
npm run check
npm run build
npm run preview
npm run screenshots
```

`npm run screenshots` expects the preview (or dev) server at `http://127.0.0.1:4321`. It writes full-page PNGs to `design-previews/`:

- `homepage-large.png` at 1536px
- `homepage-desktop.png` at 1440px
- `homepage-tablet.png` at 768px
- `homepage-mobile.png` at 390px

`npm run check` runs `astro check` with TypeScript strict mode.

## Pages

The homepage is `/`. About is a full page at `/about`. The other navigation and footer links go to content pages that use the facts visible in the design: how it works, mentorship, courses, physician, FAQ, assessment, sign-in, consultation, contact, privacy, terms, and the medical disclaimer.

## What is connected

Nothing is sent to a server. `src/config/site.ts` keeps the integration boundary in `services`:

- `authentication`
- `contactInbox`
- `scheduling`

All three are `null`. Sign-in, contact, and consultation forms validate in the browser and then say that no session was opened and no message was sent. The 12-question assessment is scored in the browser and shows an educational profile. It is not a diagnosis.

## Design tokens

Tokens live in `src/styles/global.css` under `@theme`.

- Action / primary: `#FF5C28`
- Navy 900: `#231F40`
- Navy 800: `#2B2D5C`
- Navy 950 (footer and closing base): `#17172F`
- Gray 100: `#D3D2D9`
- Page canvas: `#F4F3F9`
- Page width: `72.5rem`
- Hero overlay: `linear-gradient(90deg, rgba(22, 21, 46, 0.88) 0%, rgba(22, 21, 46, 0.55) 55%, rgba(22, 21, 46, 0) 100%)`

Plus Jakarta Sans is the interface font. Lora is used only for the editorial lead on the medical disclaimer.

Shared section width and padding come from `src/components/layout/Container.astro`.

## Images

`hero.jpg`, `mentorship.jpg`, and `closing.jpg` are photographs made to match the reference, because the supplied crops had interface text baked into the picture. `kitchen.jpg` and the three member-story images were cropped from the reference screenshots. Astro serves them as responsive WebP.

## FAQ copy

The reference shows the first answer open and the other three questions collapsed. Those three answers are written in the same educational voice as the visible answer so the accordion has something to show. They are not quoted from an unseen screen.
