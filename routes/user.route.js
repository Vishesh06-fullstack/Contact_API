const express = require('express');
const { registerUser, LoginUser } = require('../controllers/user.controller');
const{registerSchema , loginSchema} = require('../joiSchema.js');
const router = express.Router();
const validate = require('../middleware/validation.middleware.js');


// user router
router.post("/register", validate(registerSchema), registerUser);  /* api/user/register */

// user Login
router.post("/login", validate(loginSchema), LoginUser);  /* api/user/login */

module.exports = router;