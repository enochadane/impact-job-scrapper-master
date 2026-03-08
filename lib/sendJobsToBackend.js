const axios = require("axios");
require("dotenv").config();

const sendJobsToBackend = async (jobs) => {
  jobs.forEach(async (job) => {
    const randomness = Math.floor(Date.now() / 10)
      .toString()
      .padStart(6, "0");

    const title = job.title ? job.title : "";
    const companyName = job.companyName ? job.companyName : "";
    const salary = job.salary ? job.salary : "";
    const location = job.companyLocation ? job.companyLocation : "";
    const url = job.link ? job.link : "";
    const urlSlug = title.replace(/\s/g, "-") + randomness;
    const description = job.description ? job.description : "";

    const mutation = `
      mutation {createTrendingJob(data: {
        title: """${title}"""
        jobsName: """${companyName}"""
        jobsPrice: """${salary}"""
        jobsLocation: """${location}"""
        url: """${url}"""
        content: """${description}"""
        urlSlug: """${urlSlug}"""
      }){
        data {
          attributes {
            title
            jobsName
            jobsPrice
            jobsLocation
            url
            content
            urlSlug
          }
        }
      }}
      `;

    try {
      const response = await axios({
        url: process.env.BACKEND_URL,
        method: "post",
        data: {
          query: mutation,
        },
      });

      //   console.log(response.data);
    } catch (error) {
      console.log(error.response.data);
      console.log(error.response.data.errors[0].extensions);
    }
  });
};

module.exports = sendJobsToBackend;
