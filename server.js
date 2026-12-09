const express = require('express');//importing express
const cors = require('cors') // cross origin resource sharing
const helmet = require('helmet') // to provide extra security for the headers
const connectDB = require('./config/db.js');
require('dotenv').config() // to access environmental variables

const app = express();
connectDB();
app.use(cors({origin:process.env.CLIENT_URL}));//It is a mechanism that allows a server to specify which external origins are permitted to access its resources through browsers.
app.use(helmet());
app.use(express.json()); // to make our application understand the data sent in the json format

app.get("/api/health",(req,res)=>{
    res.json({status: "ok" , message:"medivoice server is running"});
})
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`medivoice is Listening at the Port ${PORT}`);
})