//function chaining:

function login (){
    console.log('login to app');
    search();
}

function search(){
    console.log('perform search');
    addToCart();
}

function addToCart(){
console.log('add to cart');
//login();
}

login();

console.log("***********");


//recursive Function:  a fun is calling itself
function billing(){
    console.log('blling funtion');
let x = 10;
let y = x + 10;
console.log(y);
 billing(); //recursive we will get Maximum call Stack size exceeded
}
  billing(); //recursive 

  //Factorial number recursive
  //fact(3): 3*2*1 = 6
  //fact(0): 1
  //fact(1): 1
  //fact(4): 4*3*2*1 = 24
