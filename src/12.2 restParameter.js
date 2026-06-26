//var args we call in java : rest Parameter in JS
//using this feature when u want to select multiple countries use
//3 ... rather then passing so many parameter for example:

function selectCountryFromDropdown(...countryName){
//console.log('select country: ', countryName);
//console.log(countryName.lenght);

for(let e of countryName){
    console.log(e);
    }
}

// now after using 3... if want to select multiple countries 
selectCountryFromDropdown('India', 'UK', 'UAE', 'USA','Russia');

console.log('**************');
// if want to select single countries 
selectCountryFromDropdown('India');
console.log('**************');
selectCountryFromDropdown('India', 'USA');




// Another Example:
function fillValues(name, ...details){
console.log('checking the details for: '+ name, details);
//console.log(details.length);

for (let e of details)
    console.log(e);
}

fillValues('pawan', 101, 'new colony', '65444', 'banglor' );