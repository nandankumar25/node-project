// import sum from './second.js';
// console.log("hi good morning");
// sum();

const fs=require('fs');
// const data=fs.readFileSync('data.txt');
fs.readFile('data.txt',(error,data)=>{
  console.log(data.toString());
})
// console.log(data.toString());

console.log("hogfjhdsfg");