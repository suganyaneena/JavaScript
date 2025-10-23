//Arrow Functions:
// Arrow function ( also known as fat arrow functions) were introduction in ECMAScripts 2015 (ES6) and provide a concise way to write function in javascripts.
// they utilize the => syntax, and they have a few different syntax options depending on the situations.

// 1. Function Declartion:
    function sayHellow() {
        console.log("Hello Word! first");
    }
    sayHellow();

    (function sayHellow() {
        console.log("Hello Word second!");
    })();

// 2. Function Expression
        const greetMsg = function sayHellow() {
            console.log("Hello Word! three");
        }
        greetMsg();

// 3. Function Anonymous
        const anonfun = function() {
            console.log("Hello Word! Four");
        }
        anonfun();

// 4. Arrow Function with single arugument:

// syntax for arrow function 
        // () => {
        // }

    // first method
        const square = (x) => {
            return x * x;
        }
        const result = square(20);
        console.log(result);

    // second method
        const square1 = x => {
            return x * x;
        }
        const result1 = square1(20);
        console.log(result);

// Arrow  Function with multiple Arguments:
    
    // first method
        const sum = (a, b) => {
            return a + b;
        }
        console.log(sum(2,3));
    
    // second method
        const sum1 = (a, b) => a + b;
        console.log(sum1(3,3));

// Arrow Function in Object:

        const person = {
            firstName: 'Test', // Properties
            lastName: 'User',
            getFullNameArrow: () => { // arrow function method some kind off action
                return person.firstName +' '+ person.lastName; 
            },
            getFullName(){
                return this.firstName +' '+ this.lastName; 
            },
        }
        console.log(person.getFullNameArrow());
        console.log(person.getFullName());

// Arrow funtion as callback
        
        const numbers = [1, 2, 3, 4, 5, 6];

        const squareNumber  = numbers.map((number_arry) => {
            return number_arry * number_arry;
        })
        console.log(squareNumber);

        const squareNumber1  = numbers.map((number_arry) => number_arry + number_arry);
        console.log(squareNumber1);


//  Returning object literals in array Function

        const mobileInfo = () => {
            return {
                id: 1,
                make: 'POCO',
            };
        }
        console.log(mobileInfo());

        // () => {}
        // () => ({})

        const mobileInfos = () => ({ id: 1, make: 'POCO'})
        console.log(mobileInfos());

// Practical Assignments:

        // 1. setTimeOut()
6
        setTimeout(() => {
            console.log("this my interview preparations");
        }, 5000);



        





