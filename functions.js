function calculateTotal(price, qty) {
  return price * qty;
}
let bill = calculateTotal(1000, 3);

console.log(`Bill is ${bill}`);
console.log(`GST amount is ${applyGst(bill)}`);

function applyGst(amount) {
  return amount * 0.18;
}
