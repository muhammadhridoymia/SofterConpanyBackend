require("dotenv").config();
const cors = require("cors");
const DB =require("./Database/DB")
const UseFormRoute = require("./Route.js/UserFormRoute");
const express = require("express");
const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api", UseFormRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
DB();
