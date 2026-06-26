//call by ref: calling the obj by passing the ref name
// 1 object can have multiple referece as well.
//if 1 ref will change any value in object then that value will update for other referece as well

//creating a object

let user = {
    name: 'prateek',
    age: 30,
    city: 'LA'
};

//creating a fun
/**
 * 
 * @param {object} userobj 
 */

function printUserData(userobj){
    userobj.age = 40;//updating -  age from 30 to 40
    userobj.zip = 202020;//adding
    console.log(userobj);
};

printUserData(user);//callbyRef
console.log(user.age);
console.log(user.zip);

//Note: we can create and call multiple obj ref aswell
