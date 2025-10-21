const { differenceInYears } = require('date-fns');

const birthDate = new Date(2004, 1, 15);
const today = new Date();

const age = differenceInYears(today, birthDate);

console.log(`Your age is ${age} years old.`);
