const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Dummy login API
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "123456") {
    return res.json({
      success: true,
      message: "Login successful",
      user: "Admin"
    });
  }

  res.json({ success: false, message: "Invalid email or password" });
});

// Dummy dashboard data API
app.get("/dashboard", (req, res) => {
  res.json({
    tasksAssigned: 5,
    messages: 3,
    user: "Admin"
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));