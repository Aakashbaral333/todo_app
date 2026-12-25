import express from "express";

const app= express();
const PORT=5000;

app.get("/", (req,res)=>{
    res.send("hello world!")
});

app.listen(5000,()=>{
    console.log(`Server is listening on port ${PORT}`);
})