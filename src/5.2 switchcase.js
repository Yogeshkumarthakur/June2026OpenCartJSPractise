let browser = 'safari';

switch (browser.trim().toLowerCase()) {
    case 'chrome':
        console.log('launch chrome');
        break;
            case 'fireforx':
        console.log('launch ff');
        break;
            case 'edge':
        console.log('launch edge');
        break;
            case 'safari':
        console.log('launch safari');
        break;

    default:
        console.log('invalid browser...plz pass the right browser....');
        break;
}

console.log("---------------");

//swithc case with boolean-- doesn't make any sence. can be handle better with if else logic
let isElementActive = true;

switch (isElementActive) {
    case true:
        console.log('ele is active');
    break;
         case false:
        console.log('ele is not active');
    break;

    default:
        break;
}
console.log("---------------");

//use cases of switch case logic:
//1. cross browser logic
//2. months -- jan to dec
//3. RBA: user permission/roles: admin seller, partner,vendor, customer
//4. multiple env: QA, DEV, Stage, Prod
//5. API: one is the GET call, other is a POST, PUT,DELETE
//6. payment option: upi, cc, paypal, cash

//nested switch cases: To Run TC on Qa env with admin login:

let env = 'qa';
let username = 'admin';

switch (env) {
    case 'qa':
        console.log('run tc on qa env');
        switch (username) {
            case 'admin':
                console.log('login with admin');
                break;
        
            default:
                break;
        }
        
        break;

    default:
        break;
}

//2. Example: months -- jan to dec

let month = 'may'
switch (month) {
    case 'jan':
        console.log('This is january');
        break;
           case 'feb':
        console.log('This is feb');
        break;
           case 'mar':
        console.log('This is march');
        break;
           case 'apr':
        console.log('This is april');
        break;
           case 'may':
        console.log('This is may');
        break;

    default:
        console.log('plz pass the right month');
        break;
}

//3. Example: RBA: user permission/roles: admin seller, partner,vendor, customer

let loginwith = 'customer'

switch (loginwith) {
    case 'admin':
        console.log('login with admin credentials');
        break;
          case 'seller':
        console.log('login with seller credentials');
        break;
          case 'partner':
        console.log('login with partner crendetials');
        break;
          case 'vendor':
        console.log('login with vendor crendetials');
        break;
          case 'customer':
        console.log('login with customer credentials');
        break;

    default:
        console.log('plz use the correct credentials');
        break;
}



console.log("*********************************");



//4. Example: Env:
let env = 'PROd';

switch (env.trim().toLowerCase()) {
    case 'qa':
        console.log('Run on QA');
        break;

        case 'reg':
        console.log("Run on REG");
        break;

        case 'uat':
        console.log("Run on UAT");
        break;

         case 'prod':
        console.log("Run on PROD");
        break;

    default:
        console.log('Plz pass the right env');
        break;
}



console.log('**********************************');
//practise

let browserName = 'sf';

switch (browserName) {
    case 'ch':
        console.log('launch ch');
        break;

    case 'ff':
        console.log('launch ff');
        break;

    case 'ed':
        console.log('launch ed');
        break;

    case 'sf':
        console.log('launch sf');       
        break;

    default:
        console.log('invalid', browserName);
        break;
}

console.log('**********************************');

let env = ' QA ';

switch (env.trim().toLowerCase()) {
    case 'qa':
        console.log('run tc in QA env');
        break;
    case 'uat':
        console.log('run tc in UAT env');
        break;
    case 'reg':
        console.log('run tc in Reg env');
        break;
    case 'prod':
        console.log('run tc in Prod env');
        break;
   

    default:
        console.log('plz pass the rigth Enviornemnt');
        break;
}

console.log('close the browser');