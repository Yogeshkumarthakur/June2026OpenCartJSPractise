//Arrow funtion:  =>
//has no name: annonymous function
//used in call back function
//no need to add function keyword

//1. no param arrow function:
let print = ()=> console.log('hello JS');
print();


//2. 1 param arrow function
// here name parameter will be given to right side body

let printName = (name)=>console.log(name);
printName('Yogesh')//Yogesh

console.log("---------------");

//1 parameter another example:
let test = (a)=>console.log(a+10);
test(10);//20

console.log("---------------");


//1 parameter another example:
let printNum = (num)=>console.log(`total number: ${num + 100}`);
printNum(40);
console.log("---------------");


//1 parameter function we can remove paranthesis from total as well if we want like below:
let printTotal = total => console.log(total + 90);
printTotal(1000);
console.log("---------------");


//1 parameter function but if we have multiple lines we need to use { }
//without cury braces also u can write but it will not follow the sequence
let printBill = (billing)=> {
        console.log(billing + 90);
        console.log('billing is done');
        console.log('bye');
    }

    printBill(200);
    console.log("---------------");`

//1 parameter another way: without console.log in same line:

let pro = (a)=> a + 20;

let r1 = pro(10);
console.log(r1);

console.log("---------------");
//1 parameter another way: 

/**
 * 
 * @param {string} name 
 * @returns 
 */
let doLowerCase = (name)=> name.toLowerCase();

let lower = doLowerCase('TESTING');
console.log(lower);

console.log("---------------");


//with 2 parameters:
let sum = (a , b)=> a + b;

let p1 = sum(10,20);
console.log(p1);

console.log("---------------");

let initBrowser = (browserName)=> {
console.log('browser Name is :' + browserName );

    switch (browserName.trim().toLowerCase()) {
        case 'chrome':
            console.log('launch chrome');
            return true;

            case 'firefox':
            console.log('launch firefox');
            return true;

            case 'edge':
            console.log('launch edge');
            return true;
            
        
        default:
            console.log('plz pass the right browser' , browserName);
            return false;
    }
};

//calling above fun and storing it in flag variable

let flag = initBrowser('chrome');
console.log(flag); //we can use these flag value to write another logic like below:
if(flag){
    console.log('enter the url: google.com');
}

console.log("---------------");


//using rest paramter with arrow function
let printDetails =  (...details)=>{
console.log(details);
console.log(details.length);
return 0;
};

let s1 = printDetails('pooja', 'varsha', 'sweta')
console.log(s1);



//Normal Function

//diffrence between return and print on console statement:
//using return we can do further calculation but not with directly printing on console

function rest(){
    console.log(100);
};

function pest(){
    return 100;
};

let l1 = pest();
 console.log(l1+100-90); //110

console.log('=====================');




 //through rest parameter which is array we can call multiple array also like:
function rest(...devices){
    console.log(devices);
};
rest(['sim', 'mouse'],['iphone', 'keyboar']); //[ [ 'sim', 'mouse' ], [ 'iphone', 'keyboar' ] ]




//we can supply json / whole object also like below:
function printData(userData){
console.log(userData.name);
}

let user = {
name: 'imtiaz',
age: 30

};
//calling fun
printData(user); //Imitiaz this is call be Object