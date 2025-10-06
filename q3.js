const express = require("express")
const app = express();
const data = require("./data")

app.use(express.json());

app.get("/user", (req, res) => {
  res.json({
    message: "Data retrieval successful",
    data: data.user,
    time: new Date().toLocaleString()
  })
})


app.listen(5000, () => {
  console.log("Server started on port 5000");
})