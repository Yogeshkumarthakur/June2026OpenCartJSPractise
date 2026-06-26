// How we are using promises so far no need to write the new keyowrd here
// this is another way of writing the promises ex:

// let p1 = Promise.resolve('task 1 done');
// let p2 = Promise.reject('500 error');

// p1.then((result) => console.log(result));
// p2.catch((error) => console.log(error));

//1. promise.all():  run multiple promises in parallel mode and waits until all of them succeed.
let p1 = Promise.resolve('task 1 done');
let p2 = Promise.resolve('task 2 done');
let p3 = Promise.resolve('task 3 done');

 //calling all promise together they all run in parallel mode [give result together]
   Promise.all([p1, p2, p3])
          .then((result) => console.log(result)); //[ 'task 1 done', 'task 1 done', 'task 1 done' ]

 //if u want to use wait in promise then u have to write in below format
 // and we are using new keyword to create the object

let p11 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('dispaly logo on the page')
      }, 3000);
});

let p12 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('load the login form')
      }, 2000);
});

let p13 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('load footer on the page')
      }, 1000);
});

//calling above methods:
Promise.all([p11, p12, p13])
         .then((result) => console.log(result)
);




//one of them from above lets say rejected:
let c11 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('dispaly logo on the page')
      }, 1000);
});

let c12 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      reject('login form load with error')
      }, 2000);
});

let c13 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('load footer on the page')
      }, 3000);
});

//calling above methods:
Promise.all([c11, c12, c13])
         .then((result) => cosole.log(result))
         .catch((error) => console.log(error));// login form load with error


//Note in Promise.all method: if all succeed it will display all together 
// if 1 method get rejected it will not execute other tasks 
// and whole tasks get rejected and display the message/reason of the method got rejecetd first. 




//2. promise.race(): returns the first promise that finishes
let t11 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('dispaly logo on the page')
   }, 1000);
});

let t12 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('login form load with error')
      }, 2000);
});

let t13 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('load footer on the page')
      }, 3000);
});
//calling race() method:
Promise.race([t11, t12, t13])
.then((result) => console.log(result));//dispaly logo on the page

//the fist result will be displayed whichever finish first
//doesn't matter it will resolve or reject. the less time 
//whoever is taking less time will display see below: 1 method taking on 500ms
let y11 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      reject('dispaly logo on the page with error')
      }, 1000);
});

let y12 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('login form load with error')
      }, 2000);
});

let y13 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('load footer on the page')
      }, 500);
});
//calling race() method:
Promise.race([y11, y12, y13])
         .then((result) => console.log(result))//load footer on the page
         .catch((error) => console.log(error));




//3. all Settled:
//wait for all the promises to finish whether they succeed or fail
  // NOTE: above doesnt matter all pass some pass or all fail
  // it will dispaly all the value unlike promiseall()

let a11 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('dispaly logo on the page with error')
      }, 1000);
});

let a12 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      reject('login form load with error')
      }, 2000);
});

let a13 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('load footer on the page')
      }, 500);
});

//calling method
Promise.allSettled([a11, a12, a13])
   .then((result) => console.log(result))
   .catch((error) => console.log(error));
  //Answer: 
/**
[
{ status: 'fulfilled', value: 'dispaly logo on the page with error' },
{ status: 'rejected', reason: 'login form load with error' },
{ status: 'fulfilled', value: 'load footer on the page' }
]
 **/  



//4. any(): returns the first succeful promise.
//if all promise are failed --> then it give the aggregator/consilidated error.

let x11 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('dispaly logo on the page with error')
      }, 1000);
});

let x12 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      resolve('login form load with error')
      }, 2000);
});

let x13 = new Promise ((resolve, reject) => {
      setTimeout(() => {
      reject('load footer on the page')
      }, 500);
});

//calling method
Promise.any([x11, x12, x13])
   .then((result) => console.log(result))
   .catch((error) => console.log(error));


