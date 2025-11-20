const calculate = require("../utils/calculator");

exports.calculateCart = (req, res) => {
  const { items, taxPercent = 0, discountPercent = 0 } = req.body;

  const result = calculate(items, taxPercent, discountPercent);

  res.json({
    success: true,
    message: "Cart calculated successfully",
    data: result
  });
};
