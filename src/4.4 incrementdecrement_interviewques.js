// let i = 11;
// let j = i++ + ++i; 
// console.log(i);//13
// console.log(j);//24


// let a = 11, b = 22;
// let c = a + b + a++ + b++ + ++a + ++b;
// console.log("a=" +a);//13
// console.log("b=" +b);//24
// console.log("c=" +c);//103

// let r = 0;
// let s = r++ - --r + ++r - r--;
// console.log(r);//0
// console.log(s);//0

// let i =19, j=29, k=9;
// let m = i-- - j-- - k--;
// console.log("i="+ i);//18
// console.log("j="+ j);//28
// console.log("k="+ k);//8
// console.log("m="+ m);//-19

//let i = 11;
//let j = --(i++); //Syntax error

//console.log(++11);//SyntaxError: Invalid left-hand side 

let m =0, n=0;
let p = --m * --n * n-- * m--
console.log(p);//1
console.log(m);//-2
console.log(n);//-2