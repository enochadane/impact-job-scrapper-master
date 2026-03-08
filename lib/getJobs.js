/**
 *
 * @param {*} page
 * @param {*} searchURL
 * @returns
 */
const getJobs = async (page, searchURL, number) => {
  await page.goto(searchURL, {
    waitUntil: "domcontentloaded",
  });

  let jobs = await page.evaluate(() => {
    const jobs = [];

    const jobsNodeList = document.querySelectorAll(
      "#mosaic-provider-jobcards > ul > li > div > div.slider_container.css-g7s71f.eu4oa1w0 > div > div.slider_item.css-kyg8or.eu4oa1w0 > div > table.jobCard_mainContent.big6_visualChanges > tbody > tr > td"
    );

    jobsNodeList.forEach((job) => {
      const title = job.querySelector("[id^='jobTitle']")?.innerText;
      const companyName = job.querySelector(".companyName")?.innerText;
      const companyLocation = job.querySelector(".companyLocation")?.innerText;
      const salary = job.querySelector(".attribute_snippet")?.innerText;
      const sourceLink =
        "https://www.indeed.com" + job.querySelector("a").getAttribute("href");

      jobs.push({
        title,
        companyName,
        companyLocation,
        salary,
        link: sourceLink,
      });
    });

    return jobs;
  });

  if (number) {
    jobs = jobs.slice(0, number);
  }

  return jobs;
};

module.exports = getJobs;
