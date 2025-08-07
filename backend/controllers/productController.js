const { products } = require('../data');

const getProducts = (req, res) => {
    res.status(200).json(products);
};

const addProduct = (req, res) => {
    const { name, description, price, stock, imageUrl, unit } = req.body;

    if (name === undefined || description === undefined || price === undefined || stock === undefined || imageUrl === undefined || unit === undefined) {
        return res.status(400).json({ message: 'Missing required product fields.' });
    }

    const newProduct = {
        id: `prod_${Date.now()}`,
        name,
        description,
        price: parseFloat(price),
        stock: parseInt(stock, 10),
        imageUrl,
        unit,
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
};


module.exports = {
    getProducts,
    addProduct,
};