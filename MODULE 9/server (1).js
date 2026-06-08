const express = require("express");

const app = express();

require("dotenv").config();

require("./dbConnect");
require("./models");

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the MySQL Blog API."
  });
});

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
const externalRoutes = require("./routes/externalRoutes");

app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/external", externalRoutes);

const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});