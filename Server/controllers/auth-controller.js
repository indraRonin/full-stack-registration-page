const User = require('../models/user-model')

const home = async (req,res)=>{
    try {
        res.send("Welcome this is the response that you requested from CONTROLLER ROUTER!!");
    } catch (error) {
        console.log(error);
    }
}

const register = async (req,res)=>{
    try {
        const {firstname, lastname, email, password, phone} = req.body;

        const userExist = await User.findOne({email: email});
        if(userExist)
        {
            return res.status(400).json({msg: "email already exists"})
        }
        
        const userCreated = await User.create({firstname, lastname, email, password, phone});

        res.json({msg: userCreated});
        console.log(req.body);
    }
        catch (error) {
        res.json({message: "internal server error"})
        console.log(error);        
    }
};

module.exports = {home,register}