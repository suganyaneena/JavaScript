// object , property, method 
const  objName = new Object() // object constructor syntax 
const objName1 = {}  // object literals syntax

// key and value is property

// const firstName = "Test";
// const personLastName = "nodejs";
// const personAge = 35;
// const personFavColor = 'pink';

const person = {
    firstName   : 'Testssss',
    LastName    : 'Node Js',
    age         : 35,
    favColor    : 'Pink',
    isAlive     : true,

    hobbies: ["sleep", "food"], // Array include the object

    parent: {
        father: "appa",
        mather: "amma",
    },
    
    fullName : function () {// methods
        //return this.firstName + ' ' + this.LastName 
        return `${this.firstName} ${this.LastName}`;
        //console.log(this.firstName);
    },

    fullName1(){
        return `${this.firstName} '***************' ${this.LastName}`;
    },
}
//if we want add new property use below:

person.favColor = "red"


//calling property and method syntax
person.firstName//property 
person.fullName() // method calling formate

//getting Object value
// console.log(person.firstName);
// console.log(person.fullName());
// console.log(person.fullName1());
// console.log(person.parent.father);

const personMethods = {
    yearOgBirth(){
        return new Date().getFullYear() - this.age
    },

    favNumbers: [1,3,5,7,9],

    //get key we can call property formate
    get favNumberCount(){
        return this.favNumbers.length
    }
}

// Object merging
Object.assign(person, personMethods)
console.log(person);


//object Cloning
const objCopied = Object.assign({}, person)
person.firstName = "Neena Das"
person.age       = 30
console.log(person, objCopied)
console.log(person.yearOgBirth())


//spread Operator 
const objCopiedspread = { ...person, ...personMethods }
console.log(objCopiedspread)

// delete the object key and method 
delete person.age
// delete person.yearOgBirth,
// delete person.parent,
//console.log(person)

function getFullName(firstName, LastName){
    // return {
    //     firstName: firstName,
    //     LastName : LastName
    // }

    // function key and value passed in same name the result will be return 
    return {
        firstName,
        LastName
    }
}
console.log(getFullName("loose", "girl"));

///get key we can call property formate
console.log(person, person.favNumberCount)

// if object not assigned for unknow property its show the undefind error:
console.log(person.unknown)// the console result will be display in undfined.



