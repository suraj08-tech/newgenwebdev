f // event loop js
 //function SayHello(){
    //console.log("Hi JS")

//}
// timeout function
//setTimeout(() => { 
  ////  SayHello()
//}, 5000); // time after function will show the 


// closures in JS 

function outer(){
    const greet= "Hello Closure"
    function inner(){
       // console.log(greet);
    }
    return inner;
}

const sayGreet=outer()
//console.log(sayGreet) 



// promises in JS

const MyPromise=new Promise(( resolve,reject)=>{
     setTimeout(() => {

        resolve("Hello World");
    }, 3000);
    
})
myPromise
  .then((value) => {
    console.log(value);
  })
  .catch((error) => {
    console.error(error);
  });





function FetchData(){
    return new Promise((resolve, reject ) =>{

    setTimeout(() => {
       let success=true
        if(success){
          resolve("Data Fetched Succesfully");
  }
           else{
            reject("error fetched data ");
            
           }
        
 }, 3000);
})
}
FetchData()
.then((data)=> console.log(data))
.catch((error)=> console.log(error))


// multiple fetching 
const fetchUser = fetch("https://jsonplaceholder.typicode.com/users/1").then((res) => res.json());
const fetchPosts = fetch("https://jsonplaceholder.typicode.com/posts?userId=1").then((res) => res.json());

Promise.all([fetchUser, fetchPosts]) // using all
  .then(([user, posts]) => {
    console.log("User:", user);
    console.log("Posts:", posts);
  })
  .catch((error) => { /// failures 
    console.error("Error:", error);
  });