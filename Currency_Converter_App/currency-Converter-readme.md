# Currency Converter App

## Notes
1. Focusing on my logic for currency conversion
2. The concepts used in this app will be only Type Aliases, Literal Unions, Template Literal Types, Default Parameters, and Switch Statements
3. As a bonus, I will attempt to use enums as a replacement of another concept

## Inputs
1. First create a literal union type to hold only specific strings for various currencies later to be used
2. Creater another literal type for currencies joined by union operator
3. In the function body, writer a series of checks: check value if its NaN, check if the 'from' and 'to' are the same, check if the value is a negative number.
Money cannot be in negative numbers, so warn appropriately.
4. Use switch case to perform the conversion for every match in from and to.
5. Write another function or include logic in the same function to insert currency code
6. Write a function to add a meaningful sentence