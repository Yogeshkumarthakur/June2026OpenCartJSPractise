//Destructuring:
//clean way to extract the value from array or objects and assign them to variable in a single line.
//here we are fething only required value from the object this is known as destructuring.


//below are the example of Array destructuring:

let [a,b,c] = [10, 20,30];
console.log(a, b, c);// 10 20 30

//another ex:
let arr = [40, 50, 60];
let [x, y, z] = arr;
console.log(x,y,z);//40 50 60

let [p, , r] = arr;
console.log(p, r );//  40 60

let ar = [10, 40];
let [a1, b1 = 50] = ar;
console.log(a1);//10
console.log(b1);//50 will be relplaced by 40 now, if you dont give 40 then b1=50

 let num = [1, 2, 3, 4, 5];
 let [t1, t2,...pop] = num;
 console.log(t1);//1
 console.log(t2);//2
 console.log(pop);//[3,4,5]

 //Object destructuring: below are the example of Object destructuring

let user = {
    name: 'Tom',
    age: 30
};

let {name, age } = user;
console.log(name, age);//Tom 30

console.log("*********");

//another ex:
let customer = {
    name: 'Peter',
    age: 40, 
    city: 'LA',
    zip: 1010
};

function placeOrder ({ name, city}){
    console.log(name, city);
}

placeOrder(customer);//Peter LA . here we are fething only required value from the object this is known as destructuring


//another ex of destructuring:
function launchBrowser({browserName, headless, url}){
    console.log(browserName, headless, url);
}

let page = {
    title: 'login',
    browserName: 'chrome',
    url: 'https://nal.com',
    headless: true,
    footer: [1, 2, 3]
};

launchBrowser(page);// it will give u only 3 values: chrome true https://nal.com

