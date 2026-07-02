const express = require("express")
const app = express()
const connectDB = require("./config/database.js")
const productRoutes = require("./routes/productRoute.js")
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use("/products",productRoutes)

async function startServer() {
    await connectDB();
    app.listen(PORT,"0.0.0.0",()=>{ console.log("Server is running") })
}

startServer();
