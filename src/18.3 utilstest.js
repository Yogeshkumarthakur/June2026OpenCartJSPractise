import print,{name as username, add as sum, test, flag, user, addTwoNum, add} from './18.2 utils.js';
import {getRandonNumber} from './18.4 stringutil.js';// we can import from multiple files

console.log(username);//Tom
console.log(sum(10 ,20));//30
test();//test method
console.log(flag);//true
print();//print something...
console.log(getRandomNumber());//100
console.log(user.name);//yogesh
console.log(addTwoNum(100, 200));//300

//default function:  cannot be duplicate
//default function can not take part in destructuring
//default function always write in the start like print, here
//while importing default fun you can change the name of the function as well

//we can use "as" keyword if wanna rename of the destructuring fun name.
//then use new name while calling it, like we are using add as sum above and calling sum fun
//we can rename varible as well. like if u wanna change name var here u can as username


//if we want to import whole file then we can use below approach as well:
import * as utils from './18.2 utils.js';

console.log(utils.name);
console.log(utils.addTwoNum(10, 20));
utils.default();