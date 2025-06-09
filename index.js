const express = require('express');
const dotenv = require('dotenv');

const connectDB = require("./config/db")

const urlRouter = require("./routes/url")

const app = express();

dotenv.config();

connectDB()

app.use(express.json())

app.use("/url", urlRouter)

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});