const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const app = express();


// middleware
app.use(express.json());
app.use(cors());


// MongoDB connection

mongoose.connect(
  "mongodb+srv://abhinavsaireddykasu_db_user:XfU0GSoTugDD574t@cluster0.vu4qqz2.mongodb.net/?appName=Cluster0"
)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log(err);
  });



// Routes

app.use(
  "/api/auth",
  require("./routes/authRoutes")
);


app.use(
  "/api/pokemon",
  require("./routes/pokemonRoutes")
);



// server

const PORT = 3002;

app.listen(PORT, () => {

  console.log(`Server running on ${PORT}`);

});