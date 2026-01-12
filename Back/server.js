const express = require("express");
const cors = require("cors");
const userRouter = require("./router/user.routes");
require("dotenv").config();
const PORT = process.env.PORT || 3333;

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());
app.use("/users", userRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
