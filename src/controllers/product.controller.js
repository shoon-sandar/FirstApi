const Product = require("../../models/Products")
//------ controller -------//


//create product
const createProduct = async (req, res) => {
    console.log("Req body ", req.body)
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
//get all products
const getAllProducts = async (req, res) => {
    try {
        const allProducts = await Product.find({})
        res.status(200).json(allProducts)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
const getOneProductsById = async (req, res) => {
    try {
        const { id } = req.params;
        const getproduct = await Product.findById(id);
        res.status(200).json(getproduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
//delete product by id
const deleteProductById = async (req, res) => {
    try {
        const { id } = req.params
        const deletedProduct = await Product.findByIdAndDelete(id)
        res.status(200).json(deletedProduct)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
//update product by id
const updateProductById = async (req, res) => {
    try {
        const { id } = req.params

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        )
        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(updatedProduct)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
//find product by name
const findProductsByName = async (req, res) => {
    try {
        const { name } = req.params
        const foundProducts = await Product.findOne({ name })
        if (!foundProducts) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(foundProducts)

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
const findProductByPrice = async (req, res) => {
    try {
        const { price } = req.params
        const foundProductsPrice = await Product.findOneAndUpdate({ price })
        if (!foundProductsPrice) {
            return res.status(404).json({ message: "Product not dound" });
        }
        res.status(200).json({ foundProductsPrice })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
// delete product by Price
const deleteProductByPrice = async (req, res) => {
    try {
        const { price } = req.params
        const deleteProductByPrice = await Product.findOneAndDelete({ price })
        if (!deleteProductByPrice) {
            return res.status(404).json({ message: "Product not dound" });
        }
        res.status(200).json({ deleteProductByPrice })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}
module.exports = {
    createProduct,
    getAllProducts,
    getOneProductsById,
    deleteProductById,
    updateProductById,
    findProductsByName,
    findProductByPrice,
    deleteProductByPrice
}