/**
 * @author Marko Skorupan
 * @version 1.0.0
 * @date 2025-11-19
 * @fileoverview "Program to round several numbers to specific decimal places and display them inside fields of a given size."
 */

//INPUT
//Ask user for cents amount
let cents = Number(prompt("Enter total cents: "));

//PROCESS
let toonies = Math.floor(cents / 200); cents %= 200;
let dollars = Math.floor(cents / 100); cents %= 100;
let quarters = Math.floor(cents / 25); cents %= 25;
let dimes = Math.floor(cents / 10); cents %= 10;
let nickels = Math.floor(cents / 5); cents %= 5;
let pennies = cents;

//OUTPUT
//Display change output to the user
console.log(`Your change is: ${toonies} toonies, ${dollars} dollars, ${quarters} quarters, ${dimes} dimes, ${nickels} nickels, and ${pennies} cents,`);