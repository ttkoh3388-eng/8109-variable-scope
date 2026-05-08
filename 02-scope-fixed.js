const prompt =require('prompt-sync')();

let likeSweet = prompt("Enter y if you like sweet stuff");
let total = 0;

if (likeSweet == "y") {
    let icecream = parseInt(prompt("How many ice cream do you want? "));
        total = icecream * 3;
} else {
    let lemon = parseInt(prompt("How many lemons do you want? "));
        total = lemon * 1.5;
}
console.log("The total is", total);
