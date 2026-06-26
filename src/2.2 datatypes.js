//data types: types of data:

//1. primitive datatypes: simple like numbers | not a part of object/reference | stack | Fixed memory | No GC
//2. non primitive datatype: String, Arrrays, classes, function, interface | part of object/reference |dynamic memory| Heap

//primitive datatypes:
//1. number:
let i = 10;
console.log(i);
//console.log(typeof(i)); //this is number in JS not integer
console.log(typeof i); //number / we can also write this directly without bracket


let j = 12.33;
console.log(j);
console.log(typeof(j)); //this is also number in JS not double


//1 byte = 8 bits
//size: 8 bytes = 64 bits
//To find the range of the no
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER);
//range: -9007199254740991 till  9007199254740991


//NON-PRIMITIVE DATA TYPES:
//2. string:  it will be written either '' or "" quote
let name = "Testing";
let firstname = 'Yogesh';
let gender = 'm';
let isExe = 'Y';
let specialchar = '$';//this is also string
let ph = '987654321'; //this is also string coz written in quotes

console.log(firstname); //Yogesh
console.log(typeof firstname); //String
console.log(typeof gender); //String
console.log(typeof ph); //String

let productName = 'MacBook Pro';
console.log(productName); //log is a method and console is the existing object

//size: 2 bytes per character
let e = 'abc'; //3x2=6 bytes



//3. boolean: true/false
let flag = true;//boolean coz not written in any quote
console.log(flag);

let isEmpActive = false;
console.log(isEmpActive);
console.log(typeof flag); //boolean

let rest = 'true'; 
console.log(typeof rest); //type of rest is string coz written in quote
//size: ~1 byte = 8 bits




//4. Bigint: used to store long value or large values. use n at the end
let amt = 9007199254740993n;
console.log(typeof amt);//bigint

let amts = 10n;
console.log(typeof amt);//bigint

let x = 10;//number
let y = 20n//bigint
console.log(x+y);//we cannot mix bigint with the other number

//other way of writing the bigint
let pop = Bigint(100);
console.log(pop);//100n -- bigint
console.log(typeof pop);//bigint




//5. null: nothing/no value
//size: 0 to 8 bytes approximately depends on engine
let myName = null;
let data = null;
console.log(data);//null
console.log(typeof data);//object ==JS bug




//6. undefined
let v;
console.log(v);//undefined
//size: 0 to 8 bytes approximately depends on engine

var c;
console.log(c);//undefined
console.log(typeof c);//undefined

//anything written in single or double quote will be a string
let sd = "";
console.log(typeof sd);//string

let ts = "null";
console.log(typeof sd);//string

let qa = undefined;
console.log(typeof qa);//undefined

//Note: in the Type Script we have compiler not in the java script














