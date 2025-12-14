const { Job } = require("../models");
const { Op } = require("sequelize");

class JobController {
  static async getJobs(req, res) {
    try {
      const data = await Job.findAll();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async createJob(req, res) {
    try {
      const data = await Job.create(req.body);
      res.status(201).json(data);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async getJobById(req, res) {
    try {
      const data = await Job.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Job not found" });
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async updateJob(req, res) {
    try {
      const data = await Job.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Job not found" });
      await data.update(req.body);
      res.json(data);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  static async deleteJob(req, res) {
    try {
      const data = await Job.findByPk(req.params.id);
      if (!data) return res.status(404).json({ message: "Job not found" });
      await data.destroy();
      res.json({ message: "Job deleted" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  static async searchJobs(req, res) {
    try {
      const { name } = req.params;
      const data = await Job.findAll({
        where: {
          [Op.or]: [
            { title: { [Op.iLike]: `%${name}%` } },
            { description: { [Op.iLike]: `%${name}%` } },
          ],
        },
      });
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = JobController;
