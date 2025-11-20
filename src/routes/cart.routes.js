const express = require("express");
const router = express.Router();

const validateCart = require("../middleware/validateCart");
const { calculateCart } = require("../controllers/cart.controller");

router.post("/calculate", validateCart, calculateCart);

module.exports = router;
