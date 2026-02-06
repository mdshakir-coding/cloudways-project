import dotenv from "dotenv";
import express from "express";
import logger from "./src/utils/logger.js";
import "./src/utils/crons/cronSchedular.js";

dotenv.config();
const app = express();

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  logger.info("Home route accessed");
  res.send("Logger project started 🚀");
});

// Error example
app.get("/error", (req, res) => {
  try {
    throw new Error("Test error");
  } catch (err) {
    logger.error(err.message);
    res.status(500).send("Something went wrong");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`HUBSPOT_API_KEY: ${process.env.HUBSPOT_API_KEY}`);
});

export default app;
