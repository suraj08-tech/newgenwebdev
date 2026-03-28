//const fs = require("fs")

//fs.writeFileSync('./test.txt',"Hello to AI")
//os module 
//const os = require("os");
// no of cores in cpu ,how many threads can be used at a time (12)
//console.log(os.cpus().length);

//In Node.js, require() is a built-in function used to import modules, files, or libraries so you can use their functionality in your code.


// building an http server

const http =require("http");
const fs =require("fs");
const url=require("url");


const myserver=http.createServer((request ,response) => {
//console.log(request.headers);
const log=`${Date.now()}: ${request.method} ${request.url} New Request is Recieved!\n`;
const myUrl= url.parse(request.url,true);
//console.log(myUrl);
fs.appendFile("log.txt",log,(err,data) =>{
    switch(request.url){
        case "/":
            if(request.method === "GET")
             response.end("this is about homepage!");
        break

        case "/about": 
        response.end("this is about homepage ");
        break;
        case "/Signup":
            if(response.method === "GET")
                response.end("THIS IS a Signup Form");
            else if (response.method === "POST")
                {response.end("POST")};
            break;
        default: 
        response.end("404 Not Found");

    }


    response.end("Hello ,I Am from Server!");
});
   // console.log("New Request is Recieved!");
  //  response.end("Hello ,I Am from Server!");
});

myserver.listen(8000, ()=> console.log("Server Started!"));



