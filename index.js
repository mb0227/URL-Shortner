const express = require('express');
const dotenv = require('dotenv');
const path = require("path")
const cookieParser = require("cookie-parser")

const URL = require("./models/url")

const connectDB = require("./config/db")

const urlRouter = require("./routes/url")
const staticRouter = require("./routes/staticRouter")
const userRouter = require("./routes/user")

const {restrict, restrictRole } = require("./middlewares/auth")

const app = express();

dotenv.config();

connectDB()

app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))

app.use(express.json())
app.use(express.urlencoded( {extended: false} ))
app.use(cookieParser())

app.use("/api/auth", userRouter)
app.use("/url", restrict, restrictRole(["User"]), urlRouter)

app.get('/admin/url', restrict, restrictRole(["Admin"]), async (req , res) => {
  const urls = await URL.find()
  return res.render("url", { urls  })
})

app.use("/", restrict, restrictRole(["User"]), staticRouter)

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});