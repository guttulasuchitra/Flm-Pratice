const names = ["Alice", "Bob", "Charlie", "Diana"];

console.log(names);
console.table(names);

console.group("Array names");

console.log(`All the students:- ${names}`);
console.time("loopTime");
for (let i = 0; i <= names.length; i++) {
  console.count("Loop count");
}
console.timeEnd("loopTime");
console.groupEnd();
console.assert(10 > 20, "false array will not printed");
