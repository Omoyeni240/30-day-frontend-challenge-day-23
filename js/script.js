function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Ololade"));
console.log(greet("Bolu"));

function add(a, b) {
    return a + b;
}
console.log(add(5, 3));

function calculateDiscount(price, percent) {
    return price - (price * percent / 100);
}
console.log(calculateDiscount(5000, 10)); // Output: 4500

function isAdult(age) {
    return age >= 18;
}
console.log(isAdult(20)); // Output: true
console.log(isAdult(16)); // Output: false

function isAdult(age) {
  return age >= 18;
}

const age = 20;

if (isAdult(age)) {
  console.log("Access granted.");
} else {
  console.log("Access denied.");
}