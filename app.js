import express from "express";
import cors from "cors";
import path from "path";
import "dotenv/config";
import { fileURLToPath } from "url";
import connectDB from "./services/db.js";
import chatRoutes from "./routes/chatRoutes.js";

// --- Server Initialization ---
const app = express();
connectDB();
const PORT = process.env.PORT || 3000;

process.on("uncaughtException", (err) => {
  console.log("UNCAUGHT EXCEPTION! 💥 Shutting down...");
  console.log(err.name, err.message);
  process.exit(1);
});

// --- ES Module Fix for __dirname ---
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// --- Middleware ---
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true })); // To parse URL-encoded bodies

// --- Routes ---
app.use("/api/chat", chatRoutes);

// --- Basic Welcome Route ---
app.get("/", (req, res) => {
  res
    .status(200)
    .send(
      "<h1>Gemini Chatbot Backend</h1><p>The server is running. Use the /api/chat endpoints to interact with the bot.</p>"
    );
});

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

process.on("unhandledRejection", (err) => {
  console.log("UNHANDLED REJECTION! 💥 Shutting down...");
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
