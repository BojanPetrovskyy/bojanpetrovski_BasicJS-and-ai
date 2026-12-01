let pricePerPhone = 119.95;
console.log("Price per phone:", pricePerPhone);
let phoneQuantity = 30;
console.log("Phone quantity:", phoneQuantity);
let taxRate = 5/100;
console.log("Tax rate of 5% is:", taxRate);

// Calculate the price of all phones before taxes:
let priceBeforeTax = phoneQuantity * pricePerPhone;
console.log("Price before taxes = Phone Quantity * Price Per Phone");
console.log("Price before taxes =", priceBeforeTax);

// Calculate the tax as (5% of the price before taxes):
let tax = priceBeforeTax * taxRate;
console.log("Tax applied = Price before taxes * Tax Rate");
console.log("Tax applied =", tax);

// Calculate the final price adding the price before taxes and the tax. 
let finalPrice = priceBeforeTax + tax;
console.log("Final price = Price before taxes + Tax applied");
console.log("Final price =", finalPrice);