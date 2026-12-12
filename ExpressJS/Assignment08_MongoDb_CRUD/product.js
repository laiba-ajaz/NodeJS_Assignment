
const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function main() {
    try {
        await client.connect();

        const products = client.db("nodeJS_Course").collection("products");

        //1:insert the products
        // Insert Values(CREATE)
        const create = await products.insertMany([
            { name: "Laptop", category: "electronics", price: 85000, stock: 5 },
            { name: "Mouse", category: "electronics", price: 1200, stock: 40 },
            { name: "Notebook", category: "stationery", price: 150, stock: 200 },
            { name: "Pen", category: "stationery", price: 30, stock: 500 },
            { name: "Headphones", category: "electronics", price: 4500, stock: 0 }
        ]);


        //2:
        console.log("Inserted:", create.insertedCount);


        //3: Find products which have the categories "electronics" and sort them in asscending order on the basis of price
        const electronics = await products.find({ category: "electronics" }, { projection: { _id: 0, name: 1 } }).sort({ price: 1 }).toArray();
        console.log("Electronics (cheapest first)", electronics)

        //4:Find those products which have stock less than and equal to 0 ..
        const lowStock = await products.find({ stock: { $lte: 0 } }, { projection: { _id: 0, name: 1 } }).toArray();
        console.log("Out of  Stock:", lowStock);

        //5: Most expensive product
        const expensiveProduct = await products.find({}, { projection: { _id: 0, name: 1, price: 1 } }).sort({ price: -1 }).limit(1).toArray();
        console.log("Most Expensive :", expensiveProduct);

        //6:Update the price of notebook from Rs.150 to Rs.180
        const bookUpdate = await products.updateOne({ name: "Notebook" }, { $set: { price: 180 } });
        const notebook = await products.findOne({ name: "Notebook" });
        console.log(`Notebook price updated: ${notebook.price}`);

        // 7: Increase stock of stationery products by 50
        const stockAdd = await products.updateMany({ category: "stationery" }, { $inc: { stock: 50 } });
        console.log("Stationery stock increased for", stockAdd.modifiedCount, "products");

        //8:Delete the headphone product
        const dlt = await products.deleteOne({ name: "Headphones" });
        console.log("Deleted:", dlt.deletedCount);

        //9: Remaining products after delete the headphone product
        const remainingCount = await products.countDocuments();
        console.log("Remaining:", remainingCount, (await products.find().toArray()).map((p) => p.name));
    }
    catch (error) {
        console.log(error.message);
    }
    finally {
        await client.close();
    }

}

main();
