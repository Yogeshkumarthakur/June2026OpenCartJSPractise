
import { Car, BMW, Audi } from './19.2 cardesign.js'

let bmw = new BMW();
bmw.stop();//inherited method from car
bmw.refuel();//inherited method from car
bmw.start();//overridden
bmw.autoparking();//individual method of bmw
console.log(bmw.min_speed);//calling normal var by using bmw refrenece name

console.log("=======================");

let audi = new Audi();
audi.start();
audi.stop();
audi.refuel();
audi.theftSafety();//individual
console.log(audi.min_speed);

console.log("=======================");

//now we are calling Car method by creating its object:
let car = new Car();
car.start();
car.stop();
car.refuel();
console.log(Car.wheels); //Static var can be called by using class name not ref name
