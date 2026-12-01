# Unit Converter App

## Notes
1. In this file, we will focus on learning the logic of a unit converter app
2. The concepts used in this app will be only Type Aliases, Literal Unions, Template Literal Types, Enums, Default Parameters, and Switch Statements

## Inputs
1. First I used a literal union type to specify a fixed set of string values that are allowed
2. Then I write the function beginning with checking if the values are NaN or not, if so i dont allow the operation to proceed
3. Then I write a series of checks checking if the 'from' and 'to' are having equal values. If they do have equal values, like celsius to celsius, its
an invalid conversion attempt and we stop there. Another check is if user passes a negative value, which is accepted for C to F and F to C but not for 
kms to miles, miles to kms, and kgs to lbs

4. After validating the checks, I then use a switch case to match the from and to values from the literal union, if they match, perform the conversion
using the formula and return result. Default is if it doesnt match, return invalid operation.