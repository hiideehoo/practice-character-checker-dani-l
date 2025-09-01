const readline = require('readline-sync');
let string = "Pick an index number, any index number! ";
let index = readline.question(string);
console.log(string[index]);