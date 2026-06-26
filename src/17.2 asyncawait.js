//asyns - await

//async function: async keyword as prefix
//it will always return a promise (generally) 
//inside the async funtion body: we have to write multiple await (asynchromous.promise) steps
//Normally we assume whenever we write sync keyword with any funtion. it will return promise

async function hello(){
    return "hello world";
}

hello().then (res => console.log(res));
// or we can written above line in below way also but best practise if function written with asyn use with then
// let result = hello();
// console.log(result);

console.log("*******************");


//Note: if under any fun we use setTimeout() then it means its a async function means it will not run immidiately
//it will run after the time we set under setTimeout()
function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('user data');
        }, 3000);
    })
};

//calling above method fetchdata() below with await concept
//whenever promise is there in the method and we are calling then use
//await kayword with it and whenever await is used we need to use asynch keyword.see below:

async function getData() {
    console.log('fething data...');
    let result = await fetchData();//storing in result var
    console.log(result);
    console.log('data fetching done...');
}

//calling get data() now
getData();

console.log("********************");





function startMachine() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('machine started');
            resolve();
        },5000);
    })
}

function grindBeans() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('grind beans');
            resolve();
        },3000);
    })
}

function boillingWater() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('boilling Water');
            resolve();
        },2000);
    })
}

function brewCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('Brewing Coffee');
            resolve();
        },2000);
    })
}

function pourCoffee() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('pourinng Coffee');
            resolve();
        },1000);
    })
};

//we fetch all 5 coffee machinee method from last program they have promise so we create a method and call them via await func

async function makeCoffeee(){
    await startMachine();
    await grindBeans();
    await boillingWater();
    await brewCoffee();
    await pourCoffee();

    console.log('coffeee is ready...');

};

makeCoffeee();

//another realtime example:

function waitForElement(locator, timeout) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {
            let isEleFound = true;
            if (isEleFound) {
                let webElement =  `driver.findElement(${locator})`;
                resolve(webElement);
            }
            else {
                reject(null);
            }
        }, timeout)

    })
}

function click(element) {
    console.log(`clicking on element by using: ${element}`);
}

waitForElement('#loginBtn', 5000)
.then(element => click(element))
.catch(error => console.log('element not found.....', error));