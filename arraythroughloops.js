let fruits = ["apple", "banana", "mango", "orange"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
for (let fruit of fruits) {
  if (fruit === "mango") {
    break;
  }
  console.log(fruit);
}
for (let index in fruits) {
  console.log(index, fruits[index]);
}
fruits.forEach((index, value) => {
  console.log(index, value);
});

let prices = [100, 200, 50, 400];

prices.forEach((values) => {
  console.log(`Price is: ${values}`);
});
var sum=0;
for (let i = 0; i < prices.length; i++) {
    price=prices[i];
    sum=sum+price;

}
console.log(sum);
