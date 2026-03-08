#! /bin/bash
sudo snap install docker 
sleep 59s
sudo docker pull nateasmare/edgar_job_scraper
sleep 59s
sudo docker run nateasmare/edgar_job_scraper