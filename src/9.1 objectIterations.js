let user = {
    name: 'Tom',
    age: 30,
    city: 'LA',
    isActive: true,
    address: {
    flat: 101,
    zip: 545454,
    lat: 12.33,
    log: 11.22
    },
//we can add diretly arrays as well under object like below and define the values
    devices: ['iphone' , 'mouse', 'keyboard']

};

//if we want to iterate this object we can do it by using "for in loop" 
// It is specially design to iterate the objets. like we do in array also

//To print all the Keys only. The type of Key in Object always a string
for (let key in user){
    console.log(key);
}

console.log('****************');

//To print all the values of Keys only
for (let key in user){
    console.log(user[key]);
}

console.log('****************');

//To print all key along with the values:
for (let key in user){
    console.log(key , ':', (user[key]));// clg says u can print anything , sperated
}
console.log(user.devices.length);//3

