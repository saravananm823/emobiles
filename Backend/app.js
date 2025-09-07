const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const products = require("./routes/product");
const orders = require("./routes/orders");
const connectdb = require("./config/db");
const cors = require("cors");
 

dotenv.config({ path: path.join(__dirname, "config", "config.env") });

const app = express();
connectdb();

// ✅ Serve images correctly
// Serve entire public folder so both `images/...` and `public/images/...` work
app.use(express.static(path.join(__dirname, "public")));


app.use(express.json());
app.use(cors());

// Routes
app.use("/api/s1", products);
app.use("/api/s1", orders);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(
    `Server running on PORT ${PORT} in ${process.env.NODE_ENV || "DEVELOPMENT"}`
  );
});
