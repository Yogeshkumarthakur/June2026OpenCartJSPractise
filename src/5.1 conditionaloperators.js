//console.log(10 == 10);

//if else block
//if if if else
//if elseif else
//nested if
//switch case

let x = 9;
if(x>=10){
    console.log('hi');
}
else {
    console.log('cond not satisfied');
}

console.log("-----------------");

if(true) {
    console.log('hello');
}
else{
    console.log('bye'); //dead or unreachable code
}

console.log("-----------------");

let isEleExist = false;
if(isEleExist){
    console.log('click on the element');
}
else {
    console.log('throw error');
}
console.log("-----------------");

//nested if marks logic if wanna know take code from repo
//worst way of writting the code

//console.log('------ if if if else-----------');
//Note: we can not write the break inside the if else condition without any loop
let browser = 'chrome';

if(browser === 'chrome'){
    console.log('launch chrome');   
}

if(browser === 'firefox'){
    console.log('launch ff');   
}

if(browser === 'edge'){
    console.log('launch edge');   
}

if(browser === 'safari'){
    console.log('launch safari');   
}

else {
    console.log('please pass the right browser: ' + browser);
}

//Bad way of writing the code

console.log("============");




console.log('------ if elseif elseif elseif else-----------');

let browserName = 'firefox';

if (browserName === 'chrome') {
    console.log('launch chrome');
}
else if (browserName === 'firefox') {
    console.log('launch firefox');
}
else if (browserName === 'edge'){
    console.log('launch edge');
}
else if (browserName === 'safari'){
    console.log('safari');
} 
else {
console.log('Plz pass the right browser...');
}


