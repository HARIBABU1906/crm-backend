const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./app/routes/auth.routes"));



app.get("/", (req, res) => {
  res.send("Welcome to the CRM Backend API. Check /api/customers or /api/cases.");
});

app.use("/api/customers", require("./app/routes/customer.routes"));
app.use("/api/cases", require("./app/routes/case.routes"));

app.use(require("./app/middleware/errorMiddleware"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
