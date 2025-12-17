const exprees = require("express");
const app = exprees();
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db");
const routeProduct = require("./Routes/productRoute");
const addProductRoute = require("./Routes/addProductRoute");
const deleteProductRoute = require("./Routes/deleteProductRoute");
const editProductRoute = require("./Routes/editProductRoute");

// Connect to the database
connectDB();

// Middleware
app.use(cors());
app.use(exprees.json());

// Routes
app.use("/api", routeProduct);
app.use("/api", addProductRoute);
app.use("/api", deleteProductRoute);
app.use("/api", editProductRoute);

// Start the server on port 5000
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
