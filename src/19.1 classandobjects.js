class Employee {
   //in class no need to write var,char let etc. we can write directly    
   //Note: in JS there is NO Access Modifier availble like public protected etc.
   //in this class we are creating 4 Global var, 1 constructor, 2 methods and 2 object

    //class/global variables:
    name;
    age;
    salary;
    isPerm;

//constructor: only one const... is allowed in Java script
//const is the body of the class thats why it should create inside the class only
// so here whenever we will create the object of the Employee class
// below const will be called and we need to initiallize the global var
constructor(name, age, salary, isPerm){ //local var
    this.name = name;
    this.age = age;
    this.salary = salary;
    this.isPerm = isPerm;
};


//Now I am going to create some methods for the class. function keyword we cant use with class
//directly call the method name and thats it like below:
study() {
    console.log(`${this.name} is studying here`);
}

//creating another method:
getInfo(){
    console.log(`${this.name}, ${this.age}, ${this.salary}, ${this.isPerm}`);
}
};

//Objects: Now we are creating Objects of the employee class using new keyword: we can create n no of objects
let e1 = new Employee('Tom', 30, 12.33, true);//by default constructor will be called here, so we need to pass the values
console.log(e1.name, e1.age, );
e1.study();
e1.getInfo();

//another object we created
let e2 = new Employee('peter',35, 13.33, false);
console.log(e2);



