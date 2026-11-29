const express = require("express");
const app = express();

let counter = 0;


app.use((req, res, next) => {
    counter++;
    next();
})

app.get("/", (req,res)=>{
    res.send("Home Page");
})
app.get("/about", (req,res)=>{
    res.send("About Page");
})  
app.get("/stats" , (req,res)=>{
    res.json({
        "request" : counter
    });
});


//Task 2 : 
function requireAdmin(req, res, next) {
    if (req.headers["x-role"] === "admin") {
        res.status(200);
        next();
    } else {
        res.status(403).json({
            "error" : "Admins only"
        });
    }
}

app.get("/admin" , requireAdmin, (req,res)=>{
    res.send("Welcome Admin");
});


//task 3 
app.post("/feedback", (req, res) => {
    const { name, email, rating } = req.body;
    if (!name || !email || rating === undefined || rating === "") {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    const numericRating = Number(rating);

    if (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
        return res.status(400).json({
            error: "rating must be 1 to 5"
        });
    }
    res.status(201).json({
        message: `Thank you, ${name}!`
    });
});


//
app.listen(3000, ()=>{
    console.log("Server is running at port:3000");
})