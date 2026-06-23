import mongoose from "mongoose";

const dataQualityIssueSchema =
  new mongoose.Schema(
    {
      runId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ReconciliationRun",
        required: true
      },

      source: {
        type: String,
        enum: ["USER", "EXCHANGE"],
        required: true
      },

      rowNumber: {
        type: Number,
        required: true
      },

      reason: {
        type: String,
        required: true
      },

      rawRow: {
        type: Object,
        required: true
      }
    },
    {
      timestamps: true
    }
  );

dataQualityIssueSchema.index({
  runId: 1
});

const DataQualityIssue =
  mongoose.model(
    "DataQualityIssue",
    dataQualityIssueSchema
  );

export default DataQualityIssue;