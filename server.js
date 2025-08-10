const express = require("express")
const app = express()
const port = 8080
const mongoose = require("mongoose")
const productRoute = require("./routes/products.route")
app.use(express.json());
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`))
app.get("/", (req, res) => res.send("Api start Working!"));
app.use(productRoute)

//-------Routes--------//


mongoose.connect("mongodb+srv://shoonshoon:42520@cluster0.tg4uvwn.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log("Mongo is Successfully Connected!"))
    .catch(() => {
        console.log("Error connection Mongo")
    })