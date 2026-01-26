// 1
"Hello World"; // string
42; // number
true; // boolean
null; // null
undefined[(1, 2, 3)]; // undefined // array
//{ name: "Alex", age: 20 }; // object

// 2
let movieTitle = "Inception";
let age = 35;
let likejavaScript = true;
let blueColor = undefined;
let emptyValue = null;

// 3
let a = "JS"; // primitive
let b = [10, 20]; // non primitive
let c = 100; // primitive
let d = { city: "Paris" }; // non primitive

// Primitive data types are stored directly in the variable, while non-primitive data types store a reference to the location in memory where the data is held.

// 4
// a) value of x is "Hello"
// b) this is an example of premetive behavier because string is a primitive data type

// 5
let e = [10, 20, 30];
console.log(e);
let f = [true, false];
console.log(f);

// 6
let car = {
  make: "Toyota",
  model: "Corolla",
  year: 2020, 
  color : "blue", 
  isElectric: false
};

console.log(car);
console.log(car.make);
console.log(car.year);

let phone = {
  brand: "Apple",
  model: "iPhone 13",
  storage: "128GB",
  color: "Black",
  is5G: true
};

console.log(phone);
console.log(phone.model);
console.log(phone.is5G);

let book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  pages: 180,
  genre: "Fiction",
  isBestseller: true
};

console.log(book);
console.log(book.title);
console.log(book.pages);

// 7
let number = 10;
if (number > 0) {
    console.log("The number is positive.")
}

// 8
let canDrive = false;
if (canDrive) {
    console.log("You are allowed to drive.");
} else {
    console.log("You are not allowed to drive.");
}
// 9
let score = 60;
if (score > 90) {
    console.log("Grade: A");
} else if (score > 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Fail");

}

// 10
let year = 2026;
switch (year) {
    case 2020:
        console.log("The year is 2020.");
        break; 
    case 2021:
        console.log("The year is 2021.");
        break;
    case 2022:
        console.log("The year is 2022.");
        break;
    case 2023:
        console.log("The year is 2023.");
        break;
    default:
        console.log("Year not in the list.");
}
// 11
let num = 5;

if (num < 0) {
    console.log("Negative number, we don't care");
} 
else if (num > 0 && num < 9) {
    console.log("Single digit number");
}
else if (num >= 10 && num < 100) {
    console.log("Double digit number");
} 
else {
    console.log("Definitely not a negative, single or double digit number, so it is something else");
}

//