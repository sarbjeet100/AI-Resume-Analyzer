import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, ".env") });

import app from "./app.js";
import connectDB from "./config/db.js";

const startServer = async () => {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`
========================================================
🚀 AI Resume Analyzer Server Started Successfully
🌍 Environment : ${process.env.NODE_ENV || "development"}
📡 Server      : http://localhost:${PORT}
========================================================
`);
  });

  // Connect MongoDB without blocking port binding on startup
  await connectDB();
};

startServer();
