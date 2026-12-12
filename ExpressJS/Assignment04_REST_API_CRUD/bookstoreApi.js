const express = require("express");
const app = express();
app.use(express.json());

let books = [
  { id: 1, title: "Learn Node.js", author: "Ali Raza", price: 450 },
  { id: 2, title: "JavaScript Basics", author: "Sara Khan", price: 300 },
  { id: 3, title: "REST API Guide", author: "Ali Raza", price: 600 },
];
let nextId = 4;

//Get by query  (using query parameter)
app.get("/books", (req, res) => {
  const author = req.query.author;
  const maxPrice = req.query.maxPrice;

  let filteredBooks = books;
  if (author) {
    filteredBooks = filteredBooks.filter(
      (b) => b.author.toLowerCase() === author.toLowerCase()
    );
  }
  if (maxPrice) {
    filteredBooks = filteredBooks.filter(
      (b) => b.price <= Number(maxPrice)
    );
  }
  res.status(200).json(filteredBooks);
});


//Get by ID (using route parameter)
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) {
    return res.status(404).json({ "error": "Book not found" });
  }
  res.json(book);
})


//POST
app.post("/books", (req, res) => {
  const { title, author, price } = req.body;
  if (!title || title === "" || title === "   " || !author || author === "" || !price || typeof price !== "number" || price <= 0) {
    return res.status(400).json({ "error": "Invalid Book Data" });

  }
  const book = { id: nextId++, title, author, price };
  books.push(book);
  res.status(201).json(book);
})


//PUT (update  book)
app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ "error": "book not found" });

  const { title, author, price } = req.body;
  if (!title || title === "" || title === "   " || !author || author === "" || !price || typeof price !== "number" || price <= 0) {
    return res.status(400).json({ "error": "Invalid Book Data" });

  }
  book.title = title;
  book.author = author;
  book.price = price;

  res.json(book);

})


//DELETE (delete book)
app.delete("/books/:id", (req, res) => {
  const id = books.findIndex((b) => b.id === Number(req.params.id));
  if (id === -1) return res.status(404).json({ "error": "book not found" })

  books.splice(id, 1);
  res.status(204).end();
})


//Unknown Route Handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});



//Error Handler
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});



app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});