import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const TEMPLATE_WIDTH = 540;
const TEMPLATE_HEIGHT = 960;

const templates = [
  { id: 'onyx-1', title: 'Onyx Glass', url: '/preview/onyx-1' },
  { id: 'newspaper-1', title: 'Newspaper', url: '/preview/newspaper-1' },
  { id: 'polaroid-1', title: 'Polaroid', url: '/preview/polaroid-1' },
  { id: 'note-1', title: 'Note', url: '/preview/note-1' },
  { id: 'pink-1', title: 'Hot Pink', url: '/preview/pink-1' },
  { id: 'matcha-1', title: 'Matcha', url: '/preview/matcha-1' },
  { id: 'hello-kitty-1', title: 'Hello Kitty', url: '/preview/hello-kitty-1' },
  { id: 'kuromi-1', title: 'Kuromi', url: '/preview/kuromi-1' },
  { id: 'cinnamoroll-1', title: 'Cinnamoroll', url: '/preview/cinnamoroll-1' },
  { id: 'gta-6-1', title: 'GTA 6', url: '/preview/gta-6-1' },
  { id: 'gta-5-1', title: 'GTA 5', url: '/preview/gta-5-1' },
  { id: 'street-1', title: 'Street', url: '/preview/street-1' },
];

const BASE_URL = process.env.SCREENSHOT_BASE_URL || 'http://localhost:3000';
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

test.use({
  launchOptions: {
    executablePath: CHROME_PATH,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  },
});

async function waitForTemplateRender(page: any) {
  await page.waitForSelector('.artboard, [class*="artboard"], [id*="onyx"], [id*="newspaper"], [id*="polaroid"], [id*="note"], [id*="pink"], [id*="matcha"], [id*="hello-kitty"], [id*="kuromi"], [id*="cinnamoroll"], [id*="gta-6"], [id*="gta-5"], [id*="street"]', { timeout: 30000 });
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
}

test.describe('Template Screenshots', () => {
  for (const template of templates) {
    test(`${template.title} (${template.id})`, async ({ page }) => {
      console.log(`\nProcessing ${template.title} (${template.id})...`);

      const previewUrl = `${BASE_URL}${template.url}?preview=true&mock=true`;
      await page.goto(previewUrl, { waitUntil: 'networkidle', timeout: 60000 });

      await waitForTemplateRender(page);

      await page.setViewportSize({ width: TEMPLATE_WIDTH, height: TEMPLATE_HEIGHT });

      const templateElement = await page.$('.artboard, [id^="onyx"], [id^="newspaper"], [id^="polaroid"], [id^="note"], [id^="pink"], [id^="matcha"], [id^="hello-kitty"], [id^="kuromi"], [id^="cinnamoroll"], [id^="gta-6"], [id^="gta-5"], [id^="street"]');
      
      if (!templateElement) {
        throw new Error(`Template element not found for ${template.id}`);
      }

      const outputDir = path.join('public/images/templates', template.id.replace('-1', ''));
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const outputPath = path.join(outputDir, 'template-image.jpg');
      
      await templateElement.screenshot({
        path: outputPath,
        type: 'jpeg',
        quality: 90,
      });

      console.log(`Saved to ${outputPath}`);
    });
  }
});