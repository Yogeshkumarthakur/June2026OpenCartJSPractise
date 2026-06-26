/*
Function:  Funtion will always be non primitive and will store in heap memory and 
when we call the function it goes in stack and after complition again come back to heap.

1. array, promise, object, function, all goes into heap memory.
2. creating function without a class is known as function but inside 
a class if we create function is called method in JS*/


//1. WAP - simple function: no input and no return
//test();
function test(){ //no input and no output or return/ void
    console.log('test funtion');
    console.log(typeof test);//function

}
test(); //call function: directly we can call above or below declaration as well

//Another example of Function:
function printinfo(){ //void
    console.log('hello automation');
}
printinfo();//hello automation

console.log("***************");



//2. no input but some return
function getTrainerName() {
    console.log('get Trainer name');
    let trainerName = 'naveen';
    return trainerName;// return keyword should be the last statement of the function
    }
let name = getTrainerName();// better approach to store in a variable
console.log(name);


//calling the same above fun again
console.log(getTrainerName());// its a shortcut but not a good practise

console.log("***************");




//3 some input and some return:
/**
 * @param {number} a 
 * @param {number} b 
 * @returns 
 */
function add (a, b){ // while passing parameter in function no need to write let/var/char
    console.log('adding two number');
    let c = a + b; /// here c is the local variable
    return c;
}

let res = add(10, 20); // 2 value /arguments
console.log(res);


//calling above add function again
let r = add(100, 200);//'call by value': calling a funtion by passing the value is called call by value
console.log(r);

console.log("***************");



/*AC: create a function.
which will calculate the student marks.. range 1 to 100.
input param: studentName (string)
return: marks of that student (number)
if student name is not found... return -1*/

/**
 * 
 * @param {string} studentName 
 * @returns this function return the student marks
 */

//Note: After return keyword we should not write any stmt

function getStudentMarks(studentName){
    console.log('getting marks for student: ' + studentName);

    if(studentName === 'ravi' ){
        return 90;
    }

    else if(studentName === 'uday' ){
        return 80;
    }

     else if(studentName === 'ankit' ){
        return 100;
    }

    else{
        console.log(`${studentName} is not found`);
        return -1;
    }

};

let m1 = getStudentMarks('ravi');
console.log(m1);

console.log("***************");

//WAP above program with switch case statement 
//return and break should not use to-gether
//use document like below to get the sugestion for  trim() tolowercase() etc methods

/**
 * 
 * @param {string} studentName 
 */

function getMarks(studentName){
    console.log('getting marks for student: ' + studentName);

    switch (studentName.trim().toLowerCase()) {
        case 'ravi':
             return 90;
        case 'pooja':
             return 80;
        case 'uday':
             return 100;
    
        default:
            console.log(`${studentName} is not found`);
            return -1;
    }

}
//Now calling getMarks method
let m2 = getMarks('ravi');
console.log(m2);

console.log("***************");


//wap to getTotalBilling
/**
 * 
 * @param {number} productPrice 
 * @param {number} tax 
 * @param {number} lateFee 
 */

function getTotalBilling(productPrice, tax, lateFee, gst){ 
console.log('calculating the final billing');
return productPrice + tax + lateFee//gst is missing in logic in this line so will not be calculated
}

let amt = getTotalBilling(1000, 10, 20, 5);
console.log(amt);
console.log(typeof getTotalBilling); // type of function will always a FUNCTION
console.log(getTotalBilling.name); // to print name of the funtion on console -- getTotalBilling
console.log(getTotalBilling.length);//4
