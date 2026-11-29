// Task 1
console.log("A");
setTimeout(() => { console.log("B") }, 100);
setTimeout(() => { console.log("C") }, 0);
console.log("D");



// Task 3
function delay(ms, callback) {
    setTimeout(() => {
        callback();
    }, ms)
}

delay(1000, () => {
    console.log("One");

    delay(1000, () => {
        console.log("Two");

        delay(1000, () => {
            console.log("Three");
        })
    })
})