const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/practical");

const productSchema = mongoose.Schema({
    "name": String,
    "price": Number,
    "inStock": Boolean
});

const Product = mongoose.model("Product", productSchema);

app.post("/products", async (req, res) => {
    const product = await Product.create(req.body);
    res.json(product);
});

app.get('/products', async (req, res) => {
    const { name, price, instock } = req.body;

    res.send({ name, price, instock });
});

app.get('/products/:id', async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: 'Invalid ID' });
    }
     const product = await Product.findById(id);
    if (!product) {
        return res.status(404).json({ message: 'ID does not match any product' });
    }
    res.json({ message: "Product Found", product });
})

app.put('/products/:id', async(req, res) => {

})

app.delete('/products/:id', async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid ID' });
        }
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(3000, () => console.log("server started"));