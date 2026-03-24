const mongoose = require('mongoose');
const schema = mongoose.Schema;

const news_Schema =  new schema({
     title : {
          type: String,
          required : true,
     },
     description :{
        type: String,
        required:true,
     },
     author :{
        type:String,
        required : true,
     },
     type:{
         type:String,
         required:true,
     }
},{timestamps:true});
module.exports = mongoose.model('news',news_Schema);