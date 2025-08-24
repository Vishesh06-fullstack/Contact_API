const express = require('express');
const ControllerContact = require("../controllers/contact.controller");
const router = express.Router();
const { Authenticate } = require('../middleware/Auth.middleware');

// get all contacts

router.get('/', ControllerContact.getContacts);

// get contact by id 
router.get('/:id', ControllerContact.getContactById);

// add contact
router.post('/add',  Authenticate, ControllerContact.addContact);
// update contact 
router.put('/:id', Authenticate, ControllerContact.updateContact);


// delete contact
router.delete('/:id', Authenticate, ControllerContact.deleteContact);

// get contact  by user id 
router.get('/user/:id' , ControllerContact.getContactByuserId)


module.exports = router;
