import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

function logger(req,res,next){
    console.log("Request Method: ", req.method);
    console.log("Request Url: ", req.url);
    next();

}

app.use(logger);

app.get("/", (req, res) => {
  res.send("Hello");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

app.use((res,req,next) =>{
  console.log(req.url);
})

