const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

app.use("/auth", require("./routes/auth"));
app.use("/product", require("./routes/product"));
app.use("/order", require("./routes/order"));

app.listen(3000, () => console.log("Server running"));