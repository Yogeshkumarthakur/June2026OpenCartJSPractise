let num = [10, 20, 30, 40 ];

console.log(num);// [ 10, 20, 30, 40 ] values of the array
console.log(num.length);//4 length of the array

//push: at the end value will be added
num.push(50); // at the end value will be added
console.log(num); // [ 10, 20, 30, 40, 50 ]

//unshift: at the start value will be added
num.unshift(5);// will be added at the li =lowest index 
console.log(num);[ 5, 10, 20, 30, 40, 50 ]

//pop(): from the end value will be removed
num.pop(); // 50 will be removed
console.log(num);[ 5, 10, 20, 30, 40 ]

//it will also tell u which value it removed, just store in some variable like below:
let i = num.pop(); // 40 will be removed
console.log(i);//40

//shift: remove the first value
num.shift();// 5 will be removed because it was at first position
console.log(num);//[ 10, 20, 30]

//Splice: very powerful method imp for interview
//it is used to replace the element from anywhere when we have some complex scenarios
//else we have direct methods above like push, shift etc..

//WAP to replace first element:
let fruits = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits); //[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits.splice(0, 1, 'watermelon');
console.log(fruits);//[ 'watermelon', 'grapes', 'banana', 'cherry' ]

//WAP to replace first element and remove 2 element:
let fruits1 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits1);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits1.splice(0, 2, 'watermelon');
console.log(fruits1);//[ 'watermelon', 'banana', 'cherry' ]

//WAP to remove from 1st postion and dont replce anything
let fruits10 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits10);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits10.splice(0, 1);
console.log(fruits10);//[ 'grapes', 'banana', 'cherry' ]

//WAP to remove 2 element: and dont replace amny thing
let fruits2 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits2);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits2.splice(0, 2 );
console.log(fruits2);//[ 'banana', 'cherry' ]

//WAP to to remove from 1st postion and  replce with testing at 1st position
let fruits11 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits11);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits11.splice(0, 1, 'testing');
console.log(fruits11);//[ 'testing', 'grapes', 'banana', 'cherry' ]

//WAP to replace first 2 element with 'melon','berry'
let fruits3 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits3);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits3.splice(0, 2, 'melon','berry');
console.log(fruits3);//[ 'melon', 'berry', 'banana', 'cherry' ]

//WAP to replace first 2 element with 1000
let fruits4 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits4);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits4.splice(0, 2, 1000);
console.log(fruits4);//[ 1000, 'banana', 'cherry' ]

//WAP to remove all the values 
let fruits5 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits5);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits5.splice(0, fruits5.length);
console.log(fruits5);//[]  everthing will be gone only we get blank array

//WAP to add 1 value before 1 without replacing any value
let fruits6 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits6);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits6.splice(1,0,'melon')
console.log(fruits6);//[ 'apple', 'melon', 'grapes', 'banana', 'cherry' ]

//WAP to add 1 value and replace  value at 2st postion
let fruits7 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits7);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits7.splice(1,1,'melon')
console.log(fruits7);//[ 'apple', 'melon', 'banana', 'cherry' ]

//WAP to add multiple value after 1st postion and remove 2nd value graps
let fruits8 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits8);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits8.splice(1,1,'melon', 'berries')
console.log(fruits8);//[ 'apple', 'melon', 'berries', 'banana', 'cherry' ]

//WAP to add berries at the end without replacing anything
let fruits9 = ['apple','grapes', 'banana', 'cherry'];
console.log(fruits9);//[ 'apple', 'grapes', 'banana', 'cherry' ]
fruits9.splice(fruits9.length, 0, 'berries')
console.log(fruits9);//[ 'apple', 'grapes', 'banana', 'cherry', 'berries' ]

console.log('--------------');

//WAP to define the index of these array
let marks = [1, 2, 3, 4, 1, 5, 6, 1];
console.log(marks.indexOf(1));//0
console.log(marks.indexOf(5));//5
console.log(marks.indexOf(4));//3
console.log(marks.indexOf(50));//-1  not undefined

//WAP to define the index of second 1 
let mark = [1, 2, 3, 4, 1, 5, 6, 1];
console.log(mark.indexOf(1));//0
console.log(mark.indexOf(1, 1));//4 -> start counting from 1 because second 1 is available at 4th index

//0r

//WAP to define the index of second 1 using formula
let mar = [1, 2, 3, 4, 1, 5, 6, 1];
console.log(mar.indexOf(1));//0
console.log(mar.indexOf(1, mar.indexOf(1)+1));//4 -> 2nd occurance of 1


//WAP to define the index with better example of fruits
let myfruit = ['apple','grapes', 'banana', 'apple','cherry','apple'];
console.log(myfruit.indexOf('apple')); // first occurance of apple
console.log(myfruit.indexOf('apple',myfruit.indexOf('apple')+1));// 2nd occurance of apple
//console.log(myfruit.indexOf('apple',)); //5 will come harcoded value we entered

//store in some variable:

let p = myfruit.indexOf('apple',myfruit.indexOf('apple')+1);
console.log(myfruit.indexOf('apple',p+1));//3rd occurance of apple which is 5

// Formula for above equation is
// 1st find it
//2nd: 1st+1
//3rd: 2nd+1
//4th: 3rd+1
