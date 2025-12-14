const express = require('express')
const JobController = require('../controller/JobController')

const jobRouter = express.Router();

jobRouter.get("/", JobController.getJobs);
jobRouter.post("/", JobController.createJob);
jobRouter.get("/search/:name", JobController.searchJobs);
jobRouter.get("/:id", JobController.getJobById);
jobRouter.put("/:id", JobController.updateJob);
jobRouter.delete("/:id", JobController.deleteJob);

module.exports = jobRouter;