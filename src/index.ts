import dotenv from "dotenv";
import connectDB from "./config/db";
import express, { Application } from "express";
import cors from "cors";
import routes from "./routes";

// Load environment variables
dotenv.config();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

const app: Application = express();
app.use(cors());
app.use(express.json());
app.use("/api", routes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`http://localhost:${PORT}/api`);
});
