// create a folder first
// intialize nodejs using npm init -y
// install express npm i express
// to run node server.js


const express = require('express'); // create a instance of express
const app = express(); // give app name to that instance for further use

const bodyParser = require('body-parser'); // using bodyParser for frtching data sending by post / put api

app.use(bodyParser.json()); // specifaccly telling app for parsing dtata from json data type

app.listen(3000, () => {
    console.log("server started at 3000"); // gving portname on whihc servwe will run
})

app.get('/', (req, res) => {
    res.send("Hello jii") // providing route and get on http
})

app.get('/hello', (req, res) => {
    res.send("Hello vansh jii")
})

app.post('/add', (req, res) => {
    const{name} = req.body;
    console.log(name);
    res.send("done babes"); // using post command but cont display on browser post
})

const mongoose = require('mongoose'); // it is an ODM to connect database to our backend

mongoose.connect('mongodb://127.0.0.1:27017/namesPractice') // using mongoose to connecct our mongodb localhost line wiht database retruns promise 
.then(() => console.log("MongoDB Connected")) // if connection done then 
.catch(err => console.log(err)); // if not then error
