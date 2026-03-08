const cron = require("cron");

const scraper = require("./scraper");
const sendJobsToBackend = require("./lib/sendJobsToBackend");
const getSearchParameters = require("./lib/getSearchParameters");

const scrapeJobs = async () => {
  const { query, location, number } = await getSearchParameters();

  console.log("query: ", query, "location: ", location, "number: ", number);

  if (query && location && number) {
    const jobs = await scraper(query, location, number);

    sendJobsToBackend(jobs);
  } else {
    console.log("Search parameters not found");
  }
};

//Cron job to get called every 2 minute
//every minute "*/1 * * * *" (for testing)
//every 24hr "0 0 0 * * *"
const job = new cron.CronJob("0 0 0 * * *", function () {
  console.log("cron job initiated");
  scrapeJobs();
});

job.start();
