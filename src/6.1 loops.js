//while loop
//Note: here we are creating variable i = 1
let i = 1;

while (i<=10){
    console.log(i);
    i++;
}

console.log('-----------');


//break can be use with either switch case or loops
while (true){
    console.log('welcome in PL Yogesh');// will not be able to come out of loop if we miss break here
    break;
}


console.log('-----------');

// we can also use if-else  condition under while loop like: and with ifelse we can use break also inside while loop.

let j = 1;
while (j <= 50){
        console.log(j);
j++;
    if(j % 5 == 0){
        console.log('hello');
            //break: if u wanna break whole loop after priting hello use break so entire loop will be break
                   }    
}


    //for loop:

   //print 1 to 10
    for(let p =1; p<=10; p++ ){
        console.log(p);
    }

    //print 10 to 1
    for (let m =10; m>=1; m-- ){
        console.log(m);
    }

    console.log('---------------');

       //print 1 to 10  this is another way of writing for loop
       let n = 1;
    for( ; n <=10; n++ ){
        console.log('hello NAL');
    }

    
    console.log('---------------');

    //interview question: if you dont write anything by default it will take true
    //if u wanna use break it will print only once and break else will remove break it will run infinite time
    for( ; ; ){
        console.log('welcome to taj');
        break;
    }


    console.log('---------------');
    
    //do while loop:   while cond will be written always outside loop body
    //1 to 10

    let k = 1;
    do {
        console.log(k);
        k++;
    }
    while (k <= 10);

    //use cases of while loop: when no of iteration is not fixed
    //1. wait for element on the page: 0 2 5 10, 15, 20
    //2. wait for page loading: 0 2 5 10
    //3. calendar: march 2027
    //4. webtable pagination:
    //5. infinite scrolling: linkedin, insta, fb

    //use cases of for loop: when no of iteration is fixed
    //1. dropdown month:1 to 12
    //2. date: 1 to 31
    //3. flight booking
    //4. book my show
    //5. red bus booking
    //6. arrays: fixed static

    //use case for do while loop:
    // example: logo on naveen site
    //1. ele is already present on the page...then no need to check the cond just click on the ele -- break it




