const { Employee } = require("../models");
const { Op } = require("sequelize");

class EmployeeController {
  static async getEmployees(req, res) {
    try {
      const data = await Employee.findAll();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async createEmployee(req, res) {
    try {
      const data = await Employee.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getEmployeeById(req, res) {
    try {
      const data = await Employee.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Employee not found" });
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async updateEmployee(req, res) {
    try {
      const data = await Employee.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Employee not found" });
      await data.update(req.body);
      res.json(data);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async deleteEmployee(req, res) {
    try {
      const data = await Employee.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Employee not found" });
      await data.destroy();
      res.json({ message: "Employee deleted" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async searchEmployees(req, res) {
    try {
      const { name } = req.params;
      const data = await Employee.findAll({
        where: {
          [Op.or]: [
            { name: { [Op.iLike]: `%${name}%` } },
            { email: { [Op.iLike]: `%${name}%` } },
          ],
        },
      });
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = EmployeeController;
