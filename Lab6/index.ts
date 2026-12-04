import mongoose from "mongoose";
import TodosRoutes from "./Todos/routes";

export default function Lab6(app) {
  TodosRoutes(app);

  const connectionStatus = (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    const readyState = mongoose.connection.readyState;
    const configured = Boolean(process.env.DATABASE_CONNECTION_STRING);
    res.json({
      mongo: readyState === 1,
      connected: readyState === 1,
      state: states[readyState] ?? "unknown",
      database: mongoose.connection.name,
      configured,
    });
  };

  app.get("/lab6/status", connectionStatus);
  app.get("/lab6/connection", connectionStatus);
}