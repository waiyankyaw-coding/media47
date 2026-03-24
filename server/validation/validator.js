const {validationResult} = require('express-validator');

const Validator = (req,res,next) => {
           const result = validationResult(req);
           if(!result.isEmpty()){
              return res.status(400).send({error : result.array()});
           }else{
             next()
           }
};
module.exports = Validator;