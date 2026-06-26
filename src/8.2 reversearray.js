//WAP to reverse the array using for..of and for..in loop

let num = [1, 2, 3, 4, 5]; //0-4 len=5

let count = num.length-1 ;// count=4

for (let e of num){
    console.log(num[count]);//5
    count--;
}

//WAP to reverse the array using for..in loop

// we can directly use reverse method as well like in chatgpt:
let number = [1, 2, 3, 4, 5];
let reversed = [];

for (let index in number) {
    reversed.unshift(number[index]);
}

console.log(reversed);