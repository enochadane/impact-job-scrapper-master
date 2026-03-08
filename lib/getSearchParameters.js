const axios = require('axios');
require('dotenv').config();

const query = `{
                jobSearchParameter {
                data {
                    attributes {
                        query
                        location
                        number
                        }
                    }
                    }
                }`;

const getSearchParameters = async () => {
  const response = await axios({
    url: process.env.BACKEND_URL,
    method: 'post',
    data: {
      query,
    },
  });

  return response.data.data.jobSearchParameter.data.attributes;
};

module.exports = getSearchParameters;
