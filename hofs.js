const numbers = [1, 2, 3, 4, 5];

numbers.forEach(function(number) { // function(number) is the callback
 
});

function callbackFunction(){
    return console.log("hello")
}

function HigherOrderFunction(num){
    return  console.log(" I am HoF")
num()
}
HigherOrderFunction(callbackFunction)