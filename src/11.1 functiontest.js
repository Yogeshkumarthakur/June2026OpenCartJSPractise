//Duplicate Funtions: Duplicate fun can be written but it will call the latest function only which we created.
//So avoid using the duplicate function

function search(){
    console.log('hello search 1');
}

function search(){
    console.log('hello search 2'); 
}

search(); // search fun will call the latest function "hello search 2"


//Funtion Overloading: Not allowed in java script because it will always call latest function

function overlaod(){// 0 paramater
    console.log('hello search 1 ');
}

function overlaod(productName){// 1 paramater
    console.log('hello search 2', productName);//"hello search 2 undefined"
}

function overlaod(productName, price){// 2 paramater
    console.log('hello search 2', productName, price);//hello search 2 undefined undefined
}

overlaod();//overload fun will call latest funtion "hello search 2 undefined undefined" despite calling 0 parameter fun


// if we pass 1 argument then it will print the same like below and for other undefined will be printed
overlaod('imac');//hello search 2 imac undefined
overlaod('imac', 1000);//hello search 2 imac 1000



