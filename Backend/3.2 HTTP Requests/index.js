import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) =>{
    res.send("Hello Man");
})


app.get("/contact" , (req,res) =>{
    res.send("<h1>08766544324</h1>");
})


app.get("/about", (req,res) =>{
    res.send("<p> Hi my name is Alfonso Gilbert. I am a United States Marine Veteran. I served the United States Army in the 1960s");
})

app.listen(port, () =>{
    console.log(`Server running on port ${port}`);
})