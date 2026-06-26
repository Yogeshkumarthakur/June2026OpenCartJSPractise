let num = [
    [1, 2, 3],
    [10, 20, 30],
    [100, 200, 300],
    [11, 22, 33]
];

//3x matrix: 2D Array: always have same row and column
//first [] for row second [] for col
// we will use 2d array when we need to maintain the 3-4 username in diffrent rows in playwright

console.log(num[0][0]);//1
console.log(num[2][2]);//300

console.log('****************');

//WAP to print the values of above array using normal index based loop

for (let i = 0; i<num.length; i++){
    for(let j = 0; j<num[i].length; j++){
        console.log(num[i][j]); 
    }
}

console.log('****************');

// to get the output in different lines use below method like: 
/*10 20 30 
100 200 300 
11 22 33 
*/

for (let i = 0; i<num.length; i++){
    for(let j = 0; j < num[i].length; j++){
        process.stdout.write(`${num[i] [j]}  `);
}
process.stdout.write('\n'); 
}


// to print whole o/p in single line use below line
console.log();
// to print whole o/p in single line in array format use below line
//console.log(num);

console.log('****************');

//Jagged array: means for every row col count could be anything. this is not balanced array.

//we use this when we dont have uniform data in row like:
//[tom, automation, 999999, test@gmail.com, test@123]
//[yogesh, testing]
//[ram, testing, 999999]

let marks = [
    [1, 2, 3],
    [10],
    [23, 44, 55, 67],
    [90, 80]
];
//console.log(marks);//directly print it on the console but o/p will come in same line

//to print using 2 for loops
for (let i = 0; i < marks.length; i++){
    for (let j = 0; j< marks[i].length; j++){
               process.stdout.write(`${marks[i] [j]} `);
}
console.log();
}






