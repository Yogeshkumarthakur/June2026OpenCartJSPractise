let str = 'hello';
console.log(str.length);//5
console.log(str.indexOf('h'));//0
console.log(str.indexOf('p'));//-1 because p not available
console.log(str.indexOf('l'));//2
console.log(str.lastIndexOf('l'));//3

console.log(str.includes('ell'));//true
console.log(str.includes('yogesh'));//false

console.log(str.startsWith('he'));//true
console.log(str.endsWith('lo'));//true
console.log(str.endsWith('hello'));//true

//slice
console.log(str.slice(1,3));//el
console.log(str.slice(-3));//llo
console.log(str.slice(-5));//hello
console.log(str.slice(-1));//0
console.log(str.slice(0));//hello

console.log(str.slice(-4, -1));//ell
console.log(str.slice(-3, -1));//ll
console.log(str.slice(-5, -3));//he

console.log(str.slice(-4, 4));//ell
console.log(str.slice(-5, 4));//hell

console.log("*************");
console.log(str.slice(0, -5)); //No output Note: start>=end

//Note: substring also same like slice but only diffrence is we cannot use -index in substring
console.log(str.substring(0, 3));//hel


console.log("*************");

let st = 'playwright';
console.log(st.charAt(0));//p
console.log(st.charAt(-1));//no output

//Asci values:
//A-Z: 65 to 90
//a-z: 97 to 122
//0-9: 48 to 97
console.log("A".charCodeAt());//65
console.log("a".charCodeAt());//97
console.log("abc".charCodeAt(2));//99
console.log(" ".charCodeAt());//32
console.log("$".charCodeAt());//36


console.log(st.toUpperCase());//PLAYWRIGHT
console.log(st.toLowerCase());//playwright

console.log("  hello     ".trim());//hello
console.log("  hello     ".trimStart());//hello....
console.log("  hello     ".trimEnd());//...hello

//replace:
console.log("hi hi".replace("hi","hey"));//hey hi Note: it will replcae the first matching value
console.log("hi hi".replaceAll("hi","hey"));//hey hey Note: it will replace all the value

let dob = "01-01-1990";
console.log(dob.replaceAll("-","/"));//01/01/1990

//concatination:
console.log("hello".concat(" ", "  Selenium", " Automation"));//hello   Selenium Automation


//padding:
console.log("7".padStart(3,0));//007
console.log("7".padStart(5,0));//00007
console.log("7".padEnd(3,0));//700

//repeat:
console.log("ha".repeat(3));//hahaha

//Split:
let lang = 'java_python_ruby';
let lg = lang.split("_");
console.log(lg[0]);//java
