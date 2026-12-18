const { MongoClient } = require('mongodb');

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

async function ConnectMongoDB() {
  try {
    await client.connect();
    console.log("mongodb connected successfuly");
    const db = client.db("CSE");
    const user= await db.collection("Users").find({}).toArray();
     await db.collection("Users").insertOne({"name":"Krish","age":25,"course":"BBA"});
    console.log(user);
  } catch (error) {
    console.log("monogdb not connected due to some error");
  }
}

 ConnectMongoDB();


