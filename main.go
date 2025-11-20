/*
 * @author Marko Skorupan
 * @version 1.0.0
 *@date 2025-11-20
 * @fileoverview "Verify correct calculation of change breakdown using Toonies, dollars, quarters, dimes, nickels, cents."
 */ 

package main

import "fmt"

func main() {
	var cents int
	fmt.Print("Enter total cents: ")
	fmt.Scan(&cents)

toonies := cents / 200
cents = cents % 200

dollars := cents / 100
cents = cents % 100

quarters := cents / 25
cents = cents % 25

dimes := cents / 10
cents = cents % 10

nickels := cents / 5
cents = cents % 5

pennies := cents
fmt.Printf("Your change is: %d toonies, %d dollars, %d quarters, %d dimes, %d nickles, and %d cents\n",
toonies, dollars, quarters, dimes, nickels, pennies)
}
