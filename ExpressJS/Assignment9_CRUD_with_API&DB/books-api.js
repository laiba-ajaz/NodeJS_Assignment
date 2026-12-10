const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const port = process.env.PORT || 3000;

const client = new MongoClient(uri);
const app = express();
app.use(express.json());

let books;

function checkId(req, res, next) {
    if (!ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ error: "Invalid id" });
    }
    next();
}

function isValid(body) {
    return body && typeof body.name === "string" && body.name.trim() !== "" && typeof body.author === "string" && body.author.trim() !== "" && typeof body.price === "number" && body.price >= 0;
}


//GET ALL BOOKS
app.get("/books", async (req, res) => {
    const filter = req.query.author ? { author: req.query.author } : {};
    res.json(await books.find(filter).toArray());
})

//GET THE COUNT OF BOOKS 
app.get("/books/count", async (req, res) => {
    res.json({ count: await books.countDocuments() });
})

//Get BOOK BY ID
app.get("/books/:id", checkId, async (req, res) => {
    const book = await books.findOne({ _id: new ObjectId(req.params.id) });
    if (!book) {
        return res.status(404).json({ error: "Book not found!" });
    }
    res.json(book);
});

//CREATE 
app.post("/books", async (req, res) => {
    if (!isValid(req.body)) {
        return res.status(400).json({ error: "Book name , auhtor and price are required" });
    }
    const book = { name: req.body.name.trim(), author: req.body.author.trim(), price: req.body.price };
    const result = await books.insertOne(book);
    return res.status(201).json({ _id: result.insertedId, ...book });
})

//UPDATE
app.put("/books/:id", checkId, async (req, res) => {
    if (!isValid(req.body)) {
        return res.status(400).json({ error: "Book name , auhtor and price are required" });
    }
    const id = new ObjectId(req.params.id);
    const result = await books.updateOne({ _id: id }, { $set: { name: req.body.name.trim(), author: req.body.author.trim(), price: req.body.price } });
    if (result.matchedCount === 0) return res.status(404).json({ error: "Book not found" });
    res.json(await books.findOne({ _id: id }));
})


//DELETE
app.delete("/books/:id", checkId, async (req, res) => {
    const result = await books.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: "Book not found" });
    res.status(204).end();
});


//Route not found 
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Error handler 
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Invalid JSON" });
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
});


async function main() {
    try {
        await client.connect();
        books = client.db("nodejs_assignment").collection("books");
        console.log("Connect to MongoDB");
        app.listen(port, () => console.log(`Server running at http://localhost:${port}`))
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}


main();
