const Contact = require("../models/Contact");

exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.findAll();
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching contacts" });
  }
};

exports.createContact = async (req, res) => {
  try {
    const { firstName, lastName, phone, email } = req.body;

    const contact = await Contact.create({
  firstName,
  lastName,
  phone,
  email
});


    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Error creating contact" });
  }
};

exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findByPk(id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    await contact.update(req.body);
    res.status(200).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Error updating contact" });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;

    const contact = await Contact.findByPk(id);
    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    await contact.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Error deleting contact" });
  }
};
