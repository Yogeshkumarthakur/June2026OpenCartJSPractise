
//variables:
let name = 'Tom';
let flag =true;


//functions:
function add(a, b) {
    return a + b;
}

function test(){
    console.log('test method');
}

export default function print(){
    console.log('print something...');
}

//we can export object as well:
let user = {
    name: 'yogesh'
};

// we can export anonymous fun as well
let addTwoNum = (a, b) => a + b;

export{name, flag, add, test , user, addTwoNum}

