const express=require("express");
const { request } = require("http");
const app = express();
const path =require("path");
const port =8080;
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.get("/",(req,res)=>{
    res.render("home.ejs");
})
app.use(express.static('public'));
app.get("/dice",(req,res)=>{
    let num=Math.floor(Math.random()*6)+1;
    res.render("rollDice.ejs",{diceVal:num});
})

const followers=["adam","munnilal","lalchand","dingaram","jugnu"];
app.get("/ig/:username",(req,res)=>{
    let {username}=req.params;
    res.render("instag.ejs",{username,followers});
})



app.get("/hello",(req,res)=>{
    res.send("hello");
})
app.listen(port,()=>{
    console.log(`listening on port ${port}`);
})
