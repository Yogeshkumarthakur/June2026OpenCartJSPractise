// create 3 objects with different names: do the referece change
let u1 = {
name: 'Tom',
age: 30,
city: 'LA',
};

let u2 = {
name: 'ankit',
age: 20,
city: 'pune',
};

let u3 = {
name: 'praveen',
age: 40,
city: 'delhi',
};

console.log(u1);//{ name: 'Tom', age: 30, city: 'LA' }
console.log(u2);//{ name: 'ankit', age: 20, city: 'pune' }
console.log(u3);//{ name: 'praveen', age: 40, city: 'delhi' }


console.log('******************');
u1 = u2;
console.log(u1);//ankit
console.log(u2);//ankit
console.log(u3);//pravin

console.log('******************');
u2 = u3;
console.log(u1);//ankit
console.log(u2);//pravin
console.log(u3);//pravin

console.log('******************');
u3 = u1;
console.log(u1);//ankit
console.log(u2);//pravin
console.log(u3);//ankit