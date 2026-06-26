//whenever we are creating a object like below and inside object creating a function 
// then no need to write 'function' keyword in front of function and also we cant
// create 'funtionexpression' inside object
// properties : always in key-value pair
// In below program we created 6 properties and 2 function inside the Object 'user'


let user = {
    name: 'mukul',
    age: '30',
    dept: 'qa',
    salary: '34.44',
    city:'pune',
    comp: 'IBM',

    //creating 2 function inside object, it is in continous thats why we use comma with last property ibm
    coding(){
        console.log('user is coding.....');
    },

    travel(){
        console.log('user is travelling.....');
    },

};

console.log(user); // will give full [properties and funtions]
console.log(user.name);//mukul
console.log(user.comp);//IBM

//if wanna call fun directly without console then we can call using object name like below
user.coding(); //user is coading.....
user.travel(); //user is travelling.....

console.log("****************");




//realtime use case of creating a object and inside object creating some functions
let loginPage = {
    username: 'Yogesh@gmail.com',
    password: 'yogesh@123',
    role: 'admin',

    login(){
        console.log('login to the app : ' + this.username);
        // we can call properties like username with reference name 'loginpage' as well using 
        // this keyword, means current object
        // Now under this login page I want to call reset pwd method using this
        this.resetPwd();//reset pwd
    },

    resetPwd(){
        console.log('reset pwd');
        // if u wanna call logout method inside resetPwd method we can call it using this
        this.logout();//logout from app
    },

    logout(){
        console.log('logout from app');
    }
};

//now calling the login function using object name (loginPage):
loginPage.login();//login to the app