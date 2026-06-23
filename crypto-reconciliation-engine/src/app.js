import express from "express";
import cors from "cors";
import morgan from "morgan";

import reconcileRoutes from "./routes/reconcileRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import errorMiddleware from "./errorMiddleware/errorMiddleware.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message:
      "Crypto Reconciliation Engine Running"
  });
});

app.use(
  "/api/reconcile",
  reconcileRoutes
);

app.use(
  "/api/report",
  reportRoutes
);

app.get("/health", (req, res) => {
  return res.status(200).json({
    success: true,
    status: "UP"
  });
});

app.use("/api/report", reportRoutes);

app.use(errorMiddleware);

export default app;