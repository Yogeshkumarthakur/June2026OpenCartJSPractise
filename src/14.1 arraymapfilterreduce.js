//1. returns: return a new array and existing array will not impact aswell
//2. filter means filter the data
//3.reduce: combine everthing into 1 value, not array and return the single value: here we use 2 paranthesis
//4. map: is used just for tranforming the data and it will transfer every element of the given array and map fun always taking callback func
// like in below line this is a callback fun e => e * 2)
let number = [1, 2, 3, 4, 5];

//we are using map fun below. we create 1 varibale like e inside a map. 
// this argument will behave like callback fun. only 1 argument so need to write return keyword

let num = number.map(e => e * 2);
console.log(num);//[ 2, 4, 6, 8, 10 ]
console.log(number);// [ 1, 2, 3, 4, 5 ] original array will not impact

//now doing square of array using map
let sqrt = number.map(e => e * e );
console.log(sqrt);//[ 1, 4, 9, 16, 25 ]

//now convert the array in upper casse using map:
let empNames = ['uday', 'ankita', 'navya', 'sumit'];
let nameUpper = empNames.map( e => e.toUpperCase());
console.log(nameUpper);//[ 'UDAY', 'ANKITA', 'NAVYA', 'SUMIT' ]


//2. filter: get only required data out of bulk data. it remove the element on the basis of given cond
let numbers = [10, 25, 30, 45, 50, 60];
let grThan30 = numbers.filter(n => n > 30);//[ 45, 50, 60 ]
console.log(grThan30);

//give me only even numbers:
let evens = numbers.filter(n => n % 2 === 0);
console.log(evens);//[ 10, 30, 50, 60 ]

//give me name whoes lenght is greateer than 3
let names = ['Naveen', 'Yogesh', 'Jai','Sam','Om', 'Kuldeep']
let longNames = names.filter(n => n.length > 3);
console.log(longNames);//[ 'Naveen', 'Yogesh', 'Kuldeep' ]

//give me name whoes lenght is not greater than 3. You can use any conditions
let name = ['Naveen', 'Yogesh', 'Jai','Sam','Om', 'Kuldeep']
let longName = name.filter(n => n.length != 3);
console.log(longName); [ 'Naveen', 'Yogesh', 'Om', 'Kuldeep' ]


//we can use single filter like:
let productData = ['apple macbook', 'apple iph', 'samsung galaxy', 'canon', 'apple air'];
let appleProducts = productData.filter(n => n.startsWith('apple'));
console.log(appleProducts);//[ 'apple macbook', 'apple iph', 'apple air' ]

 //we can use multiple filter along with map aswell like:
let prductData = ['apple macbook', 'apple iph', 'samsung galaxy', 'canon', 'apple air'];
let applePrducts = prductData
                            .filter(n => n.startsWith('apple'))
                                .filter(n=> n.includes('iph'))
                                    .map(n=> n.replace('iph', 'iPhone'));
console.log(applePrducts);//[ 'apple iPhone' ]



//reduce: combine everthing into 1 value, and return the single value, not array: here we use 2 paranthesis
let numData = [10, 20, 30, 40, 50];
let total = numData.reduce((sum,n)=> sum + n, 0)
console.log(total);//150

//Another example: seperated by space or , whatever u want u can use it
let empAddress = ['500', 'Rainbow apts', 'pune', 'India'];
let actAddress = empAddress.reduce((address, word)=> address + word+" ", "");
console.log(actAddress);//500 Rainbow apts pune India 

//WAP for number array, make them even -->square -->sum
let myNumbers = [1,2,3,4,5,6,7,8,9,10]; // size 10
let finalSum = myNumbers
      .filter(e => e % 2 === 0) //[2,4,6,8,10]  //size 5
      .map(e => e * e)//[4,16,36,64,100]   //size 5
      .reduce((sum, n) => sum + n, 0);
      console.log(finalSum);//220

