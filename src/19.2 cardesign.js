
//In JS No Abstract classes or abstraction or interface is allowed 
//No method/const overloading is allowed but method overriding is allowed
//No Multiple inheritance is allowed but multilevel is allowed

class Car{

    static wheels = 4; //creating static variable
    min_speed = 100;  //normal var


    //private var:
    #password = 1234; // this can only be access via encapsulation so creating below a public method to access this

    getPassword(){ // created this to access private var 
        return this.#password;
    }

    //private method:
    #getEngine(){
        console.log('car -- engine data');
    }

     //to call above private method we can create 1 normal method which internally call private method
     getEngineData(){ //public method
        this.#getEngine();
    }


    start () {
        console.log('car -- start');
        console.log(this.#password);
    }

    stop () {
        console.log('car -- stop');
    }

    refuel () {
        console.log('car -- refuel');
    }

};

//accesing private var using public method is called encapsulation
let car = new Car();
console.log(car.getPassword());

//calling public method via car ref to access private getEngine method
car.getEngineData();


console.log("===========================");

class BMW extends Car{
     min_speed = 200; //normal var

    //Method Overridding: same method like parent class with same no of parameter is called method overridding, like BMW start method
    //you cannot create same method like BMW start here because method overloading is not allowed
     start () {// override method from Car class
        console.log('bmw -- start');
    }
  
    autoparking () {//individual method of bmw 
        console.log('bmw -- autoparking');
    }
};


// creating another class Audi:
class Audi extends Car{
    theftSafety () {//individual method of audi
        console.log('audi -- theftSafety');
    }
};

export { Car, BMW, Audi };  //if we want to export these classes outside use this line

//now we are calling bmw method by creating its object:
// let bmw = new BMW();
// bmw.stop();//inherited method from car
// bmw.refuel();//inherited method from car
// bmw.start();//overridden
// bmw.autoparking();//individual method of bmw
// console.log("=======================");

// let audi = new Audi();
// audi.start();
// audi.stop();
// audi.refuel();
// audi.theftSafety();//individual

// console.log("=======================");

// now we are calling Car method by creating its object:
// let car = new Car();
// car.start();
// car.stop();
// car.refuel();


//OOP:
//1. inheritance: yes
//2. method overriding (partial polymorphism is allowed in the form overridding): yes
//3. object/class: yes
//4. encapsulation: yes
//5. pubic/private: yes
//6. abstraction/interface: No
//7. method/constructor..overloading: No
