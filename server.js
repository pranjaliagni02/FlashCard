const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

// storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// upload route
app.post("/register", upload.fields([
  { name: "photo", maxCount: 1 },
  { name: "video", maxCount: 1 }
]), (req, res) => {

  console.log("Form Data:", req.body);
  console.log("Files:", req.files);

  res.send("Upload successful ✔");
});

// start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});