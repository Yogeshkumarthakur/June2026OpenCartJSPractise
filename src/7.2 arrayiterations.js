
let num = [10, 20, 30, 40];//0-3 len = 4

//print all the values of arrays:
//console.log(num);//[ 10, 20, 30, 40 ]

//print all the values of arrays using index based for loop
for (let i = 0; i <= num.length-1; i++){
    console.log(num[i]);
}

console.log('----------');

//for..of loop :
// modern way of writing the loop very similar to "for each" loop in java, use to 
//help in iterate the VALUES but the cons is cannot goto reverse direction like index based loop

for(let e of num){
    console.log(e);//10 20 30 40
}

console.log('----------');

//for..in loop :
// here it means iterate the Index, it help iterate the index but hardly we use it
for (let k in num){ //k is prepresenting the index of value
//console.log(k);//0 1 2 3
console.log(k + "=" + num[k]);//with index we get o/p   0=10  1=20 2=30 3=40
}


console.log('----------');

//adding 1 loop inside for loop
let empData = ['pratik',30,'SDET1','IBM',12.33, true]; //0-5, length = 6
for (let e of empData){
    console.log(e);
    if(e === 'SDET1'){
        console.log('10% hike');
        break;
    }
}

console.log('----------');

//print the values in reverse order using normal for loop
for (let i = empData.length-1; i>=0; i--){
    console.log(empData[i]);
}