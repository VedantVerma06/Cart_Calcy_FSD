module.exports = function (req, res, next) {
    const { items } = req.body;

    if (!items || !Array.isArray(items)) {
        return res.status(400).json({
            success: false,
            message: "Items must be an array."
        });
    }

    for (const item of items) {
        if (item.price == null || item.quantity == null) {
            return res.status(400).json({
                success: false,
                message: "Each item must have price and quantity."
            });
        }
    }

    next();
};
