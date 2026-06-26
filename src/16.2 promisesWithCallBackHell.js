//using promises in callback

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
            console.log('pourinngCoffee');
            resolve();
        },1000);
    })
};

//calling the function 

startMachine()
    .then(() => grindBeans())
    .then(() => boillingWater())
    .then(() => brewCoffee())
    .then(() => pourCoffee())
    .then(() => console.log('coffee is ready'))
    .finally(() =>console.log('go back to your desk'));




















