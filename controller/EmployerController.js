const { Employer } = require("../models");
const { Op } = require("sequelize");

class EmployerController {
  static async getEmployers(req, res) {
    try {
      const data = await Employer.findAll();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async createEmployer(req, res) {
    try {
      const data = await Employer.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getEmployerById(req, res) {
    try {
      const data = await Employer.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Employer not found" });
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async updateEmployer(req, res) {
    try {
      const data = await Employer.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Employer not found" });
      await data.update(req.body);
      res.json(data);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async deleteEmployer(req, res) {
    try {
      const data = await Employer.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Employer not found" });
      await data.destroy();
      res.json({ message: "Employer deleted" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async searchEmployers(req, res) {
    try {
      const { name } = req.params;
      const data = await Employer.findAll({
        where: {
          [Op.or]: [
            { name: { [Op.iLike]: `%${name}%` } },
            { companyName: { [Op.iLike]: `%${name}%` } },
          ],
        },
      });
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = EmployerController;
