// creating server and handling url with express js
const http=require("http");
const express =require("express");
const app= express();

app.get("./" ,(req,res) => {
    return res.send("This is about Homepage");
});


const NewServer = http.createServer(app);

NewServer.listen(8500, () => {
    console.log("server started");
});
