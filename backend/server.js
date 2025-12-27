const express =require("express");
const User=require("./src/models/user");
const app=express();

app.listen(5000,()=>{
    console.log("Server started at 5000")
});