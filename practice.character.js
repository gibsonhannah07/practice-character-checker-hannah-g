const readlineSync = require('readline-sync');
const userInput = readlineSync.question('Enter a word: ');
const index = readlineSync.question('Enter an index number to find the character at that index: ');
const indexNumber = parseInt(index);
const character = userInput[indexNumber];
console.log(`The character found at index ${indexNumber} is: '${character}'`);
