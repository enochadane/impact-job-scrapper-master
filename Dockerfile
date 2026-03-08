FROM nateasmare/pupeeter_scraper_2

WORKDIR /app

COPY ./package.json ./
RUN npm install
COPY ./ ./

CMD ["npm", "start"]

