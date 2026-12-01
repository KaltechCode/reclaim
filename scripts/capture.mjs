import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import sharp from "sharp";

const base = process.env.BASE_URL ?? "http://127.0.0.1:4321";
await mkdir("design-previews", { recursive: true });

const shots = [
  { name: "homepage-large.png", width: 1536, height: 960 },
  { name: "homepage-desktop.png", width: 1440, height: 900 },
  { name: "homepage-tablet.png", width: 768, height: 1024 },
  { name: "homepage-mobile.png", width: 390, height: 844 },
];

const browser = await chromium.launch();
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});

async function captureFullPage(file) {
  const viewport = page.viewportSize();
  if (!viewport) throw new Error("Viewport is not set.");
  const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const pieces = [];
  let offset = 0;

  while (offset < scrollHeight) {
    const top = Math.min(offset, Math.max(0, scrollHeight - viewport.height));
    await page.evaluate(async (value) => {
      window.scrollTo(0, value);
      const visible = [...document.images].filter((image) => {
        const box = image.getBoundingClientRect();
        return box.bottom > 0 && box.top < window.innerHeight;
      });
      await Promise.all(visible.map((image) => image.decode().catch(() => undefined)));
    }, top);
    await page.waitForTimeout(80);
    const buffer = await page.screenshot();
    const sliceTop = offset - top;
    const sliceHeight = Math.min(viewport.height - sliceTop, scrollHeight - offset);
    const extracted = await sharp(buffer)
      .extract({ left: 0, top: sliceTop, width: viewport.width, height: sliceHeight })
      .toBuffer();
    pieces.push({ input: extracted, top: offset, left: 0 });
    offset += viewport.height;
  }

  await sharp({
    create: {
      width: viewport.width,
      height: scrollHeight,
      channels: 3,
      background: "#f4f3f9",
    },
  })
    .composite(pieces)
    .png()
    .toFile(file);
}

for (const shot of shots) {
  await page.setViewportSize({ width: shot.width, height: shot.height });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    await document.fonts.ready;
  });
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  if (metrics.scrollWidth > metrics.innerWidth + 1) {
    console.log(`overflow ${shot.name}`, metrics);
  }
  await captureFullPage(`design-previews/${shot.name}`);
  console.log(`wrote design-previews/${shot.name}`);
}

if (errors.length > 0) {
  console.log("browser errors:");
  for (const error of errors) console.log(error);
}

await browser.close();
