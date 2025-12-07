// const productName = "Mobile";
// let price = 350;
// price = 750;
// productName = "fan";
// console.log(price);
// console.log(productName);

const gst = 0.18;
let itemPrice = 1200;
let quanlity = 3;
const totalPrice = itemPrice * quanlity;
const finalPrice = totalPrice + totalPrice * gst;
console.log(`Total Price is: ${totalPrice}`);
console.log(`Final Price with GST is:${finalPrice}`);

itemPrice = 3000;
quanlity = 4;
const updatedTotalPrice = itemPrice * quanlity;
const updatedFinalPrice = updatedTotalPrice + updatedTotalPrice * gst;
console.log(`Updated Total Price is: ${updatedTotalPrice}`);
console.log(`Updated Final Price with GST is: ${updatedFinalPrice}`);
