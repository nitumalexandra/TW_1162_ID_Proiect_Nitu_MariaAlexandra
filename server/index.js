const contactRoutes = require("./routes/contactRoutes");
const sequelize = require("./config/db");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use("/contacts", contactRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello" });
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully");

    await sequelize.sync({ alter: true });
    console.log("Database synchronized");

    app.listen(PORT, () => {
      console.log(`Server successfully started on port ${PORT}`);
    });
  } catch (error) {
    console.error("Startup error:", error);
  }
}

startServer();
