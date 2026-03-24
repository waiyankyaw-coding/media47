const jwt = require('jsonwebtoken')
const Authmiddleware = (req,res,next) =>{
     const jwt_token = req.cookies.jwt;

  
   if(!jwt_token){
      return res.status(400).json({
        middleware : 'middleware error..'
      });
    
   }
    if(jwt_token){
            jwt.verify(jwt_token,'skey',(err)=>{
                   if(err) {
                     return res.status(401).json({message: 'error'})
                   }else{next()}
            })
      
    }


};
module.exports= Authmiddleware;