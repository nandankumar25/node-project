const mongoose=require('mongoose');
const {Schema}=mongoose;

const UserSchema=new Schema({
   name:String,
   age:Number,
   Course:String
})

const users=mongoose.model("users",UserSchema);

module.exports=users;