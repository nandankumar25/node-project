const mongoose=require('mongoose');
const url = "mongodb://127.0.0.1:27017/BookStore";

 const Connectdb=async ()=>{
       await mongoose.connect(url);
 }
 module.exports=Connectdb;