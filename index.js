const http=require('http');
const server=http.createServer((reqs,res)=>{
   if(reqs.url==='/'){
       res.end("good morning");
   }
   else if(reqs.url==='/contact'){
    res.end("contact page");
   }
   else if( reqs.url==='/about'){
    res.end("about page");
   }
})

server.listen(3000,()=>{
   console.log("server is running on port 3000");
})