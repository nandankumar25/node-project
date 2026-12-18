const express=require('express');
const app=express();
const Connectdb=require('./database');
const users=require('./model/user');

app.use(express.json());

app.get("/getinfo",async (reqs,res)=>{
    const data=await users.find({});
    res.send(data);
})

app.post("/insertdata",async(reqs,res)=>{
      try {
        await users.create(reqs.body);
        res.send("data inserted successfuly");
      } catch (error) {
        console.log(error);
      }
      
     
})

app.delete("/deleteitem/:id",async (reqs,res)=>{
    const id=reqs.params.id;
    // console.log(typeof id);
      try {

         await users.deleteOne({_id:id});
         res.send("deleted");
      } catch (error) {
         console.log(error);
      }
})


app.put("/update/:name",async (reqs,res)=>{
     const name=reqs.params.name;
       try{
         await users.updateOne({name:name},{age:50});
         res.status(201).send("data updated successfully");
       }catch(error){
         console.log(error);
       }
})
Connectdb().then(()=>{
   console.log("data base connected successfully");
   app.listen(3000,()=>{
     console.log("server listen on port 3000");
   })
}).catch((error)=>{
   console.log(error);
})
