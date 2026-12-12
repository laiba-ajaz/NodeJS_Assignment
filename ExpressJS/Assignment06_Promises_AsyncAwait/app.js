
const fs = require("fs");
const path = require("path");



//Task 1
function delay(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Waited for 1 second");
        }, ms)

    })
}
delay(1000).then((message) => { console.log(message) });


//Task 2 
const fileName = path.join(__dirname, "a.txt");

function readFilePromise(fileName) {
    return new Promise((resolve, reject) => {
        fs.readFile(fileName, "utf-8", (err, data) => {
            if (err) {
                return reject(new Error("Error: Could not read missing.txt"));
            }
            resolve(data);

        })
    })
}

readFilePromise("a.txt")
    .then((data) => {
        console.log("Content:", data);
    }).catch((err) => {
        console.log(err.message);
    })


//Task 3
async function getStudent() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ name: "Ali" })
        }, 300)
    })
}
async function getMarks() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(85)
        }, 300)
    })
}

async function getGrade(marks) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (marks >= 80) {
                resolve("A")
            } else {
                resolve("B")
            }
        }, 300)

    })
}

async function report() {

    try {
        const student = await getStudent();
        const marks = await getMarks();
        const grade = await getGrade(marks);

        console.log(`${student.name} scored ${marks}, grade ${grade}`);
    } catch (error) {
        console.log("Unexpected Error:", error.message);
    }

}

report();

//Task 4


async function timeCalcution() {
    const startTime = Date.now();

    const result = await Promise.all([getStudent(), getMarks()]);

    const endTime = Date.now();

    console.log(result);
    console.log("Time:", endTime - startTime, "ms");
}

timeCalcution();