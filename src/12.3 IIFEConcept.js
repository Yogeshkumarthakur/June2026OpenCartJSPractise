//IIFE function: "immediate Invoke Function Expression"
//this is like a main function in java,but here we call it IIFE.
//these function has no name: thats why these are also known as Anonymous Function.
// we cant use Fun expression for iife functions
//iife u dont need to call. it will call automatically

(function(){
    console.log('hello world');
    console.log(10+20);
})();

/*
where we can use this IIFE Function?
1. read test data from csv/excel
2. DB conncetion code
3. Start the server
*/

// we can pass Parameter also in these iife funtion like below we are passing browserName:                                                                                                                             

(function(browserName){
    console.log('hello world');
    console.log(10+20);
    console.log(browserName);
})
('chrome');//iife fun  (passing value of browserName under IIFE here like 'chrome') to call it

click(); //click on element:  hence proof we can call other fun also inside iife but cant call another iife inside iife
//Note: it is possible to create new iife funtion into 1 iife fun
//creating another fun and we can call it under iife like:
function click() {
    console.log('click on element');
}



//multiple iife we can have in same file , below is another one

(function(){
    console.log('hello India');
})();

(function(){
    console.log('bye');
})();
