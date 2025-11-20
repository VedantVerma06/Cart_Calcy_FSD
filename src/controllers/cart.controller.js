function round2(value) {
    return Math.round(value * 100) / 100;
}

function calculateCart(req, res) {
    const { items, taxPercent = 0, discountPercent = 0 } = req.body;

    let subtotal = 0;

    for (const item of items) {
        subtotal += item.price * item.quantity;
    }

    const discountAmount = (subtotal * discountPercent) / 100;
    const priceAfterDiscount = subtotal - discountAmount;

    const taxAmount = (priceAfterDiscount * taxPercent) / 100;
    const finalTotal = priceAfterDiscount + taxAmount;

    return res.json({
        success: true,
        subtotal: round2(subtotal),
        discountAmount: round2(discountAmount),
        taxAmount: round2(taxAmount),
        finalTotal: round2(finalTotal)
    });
}

module.exports = { calculateCart };
