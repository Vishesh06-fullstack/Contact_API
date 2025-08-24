require('dotenv').config();
const User = require('../models/user.model.js');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


module.exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
     if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    let newUser = await User.findOne({ email });

    if (newUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    res.json({ message: "User registered successfully", newUser });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error });
  }
}


module.exports.LoginUser = async(req , res) => {
    try {
         const {email , password} = req.body;
         if(!email || !password){
           return  res.status(400).json({message : "All field are required"});
         }

         const user = await User.findOne({email});
         if(!user){
            res.status(400).json({message : "Invalid credentials"});
            return;
         }

         const validPass = await bcrypt.compare(password , user.password);
         if(!validPass){
            res.status(400).json({message : 'Invalid credentials'});
            return;
         }

         const token = jwt.sign({userId : user._id} , process.env.JWT_SECRET , {expiresIn : '1d'});
         res.json({message : `Welcome Back , ${user.name}` , token})

    } catch (error) {
        res.status(500).json({message : "Internal Server Error"});
    }
}