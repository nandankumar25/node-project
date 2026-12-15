const express = require('express');
const { Auth } = require('./middleware/auth.js');
const app = express();

const FoodMenu = [
      { id: 1, food: "Chowmein", category: "veg", price: 500 },
      { id: 2, food: "Butter Naan", category: "veg", price: 100 },
      { id: 3, food: "Chicken", category: "non-veg", price: 1000 },
      { id: 4, food: "Mutton", category: "non-veg", price: 1500 },
      { id: 5, food: "Momo", category: "veg", price: 300 },
      { id: 6, food: "Chai", category: "veg", price: 50 },
      { id: 7, food: "Rajma", category: "veg", price: 300 },
      { id: 8, food: "Roti", category: "veg", price: 20 },
      { id: 9, food: "Lolipop", category: "non-veg", price: 700 },
      { id: 10, food: "Kebab", category: "non-veg", price: 400 },
      { id: 11, food: "Paneer", category: "veg", price: 800 },
      { id: 12, food: "Pizza", category: "veg", price: 600 },
      { id: 13, food: "Burger", category: "veg", price: 250 },
      { id: 14, food: "Fish Curry", category: "non-veg", price: 900 },
      { id: 15, food: "Biryani", category: "non-veg", price: 350 }
];


app.use(express.json());
const cart = [];
// app.use("/admin",Auth);

app.get("/food", (reqs, res) => {
      res.send(FoodMenu);
})

app.post("/admin", Auth, (reqs, res) => {

      FoodMenu.push(reqs.body);
      res.status(201).send("food added in the menue")
      console.log(FoodMenu);


})

app.delete("/admin", Auth, (reqs, res) => {

      const id = parseInt(reqs.query.id);
      const index = FoodMenu.findIndex((item) => item.id === id);

      if (index === -1) {
            res.send("item is not exist");
      }
      else {
            FoodMenu.splice(index, 1);
            res.status(200).send("item deleted successfully");
            console.log(FoodMenu);
      }


})

app.post("/add-to-cart", (reqs, res) => {
      const id = parseInt(reqs.body.id);
      console.log(id);
      const food = FoodMenu.find((item) => item.id === id);
      console.log(food);
      if (food) {
            cart.push(food);
            res.send("item added");
      }    
})

app.delete("/delete/:id",(reqs,res)=>{
        const id=parseInt(reqs.params.id);
        const index=cart.findIndex((item)=>item.id===id);
        cart.splice(index,1);
        res.status(201).send("data sucessfully deleted");
        console.log(cart);
})

app.get("/cart-data",(reqs,res)=>{
       if(cart.length==0){
            res.send("your cart is empty");
       }
       else{
            res.send(cart);
       }
})

 app.get("/error",(reqs,res)=>{
      try {
            JSON.parse("gfnf hfth");
      } catch (error) {
            res.send(`error: ${error.message}`);
      }
      
 })

app.listen(4000, () => {
      console.log("server is running on 4000");
})