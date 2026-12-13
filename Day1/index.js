// const http=require('http');
// const server=http.createServer((reqs,res)=>{
//    if(reqs.url==='/'){
//        res.end("good morning");
//    }
//    else if(reqs.url==='/contact'){
//     res.end("contact page");
//    }
//    else if( reqs.url==='/about'){
//     res.end("about page");
//    }
// })

// server.listen(3000,()=>{
//    console.log("server is running on port 3000");
// })

const express=require('express');
const app=express();
app.use(express.json())
app.use("/detail",(reqs,res)=>{
    res.send({"name":"nandan","age":25});
})

app.use("/contact",(reqs,res)=>{
    res.send("contact page");
})

app.use("/about",(reqs,res)=>{
    res.send("about page");
})

 app.post("/user-data",(reqs,res)=>{
    console.log(reqs.body);
     res.send("data saved successfully");
 })


app.listen(3000,()=>{
     console.log("server is running on 3000");
})