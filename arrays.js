    let marks = [55, 88, 76, 92, 60];
    let newmarks = [...marks];
    marks.push(20);
    marks.shift();
    console.log(marks.join(", "));
    console.log(marks);
    console.log(newmarks);
    if (marks.includes(92)) {
    console.log(true);
    }
