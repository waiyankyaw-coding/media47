var jwt = require('jsonwebtoken');
module.exports = createToken = (id) => {
  return  token = jwt.sign({ id }, 'skey',{expiresIn:60*60*24*7});
}