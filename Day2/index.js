const express=require('express');
const app=express();
const port=3000;
const data=[
  {id:1,name:"nandan",age:20},
  {id:2,name:"kundan",age:25},
  {id:3,name:"chandan",age:30}
]

const authors = [
    { id: 1, bookName: "The Alchemist", authorName: "Paulo Coelho" },
    { id: 2, bookName: "Wings of Fire", authorName: "A.P.J. Abdul Kalam" },
    { id: 3, bookName: "The Alchemist", authorName: "Paulo Coelho" },
    { id: 4, bookName: "Rich Dad Poor Dad", authorName: "Robert Kiyosaki" },
    { id: 5, bookName: "Wings of Fire", authorName: "A.P.J. Abdul Kalam" },
    { id: 6, bookName: "Atomic Habits", authorName: "James Clear" },
    { id: 7, bookName: "The Alchemist", authorName: "Paulo Coelho" },
    { id: 8, bookName: "Atomic Habits", authorName: "James Clear" },
    { id: 9, bookName: "Think and Grow Rich", authorName: "Napoleon Hill" },
    { id: 10, bookName: "Rich Dad Poor Dad", authorName: "Robert Kiyosaki" }
];

app.use(express.json());

app.use((reqs,res,next)=>{
     console.log("middleware excuted");
     next();
})
app.get("/data",(reqs,res)=>{
    
     res.send(data);
})

app.get("/user/:id",(reqs,res)=>{
  //  console.log(reqs.params)
  //  data.map((x)=>{
  //       if(x.id==parseInt(reqs.params.id)) res.send(x);
  //  })

     const user=data.find((x)=> x.id==parseInt(reqs.params.id));
     console.log(user);
     res.send(user);

})

app.post("/newdata",(reqs,res)=>{
   data.push(reqs.body);
   res.send(data);
})

app.patch("/update/:id",(reqs,res)=>{
     const id=parseInt(reqs.params.id);
     const datas=data.find((x)=>x.id===id);
     datas.age=60;
     console.log(data);

})

app.get("/author",(reqs,res)=>{
     const name=reqs.query.authorName;
     const users=authors.filter((user)=> user.authorName===name);
     res.send(users);

})

app.get("/about",(reqs,res)=>{
      res.send("about page");
})
app.listen(port,()=>{
  console.log(`server running on port ${port}`);
})