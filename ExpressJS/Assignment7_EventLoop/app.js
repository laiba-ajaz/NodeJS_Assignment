const fs = require("fs");


//Task No. 1
//order of exection 
// 1- sync code 
// 2- Again sync code 
// 3- NextTick (execture between sync and async)
// 4- Promise
// 5- Timer

console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
process.nextTick(() => console.log("4"));
console.log("5");

//Task No. 2
let startTime = Date.now();
setTimeout(() => {
    if (Date.now() - startTime >= 1000) {
        console.log("Timer fired after 1000+ ms (asked for 100 ms)")
    }
}, 100);


while (Date.now() - startTime < 1000) {

}
console.log("Busy loop Finished");

