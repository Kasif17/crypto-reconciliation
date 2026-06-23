import express from "express";

import {
  getFullReport,
  getSummary,
  getUnmatched
} from "../controllers/reportController.js";

const router =
  express.Router();

router.get(
  "/:runId",
  getFullReport
);

router.get(
  "/:runId/summary",
  getSummary
);

router.get(
  "/:runId/unmatched",
  getUnmatched
);

export default router;