//funtion expression: used to give short name to a function when it is having long name
//In below example:
//Funtion expression name: cart
//actual funtion name: addToCart

let cart = function addToCart(){
    console.log('add to cart');
    return 100;
}

//since we have defined variable so this function cant be call alone else will give error like below
//addToCart();//error

//it need to call with variable name like below and we can store in a another variable to get it print on console
let n1 = cart();
console.log(n1);
