import mongoose from "mongoose";

const reconciliationReportSchema =
  new mongoose.Schema(
    {
      runId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ReconciliationRun",
        required: true
      },

      category: {
        type: String,
        enum: [
          "MATCHED",
          "CONFLICTING",
          "UNMATCHED_USER",
          "UNMATCHED_EXCHANGE"
        ],
        required: true
      },

      reason: {
        type: String,
        required: true
      },

      userTransaction: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Transaction",
        default: null
      },

      exchangeTransaction: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Transaction",
        default: null
      },

      userRow: {
        type: Object,
        default: null
      },

      exchangeRow: {
        type: Object,
        default: null
      }
    },
    {
      timestamps: true
    }
  );

reconciliationReportSchema.index({
  runId: 1
});

reconciliationReportSchema.index({
  category: 1
});

const ReconciliationReport =
  mongoose.model(
    "ReconciliationReport",
    reconciliationReportSchema
  );

export default ReconciliationReport;