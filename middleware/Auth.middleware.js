const jwt = require('jsonwebtoken');
const User = require('../models/user.model.js');

module.exports.Authenticate = async(req , res , next) => {
    const token = req.header("Auth");
    console.log(token);
    if(!token) return res.status(400).json({message : "Login first"});

    const decoded = jwt.verify(token ,process.env.JWT_SECRET);

    const id = decoded.userId;
    let user = await User.findById(id)

    if(!user){
        return res.status(400).json({message : "User not found"})
    }

    req.user = user;
    next();
}