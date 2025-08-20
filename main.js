import { PlaywrightCrawler } from 'crawlee';

const startUrls = [
  'https://www.amazon.com/gp/bestsellers/fashion/9056923011',
  'https://www.amazon.com/gp/bestsellers/fashion/9056987011',
  'https://www.amazon.com/gp/bestsellers/fashion/9057040011',
  'https://www.amazon.com/gp/bestsellers/fashion/9057094011'
];

const crawler = new PlaywrightCrawler({
  requestHandler: async ({ page, request, log }) => {
    log.info(`Processing: ${request.url}`);
    await page.waitForSelector('body');
    // TODO: implement scraping logic
  }
});

await crawler.run(startUrls);
