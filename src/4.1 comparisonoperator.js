//10 is eq to 10
//yogesh is eq to yogesh

// == : Loose equality  :  compare the value only
// ===: Strict equality : compare both value and type

console.log(10 == 10);//true
console.log(10 == "10");//true
console.log(10 == '10');//true

console.log(10 === 10);//true
console.log(10 === "10");//false
console.log(10 === '10');//false
console.log('10'=== 10);//false

let bill = "10000";
console.log(bill == 10000);//true
console.log(bill === 10000);//false   //it Strict comparison because 1 is string and 1 is number
console.log('10' === "10");//true  becasue both are string and value also same

//true = 1
//false = 0

console.log(true == 1);//true on the basis of value we can compare ==
console.log(1 == true);//true on the basis of value we can compare ==
console.log(true === 1);//false because 1 is boolean and other is number so cant compare
console.log(1 === true);//false because 1 is boolean and other is number so cant compare

console.log(false == 0);//true 
console.log(0 == false);//true 
console.log(false === 0);//false 
console.log(0 === false);//false 

console.log('somika' == "Somika");//false bcoz JS is case sensative both value should be same
console.log('somika' === "Somika");//false bcoz JS is case sensative both value should be same

console.log('A' == "a");//false

