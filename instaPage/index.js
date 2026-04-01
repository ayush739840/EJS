const express=require("express");
const { request } = require("http");
const app = express();
//const path =require("path");
const port =8080;
const path = require('path');
app.use(express.static(path.join(__dirname, '../public')));
app.get("/",(req,res)=>{
    res.send("this is root page");
})
app.get("/ig/:username",(req,res)=>{
    let {username}=req.params;
    const instaData=require("./data.json");
    const data =instaData[username];
    if(data){
       res.render("instagram.ejs",{data});
    }else{
        res.render("err.ejs");
    }
});


app.listen(port,()=>{
    
    console.log(`listening on port ${port}`);
})
