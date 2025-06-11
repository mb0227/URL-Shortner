const express = require('express');
const dotenv = require('dotenv');
const path = require("path")

const connectDB = require("./config/db")

const urlRouter = require("./routes/url")
const staticRouter = require("./routes/staticRouter")
const userRouter = require("./routes/user")

const app = express();

dotenv.config();

connectDB()

app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))

app.use(express.json())
app.use(express.urlencoded( {extended: false} ))

app.use("/url", urlRouter)
app.use("/api/auth", userRouter)
app.use("/", staticRouter)

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});