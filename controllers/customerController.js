const Customer = require("../models/Customer");
const Template = require("../models/Template");
const messages = require("../utils/messages");

exports.getCustomers = async (req, res) => {
  try {
    const customers = await Customer.find()
      .select("-__v")
      .populate("template", "-__v");

    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({ message: messages.SERVER_ERROR });
  }
};

exports.createCustomer = async (req, res) => {
  try {
    const { customerName, email, template } = req.body;

    const foundTemplate = await Template.findById(template);

    if (!foundTemplate) {
      return res.status(404).json({ message: messages.TEMPLATE_NOT_FOUND });
    }

    const newCustomer = await Customer.create({
      customerName,
      email,
      template
    });

    res.status(201).json({
      message: messages.CUSTOMER_CREATED,
      customer: newCustomer
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: messages.SERVER_ERROR });
  }
};

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id)
      .select("-__v")
      .populate("template", "-__v");

    if (!customer) {
      return res.status(404).json({ message: messages.CUSTOMER_NOT_FOUND });
    }

    res.status(200).json(customer);
  } catch (error) {
    res.status(500).json({ message: messages.SERVER_ERROR });
  }
};

exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: messages.CUSTOMER_NOT_FOUND });
    }

    if (req.body.template) {
      const foundTemplate = await Template.findById(req.body.template);

      if (!foundTemplate) {
        return res.status(404).json({ message: messages.TEMPLATE_NOT_FOUND });
      }
    }

    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
      .select("-__v")
      .populate("template", "-__v");

    res.status(200).json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ message: messages.SERVER_ERROR });
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: messages.CUSTOMER_NOT_FOUND });
    }

    await Customer.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: messages.CUSTOMER_DELETED });
  } catch (error) {
    res.status(500).json({ message: messages.SERVER_ERROR });
  }
};