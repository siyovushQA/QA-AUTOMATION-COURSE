// 1. array is a data type that can store multiple elements.

let fruts = ["Apple", "Orange", "Banana", "Kiwi"]
console.log (fruits);

// 2. Accesing Array elements - arrays start from 0

console.log(fruits[0]);

// 3. Updating array elements

fruits[1] = "mango";
console.log(fruits);

fruits [3] = "Strawbery";
console.log(fruits);

// 4. length - returns how many elements inside an Array.

console.log(fruits. length);

// ---- methods that return new array ---- //

// 5. concat () - merges arrays into one array

const fruitsTwo = ["Apple", "Banana", "Orange"];
const moreFruits = ["Cherry", "Grape",];
const allFruits = fruitsTwo.concat(moreFruits);

console.log(allFruits);
console.log(fruitsTwo);
console.log(moreFruits);

// 6. flat () - flatens the arrays
const nestedNumbers = [[1, 2], [3, 4], [5]];
const flatNumbers = nestedNumbers.flat();
 
console.log(nestedNumbers[0][1]);

// 7. 

