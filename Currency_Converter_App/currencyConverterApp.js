"use strict";
/**
 *
 * CURRENCY CONVERTER APP
 *
 * @Conversion_Combinations
 * 1. INR to USD
 * 2. INR to EUR
 * 3. INR to GBP (pound)
 * 4. USD to INR
 * 5. USD to EUR
 * 6. USD to GBP (pound)
 * 7. EUR to INR
 * 8. EUR to USD
 * 9. EUR to GBP
 * 10. GBP to INR
 * 11. GBP to USD
 * 12. GBP to EUR
 */
// Currency code literal union type
var CurrencyCode;
(function (CurrencyCode) {
    CurrencyCode["USD"] = "USD";
    CurrencyCode["INR"] = "INR";
    CurrencyCode["EUR"] = "EUR";
    CurrencyCode["GBP"] = "GBP";
})(CurrencyCode || (CurrencyCode = {}));
// Currency Conversion Operation
const currencyConversionOperation = (value, from, to) => {
    // perform checks
    if (Number.isNaN(value)) {
        console.log(`WARNING: ${value} is not a valid amount.`);
        return undefined;
    }
    else if (from === to) {
        console.log(`WARNING: Invalid conversion attempted.`);
        return undefined;
    }
    else if (value < 0) {
        console.log(`WARNING: Currency amount cannot be negative.`);
        return undefined;
    }
    else if (value === 0) {
        console.log(`WARNING: Though 0 is a number, it cannot be used for conversion.`);
        return undefined;
    }
    // Perform conversions
    switch (`${from} to ${to}`) {
        case `Indian Rupee to US Dollar`:
            const inrToUsd = value * 0.011;
            return inrToUsd;
        case `Indian Rupee to Euro`:
            const inrToEur = value * 0.0100;
            return inrToEur;
        case `Indian Rupee to Pound Sterling`:
            const inrToGbp = value * 0.0083;
            return inrToGbp;
        case `US Dollar to Indian Rupee`:
            const usdToInr = value * 92.35;
            return usdToInr;
        case `US Dollar to Euro`:
            const usdToEur = value * 0.92;
            return usdToEur;
        case `US Dollar to Pound Sterling`:
            const usdToGbp = value * 0.77;
            return usdToGbp;
        case `Euro to Indian Rupee`:
            const eurToInr = value * 100.13;
            return eurToInr;
        case `Euro to US Dollar`:
            const eurToUsd = value * 1.09;
            return eurToUsd;
        case `Euro to Pound Sterling`:
            const eurToGbp = value * 0.83;
            return eurToGbp;
        case `Pound Sterling to Indian Rupee`:
            const gbpToInr = value * 120.02;
            return gbpToInr;
        case `Pound Sterling to US Dollar`:
            const gbpToUsd = value * 1.30;
            return gbpToUsd;
        case `Pound Sterling to Euro`:
            const gbpToEur = value * 1.20;
            return gbpToEur;
    }
};
// TESTS - for conversion
// console.log(currencyConversionOperation(100, "Indian Rupee", "US Dollar"));
// console.log(currencyConversionOperation(100, "US Dollar", "Indian Rupee"));
// console.log(currencyConversionOperation(100, "US Dollar", "US Dollar"));
// console.log(currencyConversionOperation(NaN, "US Dollar", "Euro"));
// console.log(currencyConversionOperation(0, "Pound Sterling", "Euro"));
// Function to add currency code along with converted values
const formatConvertedCurrencyAmountToAddCode = (value, from, to) => {
    const addCurrCode = currencyConversionOperation(value, from, to);
    // checks undefined value and comparing 'from' and 'to' to add enum values
    if (addCurrCode === undefined) {
        console.log("WARNING: Either one of the values returned undefined.");
        return undefined;
    }
    else if ((from === "Indian Rupee") && (to === "US Dollar")) {
        return `${value} ${CurrencyCode.INR} is ${addCurrCode.toFixed(2)} ${CurrencyCode.USD}`;
    }
    else if ((from === "Indian Rupee") && (to === "Euro")) {
        return `${value} ${CurrencyCode.INR} is ${addCurrCode.toFixed(2)} ${CurrencyCode.EUR}`;
    }
    else if ((from === "Indian Rupee") && (to === "Pound Sterling")) {
        return `${value} ${CurrencyCode.INR} is ${addCurrCode.toFixed(2)} ${CurrencyCode.GBP}`;
    }
    else if ((from === "US Dollar") && (to === "Indian Rupee")) {
        return `${value} ${CurrencyCode.USD} is ${addCurrCode.toFixed(2)} ${CurrencyCode.INR}`;
    }
    else if ((from === "US Dollar") && (to === "Euro")) {
        return `${value} ${CurrencyCode.USD} is ${addCurrCode.toFixed(2)} ${CurrencyCode.EUR}`;
    }
    else if ((from === "US Dollar") && (to === "Pound Sterling")) {
        return `${value} ${CurrencyCode.USD} is ${addCurrCode.toFixed(2)} ${CurrencyCode.GBP}`;
    }
    else if ((from === "Euro") && (to === "Indian Rupee")) {
        return `${value} ${CurrencyCode.EUR} is ${addCurrCode.toFixed(2)} ${CurrencyCode.INR}`;
    }
    else if ((from === "Euro") && (to === "US Dollar")) {
        return `${value} ${CurrencyCode.EUR} is ${addCurrCode.toFixed(2)} ${CurrencyCode.USD}`;
    }
    else if ((from === "Euro") && (to === "Pound Sterling")) {
        return `${value} ${CurrencyCode.EUR} is ${addCurrCode.toFixed(2)} ${CurrencyCode.GBP}`;
    }
    else if ((from === "Pound Sterling") && (to === "Indian Rupee")) {
        return `${value} ${CurrencyCode.GBP} is ${addCurrCode.toFixed(2)} ${CurrencyCode.INR}`;
    }
    else if ((from === "Pound Sterling") && (to === "US Dollar")) {
        return `${value} ${CurrencyCode.GBP} is ${addCurrCode.toFixed(2)} ${CurrencyCode.USD}`;
    }
    else if ((from === "Pound Sterling") && (to === "Euro")) {
        return `${value} ${CurrencyCode.GBP} is ${addCurrCode.toFixed(2)} ${CurrencyCode.EUR}`;
    }
};
// TESTS - for adding meaningful text
console.log(formatConvertedCurrencyAmountToAddCode(100, "Indian Rupee", "US Dollar"));
console.log(formatConvertedCurrencyAmountToAddCode(100, "US Dollar", "Indian Rupee"));
console.log(formatConvertedCurrencyAmountToAddCode(100, "US Dollar", "US Dollar"));
console.log(formatConvertedCurrencyAmountToAddCode(NaN, "US Dollar", "Euro"));
console.log(formatConvertedCurrencyAmountToAddCode(0, "Pound Sterling", "Euro"));
