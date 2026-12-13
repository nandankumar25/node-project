// import sum from './second.js';
// console.log("hi good morning");
// sum();

// const fs=require('fs');
// // const data=fs.readFileSync('data.txt');
// fs.readFile('data.txt',(error,data)=>{
//   console.log(data.toString());
// })
// console.log(data.toString());

// console.log("hogfjhdsfg");

//  fetch("http://localhost:3000/detail").then((data)=>{
//     return data.json();
//  })
//  .then((data)=>{
//   console.log(data);
//  })

fetch('http://localhost:3000/user-data', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        name: 'Nandan',
        age: 24
    })
})