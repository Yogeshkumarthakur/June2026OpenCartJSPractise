//promise: it is used to handle async operations(things that take time)
//1. api calls
//2. file reading
//3. DB query
//4. ajax: asynchromous java script: element is coming on page 5-10 sec

//instead of callback, JS has introduce promises to handle the async operation in a cleaner way....

//promise:
//youplace the order: promise is created
//prepare the food: pending/in-progress
//food is delivered: Resolved / fullfilment
//cancels the order: Rejected / Error

//There are 3 states of Promises: pending, resolved and rejected
//Pending: from pending it can be resolved or rejected.

//we are creating a promise by using new keyword and passing variable as resolve and reject. 
//resolved should be the first variable/parameter always.  then store promise in a variable name myPromise
//promise is not a fun we can call it object

let myPromise = new Promise ((resolve,reject)=>{

    //taking one variable name success below
    let success = true;

    if(success){
        resolve('Task completed - 200 ok')
    }
    else {
        reject('Task failes - 500 error')
    }
})

//calling the above promise we made:
myPromise
        .then((result)=>{
            console.log(result);//Task completed
        })
        .catch((error)=>{
            console.log(error);
        })

console.log("*************");

//Ex: real async operation: setTimeout: 3000ms

let dataPromise = new Promise((resolve, reject)=>{
    setTimeout(() => {
        reject('data is received from server');
    }, 3000);
});

dataPromise.then((result)=>{
    console.log(result);
})
    .catch((error)=>{
    console.log(error);
});


//Ex: real async operation with user data: setTimeout: 3000ms
function fetchUser(){
    return new Promise((resolve, reject) => {

        let flag = true;

        if (flag) {
        setTimeout(() => {
            let user = {
                name: 'priya',
                role: 'QA'
            };
            resolve(user);
    }, 3000);
    }
    else {
        setTimeout(() =>{
            reject('user is not found: 404 NOT FOUND');
        }, 2000);
    }
    });
};

//now calline fun we created 
fetchUser()
            .then ((user) => {
                console.log(user);
            }).catch ((error) => {
                console.log(error);
    })
    //no matter promise is fullfilled or not fianlly block will always execute
    .finally(() => {
        console.log('diconnect with the DB');
    });

    console.log("*************");

    //promise chaining:

    let p1 = new Promise((resolve, reject)=> {
        resolve(5);
    });

    p1
     .then((n) => n * 2)//10
     .then((n) => n * 3)//30
    .then((result) => console.log(result));//30