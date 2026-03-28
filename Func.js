function makeTea(typeOfTea){
    return `Making ${typeOfTea}`;


}
 let tea=makeTea("Lemon Tea")
 //console.log(tea)
 

 //
 function orderTea(teaType){
    function confirmOrder(){
        return "Order is confirmed";
    }
    return confirmOrder();

 }
 let confirmedOrder=orderTea("Chai")
 //console.log(confirmedOrder)

// Arrow function

const calculateTotal=(price,quantity)=>{
    return price*quantity
}
totalValue=calculateTotal(5,10)
//console.log(`Total Value of Commodity is: ${totalValue} `)

//


function createTeaMaker(){
    return function (teaType){
        return `making ${teaType}`
    }

}
let teaMaker= createTeaMaker();
let outcome = teaMaker("Lemon Tea");
console.log(outcome);