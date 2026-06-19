const Template = require("../models/Template");

exports.getTemplates = async (req, res) => {
  try {
    const templates = await Template.find();
    res.json(templates);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getTemplateById = async (req, res) => {
  try {
    const template = await Template.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        message: "Template not found"
      });
    }

    res.json(template);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.createTemplate = async (req, res) => {
  try {
    const template = await Template.create(req.body);
    res.status(201).json(template);
  } catch (error) {
    res.status(400).json(error);
  }
};

exports.updateTemplate = async (req, res) => {
  try {
    const template = await Template.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(template);
  } catch (error) {
    res.status(400).json(error);
  }
};

exports.deleteTemplate = async (req, res) => {
  try {
    await Template.findByIdAndDelete(req.params.id);

    res.json({
      message: "Template deleted"
    });
  } catch (error) {
    res.status(500).json(error);
  }
};