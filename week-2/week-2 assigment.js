// 1. part
let num1 = 12
let num2 = 14
console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);

let num3 = 16
num3++; 
console.log(num3);
num3--;
console.log(num3);

let num4 = 18;
let num5 = 10;
console.log(num4 % num5);

let num6 = 5;
console.log(num6 ** 3);
 
// part 2. 
let num7 = 8;
let num8 = "blue5";
console.log(num7 === num8);

let num9 = 9;
let num10 = 11;
console.log(num9 > num10);
console.log(num9 < num10);

let num11 = 7;
let num12 = 8;
console.log(num11 !== num12);

//part 3. 
let num13 = 11;
let num14 = 14;
console.log(num13 && num14);

let num15 = 6;
let num16 = 7;
console.log(num15 || num16);

let num17 = true;
console.log(!num17);
 
// part4.
let num18 = 5 > 6;
if (num18) {
    console.log("Falsy value detected")
};

let num19 = 10 < 20;
if (num19) {
    console.log("Truthy value detected")
};

let num20 = true || false;
console.log(num20);
 
// -----Challege -----
let username = "Bilbo";
if (username) {
    console.log("Welcome back")
} else {
    console.log("Please sign up")
};
