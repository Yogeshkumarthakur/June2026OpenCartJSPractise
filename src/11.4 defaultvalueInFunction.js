//assigning the default value incase u dont pass value it will print the default u given
// best practise dont use more than 1 default value in a function

/**
 * 
 * @param {*} username 
 * @param {*} password  
 * @param {*} role 
 * @param {*} status 
 */
function login(username, password, role = 'admin', status = 'active'){
    console.log(username, password, role, status);
}

//Note always remember 1 to 1 mapping
login('yogesh@gmail.com', 'test@123');//yogesh@gmail.com test@123 admin active
login('yogesh@gmail.com', 'test@123','seller');//yogesh@gmail.com test@123 seller
login('yogesh@gmail.com', 'test@123','admin', 'inactive');//yogesh@gmail.com test@123 admin inactive