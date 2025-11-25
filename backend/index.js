const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const sampleRoutes = require("./routes/sampleRoutes.js");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/sampledb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/sample", sampleRoutes);

app.listen(7000, () => console.log("Server running on port 7000"));
