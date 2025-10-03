const express = require("express");
const cors = require("cors");
const authRouter = require("./src/routers/authRouters");
const connectDB = require("./src/configs/connectDb");
const errorMiddleHandle = require("./src/middlewares/errorMiddlware");
const app = express();
require("dotenv").config();

app.use(cors());
app.use(express.json());
const PORT = 3001;
app.use("/auth", authRouter);
connectDB();

app.use(errorMiddleHandle);
app.listen(PORT, (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(`Server starting ar http://localhost:${PORT}`);
});
