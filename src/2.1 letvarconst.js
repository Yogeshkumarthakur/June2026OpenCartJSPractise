
//numbers, boolean, string

// var, let, const

//1. var: used in old jS - never use it in modern JS/tools/PW

//Declartion: Problem is allowing duplicate variables if we use var and re-declaration is allowed
var x = 10;
var x = 20;
var x = 30;
console.log(x);

//reassignment
var y = 100;
y = 200;
y = 300;
console.log(y);

//3. Hoisting
console.log(t); //undefined
var t = 90;
console.log(t);


//2. let:
//Declartion: with let re-declaration is not allowed, thats why it is powerful feature
let p = 10;
console.log(p);

let a;
console.log(a);//undefined

//reassignment: it is allowed with let also 
let total = 900;
total = 970;
total = 1000;
console.log(total); //1000

//Hoisting: hoisting is allowed with "let" but with error at RunTime RT
console.log(h); //undefined
let h = 25;



//3. const: we cannot change the const var value. it is always fix like Final in java
//when to use it => title,url,logo,hours, base url, week, month, distance between 2 things
const PI = 3.14;
const LOGIN_TITLE = 'LoginPage';
const DAYS_In_WEEK = 7;

//Ex:
let days = 7; // it should define with constant var rather than let
let salary = 100*days;
console.log(salary);

//duplicate var not allowed here. const always need to initillize always//hostining is not allowed.
//const tr = 100;
//const tr = 100;






