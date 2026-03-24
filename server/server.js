const express  = require('express');
const morgan = require('morgan');
const  cors = require('cors')
var cookieParser = require('cookie-parser')
const newsRoute = require('./route/news');
const userRoute = require('./route/user');
require ('dotenv').config();
const mongoose = require('mongoose');
const port = process.env.PORT;
const userName = process.env.UNAME;
const dbPassword = process.env.DB_PASSWORD;
const DBURL =`mongodb+srv://${userName}:${dbPassword}@medid47.opgtped.mongodb.net/?appName=medid47`;
const app = express();
//Routes
app.use(express.json())
app.use(morgan('dev'));
app.use(cors({
  credentials:true,
  origin: 'http://localhost:5173',
}));
app.use(cookieParser())
//news route
app.use('/api/news',newsRoute);
//user route
app.use('/api/user',userRoute);


//db connection and server starting
mongoose.connect(DBURL).then(()=>{
    console.log(' db connected');
  app.listen(port,()=> console.log('starting server im port ' + port))
}).catch((err)=>{
    console.log('db connection fail !',err)
});

