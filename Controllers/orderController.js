const Order = require('../Models/orderModel')

exports.createOrder = async (req, res) => {
  try {
    const { cart, address } = req.body

    // basic validation
    if (!cart || cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" })
    }

    if (!address) {
      return res.status(400).json({ message: "Address is required" })
    }

    // calculate total
    let totalAmount = 0
    cart.forEach(item => {
      totalAmount += item.price * item.quantity
    })

    // create order
    const order = new Order({
      products: cart.map(item => ({
        productId: item._id,
        quantity: item.quantity,
        price: item.price // 🔥 recommended (price snapshot)
      })),
      totalAmount,
      address
    })

    const createdOrder = await order.save()

    return res.status(201).json({
      message: "Order Created Successfully",
      order: createdOrder
    })

  } catch (error) {
    console.error(error)
    return res.status(500).json({
      message: "Something went wrong"
    })
  }
}