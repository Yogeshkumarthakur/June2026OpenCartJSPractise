//callback hell: multiple asyncronous opertion/tasks, they depend upon each other--work like a nested call/indented callback
//it making the code difficult to read, maintain, and debug.

//example of coffee machine:
//1. start the machine -- 5 secs
//2. Grind the beans -- 3 secs
//3. Boil water --4 secs
//4. Brew Coffee -- 3 secs
//5. Pour into the cup -- 2 secs

//thread.sleep in java here we have setTimeout. it execute the task once given time completed.
//this is hardcoded/static wait, which pause the program execution for specific fixed time.just like thread.sleep

//with 0 paramter
setTimeout(()=>{
    console.log('account is created');
},4000); // after wait for 3 sec it will print values


// with multiple paramter:
setTimeout((name, age) => {
    console.log('hello', name, age);
    }, 3000, 'Devika', 30);


//WAP for coffee m/c in sequential mode using callback
function startMachine(callback) {
    setTimeout(() => {
        console.log('Machine Started');
        callback();
    }, 5000);
};
 
function grindBeans(callback) {
    setTimeout(() => { 
        console.log('Grinding coffee beans');
        callback();
    }, 3000);
};

function boilWater(callback){
    setTimeout(() => {
        console.log('Boiling Water');
        callback();
    }, 4000);
};

function brewCoffee(callback){
    setTimeout(()=>{
        console.log('Brewing Coffee');
        callback();
    }, 4000);
};


function pourCoffee(callback){
    setTimeout(()=>{
        console.log('Pouring coffee');
        callback();
    }, 2000);
};

//calling above funtions: it will run in sequentails mode. it is nested callback. it is making a pyramid shape thats
//why it is called 'pyramid of Doom'. it will create a big chain, we should never write a code like this
//hard to read
//hard to debug
//Example in old system window open inside other window and so on and system hang.

startMachine(() => {
    grindBeans(() => {
        boilWater(() => {
            brewCoffee(() => {
                pourCoffee(() => {
                    console.log('coffee is ready');
                })
            })
        })
    })
})

//to avoid this pyramid problem, we use async function with wait mechanishm ex:

//async function makecoffee() {
//  await grindbins();
//  await boil water();
//  await brew coffee();
//}