
import "dotenv/config";
import app from "./app";
import type { Request, Response } from "express";
import { connectDB } from "./db";

let isConnected = false;

const ensureDBConnection = async () => {
  if (isConnected) return;
  await connectDB();
  isConnected = true;
};

// Hostinger / Coolify: start a persistent Express server
if (process.env.VERCEL !== "1") {
  const PORT = Number(process.env.PORT) || 5000;

  const startServer = async () => {
    try {
      await ensureDBConnection();

      app.listen(PORT, "0.0.0.0", () => {
        console.log(`[Server] Running on port ${PORT}`);
      });
    } catch (error) {
      console.error("[Server] Startup failed:", error);
      process.exit(1);
    }
  };

  startServer();
}

// Keep the Vercel serverless handler
export default async function handler(req: Request, res: Response) {
  try {
    await ensureDBConnection();
    return app(req, res);
  } catch (error) {
    console.error("[Handler] Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}
