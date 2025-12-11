// primitive(call by value)

// 7 types : string , number , boolean , null, undefined , symbol , BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false;
const OutsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id=== anotherId);


// reference ( Non Primitive)

// Array , Objects , Functions 

const heroes = ['shaktiman' , ' nagraj ']
let myObj = {
    name : "sakshi" ,
    age : 21,
}

const myFunction = function() {
    console.log("Hello World");
    
}

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 
// Stack(primitive) and Heap(non primitive)
// let myIgname: String
let myIgname = "sakshijha"
let anothername = myIgname
anothername = "anshiiivats"
console.log(myIgname);
console.log(anothername);

let userone = {
    email : "google.com",
    upi : "idu@ibl"
}

let userTwo = userone

userTwo.email = "sakshi@google.com"

console.log(userone.email);
console.log(userTwo.email);




