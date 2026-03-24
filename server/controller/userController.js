const user = require('../models/user_model');
const { validationResult } = require('express-validator');
 const createToken = require('../Tokens/createToken');
const bcrypt = require('bcrypt');
const userController ={
     register :async(req,res) => {

     
       const {name,email,password,confirmPassword} = req.body;
       const salt = await bcrypt.genSalt();
       const hashValue = await bcrypt.hash(confirmPassword,salt);
                 const usrMail = await user.findOne({email});
           if(usrMail){
                return res.status(400).json({message : 'email is already exist !'})
           }
           if (password !== confirmPassword) {
  return res.status(400).json({ message: "Passwords do not match" });
}
          const usr = await user.create({name,email,password : hashValue,confirmPassword:hashValue});
                    const token = createToken(usr._id);
                    res.cookie("jwt", token, {
  httpOnly: true,
  secure: false, // true in production (https)
  maxAge: 1000 * 60 * 60 * 24 * 7, 
});

 
          res.status(200).json({data : usr,tooken:token})
     },

     //login
     login : async(req,res) => {
    const {email,password} = req.body;
 const usr = await user.findOne({email})

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      // Send array of error messages
      return res.status(400).json({ errors: errors.array() });
    }
   if(!usr){
      return res.status(400).json({
           data : 'you do not have account, pls create account'
      })
   }
  const passwordStatus = await bcrypt.compare(password,usr.password);
     if(passwordStatus){
                              const token = createToken(usr._id);
                    res.cookie("jwt", token, {
  httpOnly: true,
  secure: false, // true in production (https)
  maxAge: 1000 * 60 * 60 * 24 * 7, 
});
            return res.status(200).json({
                data : usr,
                token : token,
            })
     }else{
            return res.status(400).json({
                message : "incorrect password"
            })
     }

     },
     logout : async(req,res)=>{
          res.cookie('jwt','',{maxAge:1})
           return res.status(200).json({
               message : 'succefully logout..'
           })
     }
};
module.exports = userController;