const express =require ("express");
const Route=express.Router();
const {UserFormController,getOrders,completedOrder,deleteOrder,Wakeup}=require("../Controller.js/UserFormController");

Route.post("/user/form",UserFormController);
Route.get('/orders/geting', getOrders);
Route.put('/orders/:id/complete', completedOrder);
Route.delete('/orders/:id/delete', deleteOrder);
Route.get("/wake/up/:message",Wakeup)

module.exports = Route;