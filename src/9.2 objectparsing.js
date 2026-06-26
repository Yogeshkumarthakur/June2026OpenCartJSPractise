// JS object ---> json : serialization (marshelling)
//JSON ---> JS object : de-serialization(unmarshelling)

//APi Automation:
//POST call: url , json

//here we will create one user object in JS and convert it into JSON and 
//supply in POST call because API undertand only JSON not object so we will do serialization

//JSON : full form "Javascript Object Notation" and it is string, it used in API 
//api response: always come in (JSON) and it is hard to read so we convert it into
//  --> JS Object which is de-serialization and use it


let user = {
    name: 'Tom',
    age: 30,
    city: 'LA',
    isActive: true
};

//JSON is a existing object available in Node JS for the conversion purpose
//below method will convert our JS object to JSON string and we are storing in var name userJson

//let userJson = JSON.stringify(user); //will print in single line
let userJson = JSON.stringify(user, null, 2); // will print in nice format
console.log(userJson);
/* it will convert like below in json format from online editor
{
  "name": "Tom",
  "age": 30,
  "city": "LA",
  "isActive": true
}*/
console.log(typeof userJson);//string

console.log('*******************');

//Now convert above JSON string into JS Object : de-serialization
let userObj = JSON.parse(userJson);
console.log(userObj);
console.log(typeof userObj);//object

//Now:
console.log(user.name === userObj.name);// true

console.log('********************');

//Now: WAP to find a equvilant JSON String of below JS Object in otherword JS Object to JSON String

let customer = {
    name: 'Ravi',
    age: 30,
    city: 'pune',
    isActive: true,
    address: {
        flat: 101,
        zip: 545454,
        lat: 12.33,
        log: 11.22
    },
    devices: ['iphone' , 'mouse', 'keyboard']

};

let customerJson = JSON.stringify(customer, null, 2);
console.log(customerJson);
console.log(typeof customerJson);//string

//call an API: given to the server

//Now convert above JSON String to JS Object
let customerObj = JSON.parse(customerJson);
console.log(customerObj);
console.log(customer.devices.length === customerObj.devices.length);//true TC pass 
console.log(customer.address.length === customerObj.address.length);//true TC pass 



//NOTE POJO: means "Plan Old Java Object"




