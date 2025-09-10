const Order= require("../Database/Schema")

exports.UserFormController= async(req,res)=>{
try {
    const formData=req.body;
    const {name,phone,email,product,message}=req.body;
    if (!name || !phone || !email || !product || !message){
        res.status(400).json({error:"All name,number,email,message are required"})
    }

    console.log(name,formData)
    new_order= new Order(formData)
    await new_order.save()
    res.status(201).json({success:true,message:"successfully Reacived"})
} catch (error) {
    console.log(error)
}}

//get all orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error occurred:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};



// completed Orders
exports.completedOrder = async (req, res) => {
  try {
    const id=req.params.id;
    console.log("completed id:",id)
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { completed: true },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.status(200).json({ message: "Order marked as completed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Delete order
exports.deleteOrder = async (req, res) => {
  const id =req.params.id;
  console.log("deleted id:",id)
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Wakeup 
exports.Wakeup = async (req, res) => {
  try {
    const message =req.params.message;
    console.log(" wake up message:",message)
    res.status(200).json({message:"wakeup is successfull"})
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};