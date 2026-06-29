import dotenv from "dotenv"
dotenv.config();
import express from "express"

const app=express();

app.get("/",(req,res)=>{
    res.send("Heloo ankiketh you are doing good bhai")
})

app.get("/personal",(req,res)=>{
    res.json({
  "name": "Aniketh Kumar",
  "email": "aniketh@gmail.com",
  "password": "Aniketh@123",
  "role": "user"
})
})

app.get("/about", (req, res) => {
    res.send("This is my deployed backend 🚀");
});

app.listen(process.env.PORT,()=>{
    console.log(`port is running at ${process.env.PORT}`)
})