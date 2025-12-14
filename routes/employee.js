const express = require('express')
const EmployeeController = require('../controller/EmployeeController')

const employeeRouter = express.Router()

employeeRouter.get("/", EmployeeController.getEmployees);
employeeRouter.post("/", EmployeeController.createEmployee);
employeeRouter.get("/search/:name", EmployeeController.searchEmployees);
employeeRouter.get("/:id", EmployeeController.getEmployeeById);
employeeRouter.put("/:id", EmployeeController.updateEmployee);
employeeRouter.delete("/:id", EmployeeController.deleteEmployee);

module.exports = employeeRouter
