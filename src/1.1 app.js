// let x = 10;
// let y = 20;
// let z = x + y;
// console.log(z);

// function add(a, b){
//     return a + b;
//     }

//     for(let i = 0; i<1000000000; i++){
//         add(2,3);
//     }

//Note: for in loop desinged for Objects not for of loop

//interview question:
let x = [1, [2, [3, [4, [5, 6]]]]][1];//[2, [3, [4, [5, 6]]]]
let yz = [10];

console.log(x + yz);//2,3,4,5,610

let x1 = [1, 2, 3];
let y = [4, 5];
console.log(x + y);//"1,2,3" + "4,5" => 1,2,34,5