const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

require("dotenv").config();

const giftRoutes = require("./routes/giftRoutes");
const giftPackRoutes = require("./routes/giftPackRoutes");
const orderRoutes = require("./routes/orderRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Conneted to DB");
  } catch (error) {
    console.error("Connect failed to DB", error.message);
    process.exit(1);
  }
};

connectDB();

app.get("/", (req, res, next) => {
  res.send("Server đang chạy và đã sẵn sàng!");
});

app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));
app.use("/api", giftRoutes);
app.use("/api", giftPackRoutes);
app.use("/api", orderRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server running in http://localhost:${PORT}`);
});
