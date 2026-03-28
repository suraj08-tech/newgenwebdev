let teaflavors=new Array("ginger tea","oolong tea","lemon Tea")

teaflavors[0]
let firstTea=teaflavors[0]
//console.log(firstTea)


let cities=["Mumbai","Delhi"]


cities.push("Chennai");
//console.log(cities);

// to create soft copies

let tea=["ginger tea","lemon tea"]
let lastTea=tea

//console.log(lastTea)
//console.log(tea)

// hard copy in JS


let TopCities=["NYC",'singapore',"LA"]
let hardCopy=[...TopCities]
TopCities.pop(0)

//console.log(TopCities)
//console.log(hardCopy)


let euroCities=["Paris","Oslo"]

let AsianCities=["Delhi","Bangkok"]

let worldCities=euroCities.concat(AsianCities)

//console.log(worldCities)


let sum=0;
let i=1;
while(i<= 5) {
    sum += i;
    i++
}
//console.log(sum)


 //let teaCollection=[]
//let  Tea;

  //  do{
       // Tea=promt("enter your tea:")
     
    ///if(Tea !="stop"){
        ///teaCollection.push(tea)
   // }
 //}
    
   /// while(tea!= "stop")



 let MultiNumbers=[]
let numbers=[1,2,3]

 for(let l=0;l<numbers.length;l++) {
    takeNumber = numbers[l]*numbers[l]
      MultiNumbers.push(takeNumber)
        }
      //  console.log(MultiNumbers)

      //Write a 'for' loop for an array which goes through the and stops when it finds "stop" and store it in new variable
let customArr=["rain","stop","run","fast"]
let SelectedArr=[];

for(let i=0;i<customArr.length;i++){

    if(customArr[i]=="stop"){
        break;
    }
    SelectedArr.push(customArr[i])


}
//console.log(SelectedArr)

//write a for 'loop' that loops through the array [] and skips if finds " " it and store new array in new variable

let favCities=["Delhi","Kolkata","Indore","Mumbai","Paris","Ahmedabad","Hyderabad"]

let new_City=[];
for(let i=0;i<favCities.length;i++){
if(favCities[i]==="Paris" || favCities[i]==="paris"){
    continue;

}


    new_City.push(favCities[i])
}

 //console.log(new_City)


 // for-in loop in JS