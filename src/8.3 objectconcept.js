/*objets: non premitive data type
1. they have the reference no fix memory
2. our body is the object
3. our name is the object reference name
4. we all have object properties like: 2 eyes 2 ears etc.
5. in every object we store value in key-value pair but not like hashmap type.
6. key will always a string
7. duplicate keys and value allowed and it will always give the latest value
*/

//WAP to create, add and delete and update values here

// create a object using key value format:
let user = {
name: 'Tom',
age: 30,
city: 'LA',
isActive: true
};
console.log(user);//{ name: 'Tom', age: 30, city: 'LA', isActive: true }
console.log(user.name);//Tom  GET call
console.log(user.age);//30
console.log(user.tel);//undefined
console.log(user['city']);//LA  use either user.city method or this one with []

// we can create addtional key val pair anytime in object like:
user.email = 'tom@gmail.com',
console.log(user);

//to delete anything from object: DELETE Call
delete user.age;
console.log(user);

//update a pair: UPDATE Call
user.name = 'Tom Automation';
console.log(user);


//we can create object inside the object or nested object like below:
let usr = {
name: 'Tom',
age: 30,
city: 'LA',
isActive: true,
address:{
    flat: 101,
    zip: 545454,
    lat: 12.33,
    log: 11.22
},
 name: 'Lisa'  // it will take latest duplicate key name = lisa and print
};


console.log(usr.name);//Lisa
console.log(usr.address);//{ flat: 101, zip: 545454, lat: 12.33, log: 11.22 }
console.log(usr.address.flat);//101
console.log(usr.address.zip);//545454 or below is another way t fetch zipcode
console.log(usr.address['zip']);//545454 

// By using delete keyword we can delete any property any time like:
delete usr.age;
console.log(usr);// age will be deleted





