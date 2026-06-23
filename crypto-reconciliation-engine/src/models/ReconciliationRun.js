import mongoose from "mongoose";

const reconciliationRunSchema =
  new mongoose.Schema(
    {
      runName: {
        type: String
      },

      status: {
        type: String,
        enum: [
          "PENDING",
          "PROCESSING",
          "COMPLETED",
          "FAILED"
        ],
        default: "PENDING"
      },

      timestampToleranceSeconds: {
        type: Number,
        default: 300
      },

      quantityTolerancePct: {
        type: Number,
        default: 0.01
      },

      totalUserTransactions: {
        type: Number,
        default: 0
      },

      totalExchangeTransactions: {
        type: Number,
        default: 0
      },

      matchedCount: {
        type: Number,
        default: 0
      },

      conflictingCount: {
        type: Number,
        default: 0
      },

      unmatchedUserCount: {
        type: Number,
        default: 0
      },

      unmatchedExchangeCount: {
        type: Number,
        default: 0
      },

      reportPath: {
        type: String,
        default: null
      },

      startedAt: {
        type: Date,
        default: Date.now
      },

      completedAt: {
        type: Date
      }
    },
    {
      timestamps: true
    }
  );

const ReconciliationRun =
  mongoose.model(
    "ReconciliationRun",
    reconciliationRunSchema
  );

export default ReconciliationRun;