//create 2 objects:
//here body is the objects and u1 and u2 are the object reference
//it is not mandatory all objets have exactly same no of properties
let u1 = {
name: 'Tom',
age: 30,
city: 'LA',
};

let u2 = {
name: 'ankit',
age: 20,
city: 'pune',
country: 'India'
};

console.log(u1.country);undefined

console.log('********************');

u1 = u2; 
console.log(u1.name);//ankit
console.log(u1.age);//20
console.log(u1.country);//because u1 changed to u2 so india will come now
console.log(typeof u1);//object

let u3 = {};
u3 = u1
console.log(u3);//if we skip this u3 = u1 then {} blank or empty object
//if we use this u3 = u1 then  { name: 'ankit', age: 20, city: 'pune', country: 'India' }
//Note: if we write u1 = u3 then it will give us {} object because both have no values

