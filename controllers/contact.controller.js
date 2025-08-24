const Contact = require("../models/contact");

module.exports.getContacts = async (req, res) => {
  // res.send('This is the contacts endpoint');
  const allContacts = await Contact.find({});
  if (!allContacts) {
    res.status(404).json({ message: "No contacts found", allContacts });
  }
  res.json({ message: "Contacts retrieved successfully", allContacts });
}


module.exports.getContactById = async (req, res) => {
  let { id } = req.params;
  const contact = await Contact.findById(id);
  if (!contact) {
    res.status(404).json({ message: `No contact found with id : ${id}` });
    return;
  }
  res.json({ message: "Contact retrieved successfully", contact });
}

module.exports.addContact =  async (req, res) => {
  const { name, email, phone, type } = req.body;

  const saveContact = await Contact.create({
    name,
    email,
    phone,
    type,
    user : req.user._id
  });

  res.status(201).json({ message: "Contact added successfully", saveContact });
}


module.exports.updateContact = async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, type } = req.body;
  const updateContact = await Contact.findByIdAndUpdate(
    id,
    {
      name,
      email,
      phone,
      type,
    },
    { new: true }
  );
  if (!updateContact) {
    res.status(404).json({ message: `No contact found with id : ${id}` });
    return;
  }
  res.json({ message: "Contact updated successfully", updateContact });
}

module.exports.deleteContact = async (req, res) => {
  const { id } = req.params;
  const deleteContact = await Contact.findByIdAndDelete(id);
  if (!deleteContact) {
    res.status(404).json({ message: `No contact found with id : ${id}` });
    return;
  }
  res.json({ message: "Contact deleted successfully", deleteContact });
}

// get contact by user id 

module.exports.getContactByuserId = async(req , res) => {
  const {id} = req.params;
  let contact = await Contact.find({user : id});
  if(!contact){
    return res.status(404).json({message : `No contact found for user id : ${id}`})
  }
  res.status(200).json({message : "Contacts retrieved successfully" , contact})

}