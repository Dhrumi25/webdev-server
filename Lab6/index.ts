import mongoose from "mongoose";
import TodosRoutes from "./Todos/routes";

export default function Lab6(app) {
  TodosRoutes(app);

  const connectionStatus = (req, res) => {
    const states = ["disconnected", "connected", "connecting", "disconnecting"];
    const readyState = mongoose.connection.readyState;
    res.json({
      connected: readyState === 1,
      state: states[readyState] ?? "unknown",
      database: mongoose.connection.name,
    });
  };

  app.get("/lab6/connection", connectionStatus);
}