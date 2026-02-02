const Case = require("../models/case.model");

exports.createCase = async (req, res) => {
  try {
    const newCase = await Case.create(req.body);
    res.status(201).json(newCase);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getCases = async (req, res) => {
  try {
    const cases = await Case.find().populate("customer_id", "name email");
    res.json(cases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCaseById = async (req, res) => {
  try {
    const caseItem = await Case.findById(req.params.id).populate("customer_id", "name email");
    if (!caseItem) return res.status(404).json({ message: "Case not found" });
    res.json(caseItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCase = async (req, res) => {
  try {
    const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Case not found" });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteCase = async (req, res) => {
  try {
    const deleted = await Case.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Case not found" });
    res.json({ message: "Case deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
