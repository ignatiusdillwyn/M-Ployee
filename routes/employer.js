const express = require('express')
const EmployerController = require('../controller/EmployerController')

const employerRouter = express.Router()

employerRouter.get("/", EmployerController.getEmployers);
employerRouter.post("/", EmployerController.createEmployer);
employerRouter.get("/search/:name", EmployerController.searchEmployers);
employerRouter.get("/:id", EmployerController.getEmployerById);
employerRouter.put("/:id", EmployerController.updateEmployer);
employerRouter.delete("/:id", EmployerController.deleteEmployer);

module.exports = employerRouter