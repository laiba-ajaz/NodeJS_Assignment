const fs = require("fs");
const path = require("path");


//Task 2

const fileA = path.join(__dirname, "a.txt");

const fileB = path.join(__dirname, "b.txt");


fs.readFile(fileA, "utf-8", (err, data) => {
    if (err) {
        return console.log(err.message);
    }
    let dataA = data;
    fs.readFile(fileB, "utf-8", (err, data) => {
        if (err) {
            return console.log(err.message);
        }
        let dataB = data;
        console.log(dataA + " " + dataB);
    })

})