import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Health and Database Check Endpoint
app.get("/api/db/status", async (req, res) => {
  try {
    const isConfigured = Boolean(process.env.SQL_HOST && process.env.SQL_DB_NAME);
    res.json({
      status: "ok",
      cloudSqlConfigured: isConfigured,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({ error: "Failed to query database status", details: error?.message });
  }
});

// ---------------------------------------------------------
// RLMS Librarian Authentication & Accounts API Routes
// ---------------------------------------------------------

// Legacy librarian account API endpoints have been removed.
// Authentication should be handled using Firebase Authentication and
// staff management through the application UI writing to Firestore.

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`RLMS Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
