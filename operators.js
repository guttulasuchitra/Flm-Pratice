let marks = 88;
marks += 5;
console.log(marks);
console.log(marks > 90);
console.log(marks == "93");     // value check
console.log(marks === "93");    // type check

let checkMarks = marks > 35 ? "Pass" : marks < 35 ? "fail" : "Not a number";
console.log(checkMarks);
