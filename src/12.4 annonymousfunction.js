//has no name: annonymous function

//creating a annonymous fun which is having no name, so we need to store it in a 
//a expression in below example "world" is a variable/identifier/expression
//Note fun expression can be used with normal function, when there a big name of fun or
// it can be used like below with annonymous fun as well.
// annonymous fun used in call back funtion also
//hoisting is not allowed for the annonymous fun it is only allowed for simple function: means calling fun
//before declaring it


let world = function(){
    console.log('hello world');
    return 100
}
world();//hello world
console.log(world);//[Function: world] - we are not calling the funtion we are calling variable
console.log(world());// hello world 100 - here we are calling function because we use world()


//iife we dont need to call. it will call automatically but annonymouse fun we need to call
// but calling funtion inside console is not a good practise so we call it in below way
let t1 = world();
console.log(t1); //hello world 100

console.log('************');


/**
 * create a anonymous function to write swithc browser logic
 * @param {string} browserName 
 */

let initDriver = function(browserName){
    console.log(`browser name is : ${browserName}`);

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
            console.log('plz pass the right browser' , browserName);
            return false;
    }
};

// now calling the annonymous function and store it in a variable
let isInit = initDriver('chrome');

if (isInit){
    console.log('enter the url: google.com');
}