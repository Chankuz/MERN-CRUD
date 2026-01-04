const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/product.model.js");
const productRoute = require("./routes/product.route.js");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

app.use("/api/products", productRoute);

app.get("/", (req, res) => {
  res.send("Hello wordsld");
});

mongoose
  .connect(
    "mongodb+srv://chankitwo_db_user:lCVLNRFErHtkEUuZ@backenddb.vnmifs6.mongodb.net/NodeAPI?appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
      console.log("Server is running on port 3000 ");
    });
  })
  .catch((err) => {
    console.log(err);
  });
