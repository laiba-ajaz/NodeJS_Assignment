const http = require('http');

function bzy(ms) {
    for (i = 1; i <= 3_000_000_000; i++) {
    }
}
//Task 3
const server = http.createServer((req, res) => {
    if (req.url === "/count") {
        bzy(1000);
        res.end("Done");
    } else if (req.url === "/fast") {
        res.end("Fast route");
    } else {
        res.end("Not found!");
    }
})

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
})