const express = require("express");
const app = express();

app.use(express.json());

const cartRoutes = require("./routes/cart.routes");

app.use("/cart", cartRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
