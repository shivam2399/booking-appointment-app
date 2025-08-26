const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
require("./models"); 

const app = express();
const PORT = 5000;  

// Middlewares
app.use(cors());
app.use(express.json()); 

// Routes
app.use("/api/users", userRoutes);

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

