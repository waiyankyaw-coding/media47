const news = require('../models/news_model');
const mongoose = require('mongoose');
const newsController = {
     index : async(req,res) => {
        const page = parseInt(req.query.page);
        const limit = parseInt(req.query.limit) ;
         const search = req.query.search || '';

  const query = {
    $or: [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { author: { $regex: search, $options: 'i' } },
    ],
  };
          const newsData = await news.find(query).sort({createdAt : -1}).skip((page -1) * limit).limit(limit) ;
          const total = await news.countDocuments(query);
          res.status(200).json({
             data : newsData,
             totalItems : total,
             totalPage : Math.ceil(total/limit),
             currentPage : page,
          });
     },
     posting : async (req,res) =>{
     const {title,description,author,type} = req.body;
      const data = await news.create({title,description,author,type});
    
        res.send('posted')
     },
     show: async(req,res)=>{
          const id = req.params.id;
     
          try{
                 if(!mongoose.Types.ObjectId.isValid(id)){
               return res.status(400).json({message:"invalid id ! try again."})
          }
            const newsDetails = await news.findById(id);
                if(!newsDetails){
                    return res.status(400).json({message:"news not found!"})
                }
            res.status(200).json(newsDetails);
      }catch(err){
            res.status(500).json({message: 'error / try again'})
          }
         
     },
     deleteNews : async(req,res)=>{
        const id = req.params.id;
         try{
              if(!mongoose.Types.ObjectId.isValid(id)){
                     return res.status(400).json({message:"Id is not Found!!"})   
              };
              const data = await news.findByIdAndDelete(id);
              if(!data){
                  return res.status(404).json({message:"data is not found!!!"})
              }
              return res.status(200).json({message:"successfully deleated !"});

         }catch(error){
                return res.status(500).json('internal server error !')
         }
     },

     updateNews :async (req,res) => {
          const id = req.params.id;
          const {title,description,author,type} = req.body

          try{
          if(!mongoose.Types.ObjectId.isValid(id)){
              return res.status(400).json({message:"invalid id!"});

          }
          const data = await news.findByIdAndUpdate(id,{title,description,author,type},{new:true})
          if(!data){
             return res.status(400).json({message:"news not found..."})
          };
           return res.status(200).json({message:"updated successfully !"})
          }catch(err){
              return res.status(500).json({message:'intrenal server error!'})
          }
          
     },

 

};
module.exports = newsController;