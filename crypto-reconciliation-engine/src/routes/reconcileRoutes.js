import express from "express";

import upload from "../errorMiddleware/uploadMiddleware.js";

import reconcileController from "../controllers/reconcileController.js";

const router =
  express.Router();

router.post(
  "/",
  upload.fields([
    {
      name:
        "userFile",
      maxCount: 1
    },
    {
      name:
        "exchangeFile",
      maxCount: 1
    }
  ]),
  reconcileController
);

export default router;