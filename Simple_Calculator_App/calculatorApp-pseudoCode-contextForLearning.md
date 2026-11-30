
# Calculator App - Concepts Review

## Notes
1. In this file, we will focus on learning the logic of a calculator app
2. The concepts used in this app will be only functions, parameters, if statements and arithmetic operations


# Logic behind the calculator app

## Inputs
1. In order to calculate anything, we must first take in 2 or more inputs first
2. Then we use either addition, subtraction, multiplication, or division.
3. For the addition, we use 2 inputs or more. First we need to verify if the two inputs are numeric or not. If they are numeric then we must proceed to
   do addition. Once the addition is performed, we should then return the result.
   
4. For the subtraction, we use 2 or more inputs. But we need to ensure the first input be greater than the second input. If the first input is bigger
   than the second input, TS needs to print out a negative number and should return the same
   
5. For the division, we use 2 number inputs. If the first input is smaller than the second, return the output appropriately. If vice versa, return the output.
   edge case 1: if a number is divided by 0, return undefined and stop the operation.
   edge case 2: if a negative number is divided by a positive number, return the appropriate output.
   edge case 3: if a string is divided by a number or vice versa, return undefined with appropriate message and stop the operation.

