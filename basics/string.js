const name = "sakshi"
const bkAcc = 2

//console.log(name + bkAcc);

console.log(`hello my name is ${name} and my bkAcc is ${bkAcc}`);

const gameName = new String('sakshi-ii');

//console.log(gameName[0]);
//console.log(gameName.__proto__);
//console.log(gameName.length);
//console.log(gameName.toUpperCase());

console.log(gameName.charAt(2));
console.log(gameName.indexOf('h'));


const newString = gameName.substring(0 , 5)
console.log(newString);

const anothernewString = gameName.slice(3 , 6)
console.log(anothernewString);

const newStringone = "     sakshii      "
console.log(newStringone);
console.log(newStringone.trim());

const url = "https://www.youtube%20.com/"
console.log(url.replace('%20' , '-'));


console.log(gameName.split('-'));










