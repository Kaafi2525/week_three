const x = "1999";
let y = Number (x)
console.log(x)

// task 2
let my_number = 55;

if (my_number % 2 === 0) {
    
    console.log("This number is even. The thief is neat!");
} else {
    
    console.log("This number is odd. The thief is tricky!");
}

// task 3
let mood = prompt("How do you feel today? (happy, sad, tired)");


if (mood === "happy") {
    console.log("I'm glad to hear that!");
} else if (mood === "sad") {
    console.log("I'm sorry, hope you feel better soon.");
} else if (mood === "tired") {
    console.log("Make sure to get some rest.");
} else {
    console.log("Thank you for sharing how you feel.");
}

// task 4

let celsius = prompt("Enter the temperature in Celsius:");

celsius = Number(celsius);

let fahrenheit = (celsius * 9/5) + 32;

console.log("Temperature in Fahrenheit:", fahrenheit);

if (celsius < 0) {
    console.log("Ice Alert! It's freezing!");
} else if (celsius > 30) {
    console.log("Fire Alert! It's boiling!");
} else {
    console.log("The temperature is normal.");
}