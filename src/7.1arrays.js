//Arrays in JS: collection of different or similar datatypes.
// in JS Arrays are always dynamic, means there is no limit to store the data
//below is the example of number array, where we use only similar kind of data is knows as homogenous,
//1 Dimension Array
let num = [10, 20, 30, 40 ];//length = 4

console.log(num);// will print all the arrays values: [ 10, 20, 30, 40 ]
console.log(num[0]);//10
console.log(num[3]);//40
console.log(num[4]);//undefined
console.log(num[-1]);//undefined


//li = 0
//hi = length -1 = 3
console.log(num.length);//4
console.log("li = " + 0);//0
console.log("hi = " + (num.length-1)); //3

num[4] = 50; // at 4th index it will add the 50
console.log(num);//[ 10, 20, 30, 40, 50 ]
console.log(num.length);//now length increase to 5 now

num[10] = 100; 
console.log(num);
console.log(num[8]);//undefined
console.log(num[9]);//undefined
console.log(num[10]);//100

num[8] = 800;
console.log(num);

console.log('-------------');

let stName = ['tom', 'ravi'];
console.log(stName); //[ 'tom', 'ravi' ]
stName[0] = 'yogesh';
console.log(stName);
stName[5] = 'rohit';
console.log(stName);

console.log('-------------');

//multiple type of data also we can use
// hetrogenous array: we mix different data

let empData = ['pratik', 30, 'SDET1', 'IBM', 12.33, true];//[ 'pratik', 30, 'SDET1', 'IBM', 12.33, true ]
console.log(empData);
console.log(typeof empData);//object

console.log('-------------');

//array with constant: we can not replace all values together but  we can replace value 1 by 1 like below:
// in let we can replace

const p = [10, 20, 30];
console.log(p);
p[0] = 500;
console.log(p);

// we can add the value at any time with const, var, let and it doesn't matter
const p = [10, 20, 30];
console.log(p);//[ 10, 20, 30 ]
p[3] = 40;
console.log(p);//[ 10, 20, 30, 40 ]

console.log('-------------');

//creating string array but type of arrays is always object

let product = ['macbook pro', 'imac', 'samsung galaxy']//[ 'macbook pro', 'imac', 'samsung galaxy' ]
console.log(product);
console.log(typeof product);//object

console.log('-------------');

//one additinal method also avaialble in case wanna use Array.of : it will Returns a new array from a set of elements.
// in this method u can use anything string, numbers etc.
 let nm = Array.of(1,2,3);
 console.log(nm);//[ 1, 2, 3 ]

let st = Array.of('yogesh');
 console.log(st);//[ 'yogesh' ]

 //Another method is Array.from : whenever we need seperate characters, we can use this menthod Array.from

 let pro = Array.from('playwright');
 console.log(pro);
  //'p', 'l', 'a', 'y',
  //'w', 'r', 'i', 'g',
  //'h', 't'
  //]
  
 //Array.from method will only work for string: 
 let pr = Array.from('12345');// [ '1', '2', '3', '4', '5' ]
 console.log(pr);

//Array.from method if use wthout string then it will give u empty array 
 let wr = Array.from(12345);// [] empty array will come
 console.log(wr);

