//template literals string: it is (concept) Feature name not a datatype
//back tick: ``
let mesg = `this is yogesh`;//this is yogesh
console.log(mesg);

let para = `hi this is my JS code
  i love JS
    i want to learn PW`;
console.log(para); //single or multiple line we can print using back tick.
//useful when we want to print paragraph as it is or in multiple lines

// op: I love 'javascript' coding with normal ' and ""
console.log('I love \'javascript\' coding');//I love 'javascript' coding
console.log('I love \"javascript\" coding');//I love "javascript" coding

// op: I love 'javascript' coding using back tick ``
console.log(`I love 'javascript' coding`);//I love 'javascript' coding
console.log(`I love "javascript" coding`);//I love "javascript" coding

console.log(`Hi it's my JS code`);//Hi it's my JS code

console.log(`the product is 'macbook' and price is '$12.33' `);

//dynamic values with template
let username = 'seller';
console.log(`welcome ${username}`); //with back tick no concatination required it will give output welcome seller
console.log('welcome ' + username);//with normal 'concatination is required & it will give same output welcome admin


//Another Example
let productName = 'Apple iMac';
let price = 1002.33;
console.log(`the search product name is ${productName} and price is ${price}`);


//if you want your value should print in '' or "" quote
let playerName = 'ViratKohli';
//button[text()='ViratKohli']
console.log(`//button[text()='${playerName}']`);//button[text()='ViratKohli']
console.log(`//button[text()="${playerName}"]`) //button[text()="ViratKohli"]

//Another Example
let n1 = 100;
let n2 = 200;
console.log(`the sum of n1 and n2 is ${n1+n2}`);

//Another Example
let emailId = 'automation@gmail.com';
let password = 'testing@123';
console.log(`the user credentials :
    username : ${emailId} and
    password : ${password}`);

//Another Example
let str = `hi this is yogesh here`;
console.log(typeof str);//string

//console.log take value as a array and seperated by , index wise
//Example
console.log(emailId, password, 'admin');//automation@gmail.com testing@123 admin
console.log('testing');//testing
console.log('price: ', 10); //price:  10

//'' or "" -- normal string -- static string
//`` --> dynamic string
//${} --> placeholder