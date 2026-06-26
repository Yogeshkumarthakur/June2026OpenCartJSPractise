//when u want your program should not terminate despite null or undefined
// simply put ? after obj and it will execute whole program
let obj = {
    name: 'Tom',
    age: 20
};

obj = null;

//console.log(obj.name);// TypeError: Cannot read properties of null (reading 'name')
console.log(obj?.name);// undefined
console.log('hello world'); //undefined hello world