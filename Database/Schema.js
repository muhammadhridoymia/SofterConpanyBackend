const mongoose =require('mongoose');

const orderSchema = new mongoose.Schema({
    name:{ type: String, required: true },
    phone:{ type: String, required: true },
    email:{ type: String, required: true },
    message:{ type: String, required: true },
    product:{ type: String},
    completed:{ type: Boolean, default: false },
    orderDate: { type: Date, default: Date.now }
});

const Order = mongoose.model('SoftwareOrder', orderSchema);

module.exports = Order;
