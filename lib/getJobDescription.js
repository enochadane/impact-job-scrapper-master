const getJobDescription = async (page, url) => {
  await page.goto(url, {
    waitUntil: "domcontentloaded",
  });

  return await page.evaluate(() => {
    return document.querySelector("#jobDescriptionText").innerText;
  });
};

module.exports = getJobDescription;
