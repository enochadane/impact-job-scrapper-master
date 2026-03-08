const puppeteer = require("puppeteer-extra");

const getJobs = require("./lib/getJobs");
const getJobDescription = require("./lib/getJobDescription");

const scraper = async (query, location, number) => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();
  await page.setDefaultNavigationTimeout(0);

  const client = await page.target().createCDPSession();
  await client.send("Network.clearBrowserCookies");
  await client.send("Network.clearBrowserCache");

  page.setUserAgent(
    "Mozilla/5.0 (X11; U; Linux i686; en-US; rv:1.9a1) Gecko/20070308 Minefield/3.0a1"
  );

  const searchURL = `https://www.indeed.com/jobs?q=${query}&l=${location}&sort=date`;
  console.log("searchURL: ", searchURL);

  let jobs = await getJobs(page, searchURL, number);

  for (let i = 0; i < jobs.length; i++) {
    const url = jobs[i].link;

    jobs[i].description = await getJobDescription(page, url);
  }

  await browser.close();

  return jobs;
};

module.exports = scraper;
