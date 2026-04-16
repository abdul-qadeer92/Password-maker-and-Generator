

var name = prompt("Enter your name:");
var number = prompt("Enter your favorite number:");
var symbol = prompt("Enter a symbol (@,#,$ etc):");

    var random = Math.floor(Math.random() * 1000);


var password = name + symbol + number + random;

   console.log("Your Generated Password is: " + password);


alert("Your Generated Password is: " + password);