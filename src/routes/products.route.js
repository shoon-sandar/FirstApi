const express = require("express")
const productRoute = express.Router()
const { createProduct, getAllProducts, deleteProductById, updateProductById, getOneProductsById, findProductByPrice, findProductsByName, deleteProductByPrice } = require("../controllers/product.controller")

productRoute.post('/api/products', createProduct)
productRoute.get("/api/products", getAllProducts)
productRoute.delete("/api/products/:id", deleteProductById)
productRoute.put("/api/products/:id", updateProductById)
productRoute.get("/api/products-by-id/:id", getOneProductsById)
productRoute.get("/api/products-by-name/:name", findProductsByName)
productRoute.get("/api/products-by-price/:price", findProductByPrice)
productRoute.delete("/api/products-by-price/:price", deleteProductByPrice)

module.exports = productRoute