//addition: +
console.log(1+1);//2
console.log("1"+1);//11
console.log("1"+"1");//11

//substraction: -
console.log(1 -"1");//(1-1)=0
console.log("5" - 2);//5-2=3
console.log("5" - "2");//5-2=3
console.log("5" - "hello");//5-hello=NaN (Not a Number)
console.log('hello' - 10);//hello-10=NaN
console.log('hello' - 'hi');//hello-hi=NaN 

//multiplication: *
console.log(1 *"1");//(1*1)=1
console.log(-1 + "1" * 1);//(-1+1*1)=0
console.log(1 + "1" - 2);//whole expression it is checking here so 1 + "1" = 11 here not 2 so 11-2=9

//division: /
console.log(10 / "2");//5
console.log("10" / "2");//5
console.log(10 + "10" / "2");// 10 + 5 = 15 first it will divide 5th class
console.log(10 + "10" + 10);// "1010"+10=101010
console.log(10 - "10" - 10);// 10-10-10=-10
console.log(10 + "10" - 10);// "1010"-10=1000

//uranary plus: +
console.log(+"42" + 5);// add + operator before 42 and it  will convert entire "42" string into number so 42+5 = 47

//Example:
let billAmount = "1000";
console.log(+billAmount + 100); //1100  uranry operator helping us here but whatever writing on "" should be pure Number

//Another Example:
let bill = "test";
console.log(+bill + 100); //NaN
//or using old method by converting
console.log(Number.parseInt(billAmount)+ 100);//1100

//unary plus: -
console.log(-"42" + 5);// -42+5 = 37
console.log(-billAmount + 200);// -800

//floating no
let bmi = "17.88";
console.log(Number.parseFloat(bmi) + 100);//117.88   decimal converted into normal no due to parsefloat method

//
console.log(-1 + "1");//-11
console.log("1" - 1);//1 - 1 = 0
console.log(-"42" + "5");//-42 + "5" = -425
console.log(+"42" + "5");//42 + "5" = 425
console.log(+"42" + +"5");//42 + 5 = 47
console.log(+"42" - "5");//42 - 5 = 37

//DMAS: Division Multiplication Addition Substraction

