const express = require('express');
const dotenv = require('dotenv');
const path = require("path")
const cookieParser = require("cookie-parser")

const connectDB = require("./config/db")

const urlRouter = require("./routes/url")
const staticRouter = require("./routes/staticRouter")
const userRouter = require("./routes/user")

const restrict = require("./middlewares/auth")

const app = express();

dotenv.config();

connectDB()

app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))

app.use(express.json())
app.use(express.urlencoded( {extended: false} ))
app.use(cookieParser())

app.use("/api/auth", userRouter)
app.use("/url", restrict, urlRouter)
app.use("/", restrict, staticRouter)

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});