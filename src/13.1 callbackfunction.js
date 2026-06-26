//callback: a CB function is a simple fun passed as an argument to another fun. which will be called later.

//call by value
//call by obj ref
//call by fun: callback

//annonymous fun
let sayhi = function(){
    console.log('hi');
}

let sayHello = function(callback){
    callback();
}

sayHello(sayhi);//calling a fun by passing a function name

console.log("***********");

//Another Example: we created 4 fun below: we can call them as a utility function
//arrow fun
let add = (a, b) => a + b;
let sub = (a, b) => a - b;
let mul = (a, b) => a * b;
let div = (a, b) => a / b;

//I dont want to expose above fun's to the user's, so we just give 1 simple fun to the user, let's say calculator
//core function: end user function
// function calculator(a, b, callback) {
//    console.log(callback(a,b));
// };

//its look like encapsulation. we are not exposing to the user
//so here, we are calling a fun by passing a fun name
// calculator(10, 20, add);//30
// calculator(100, 50, sub);
// calculator(10, 30, mul);
// calculator(10, 2, div);

console.log("***********");

//Now if u just want to return in above fun then use return keyword like below:

function calculator(a, b, callback) {
return (callback(a,b));
};

//calling return keyword fun and store in similar var dont use let again & again
let r1 = calculator(10, 20, add);
console.log(r1);//30

r1 = calculator(10, 20, sub);
console.log(r1);//30

r1 = calculator(10, 20, mul);
console.log(r1);//30

r1 = calculator(10, 20, div);
console.log(r1);//30

console.log("***********");





//normal function
function initDriver(browserName){
    console.log('browser name: ' , browserName);

    switch (browserName.trim().toLowerCase()) {
        case 'chrome':
            console.log('launch chrome');
            return true;
            
            case 'firefox':
            console.log('launch firefox');
            return true;
    
            case 'edge':
            console.log('launch edge');
            return true;
    
            default:
            console.log('Please pass the right browser:' , browserName);
        return false;
    }

};

    //now we can use above function by passing it as a parameter in another function like:
    function enterURL(browserName, url, callback){
        console.log('starting the testcase execution....');

        if(callback(browserName)){
        console.log('enter the url: ' , url);
        }
    };



    //calling a enterURL fun and will pass callback fun as a parameter below
    enterURL('chrome', 'https://www.google.com', initDriver);





    //now new example: diretly passing the body of call back instead of writing callback
    function myCalc(a, b, callback){
        return callback(a, b)
    };

    //calling above funtion by using callback body(arrow func here or pass normal fun)
    let t1 = myCalc(10, 20, (a, b) => a + b);
    console.log(t1);//30

    t1 = myCalc(10, 20, (a, b) => a / b);
    console.log(t1);//30






    //Another Example: now calling callback func body which we created instead of callback directly
    function launchBrowser(browserName, callback){
        return callback(browserName);
    }

    let flag = launchBrowser('chrome', (browserName)=>{
    console.log('browser name: ' , browserName);

    switch (browserName.trim().toLowerCase()) {
        case 'chrome':
            console.log('launch chrome');
            return true;
            
            case 'firefox':
            console.log('launch firefox');
            return true;
    
            case 'edge':
            console.log('launch edge');
            return true;
    
    
        default:
            console.log('Please pass the right browser:' , browserName);
        return false;
    }

});

if (flag){
    console.log('enter the url');
}

console.log("**********");

//the main purpose of the callback fun is: it is very easy to supply a fun as a paramter/argument
let num = [1, 2, 3, 4, 5];
num.forEach(e => console.log(e));//here for Each is a normal array func and this arraw func is callback here e => console.log(e)



//there is a filter function which will give u only filter value like:
let nm = num.filter(e => e > 3);
console.log(nm);//