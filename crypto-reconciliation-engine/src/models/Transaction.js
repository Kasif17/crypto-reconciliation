import mongoose from "mongoose";

const transactionSchema =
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

      transactionId: {
        type: String,
        default: null
      },

      asset: {
        type: String,
        required: true,
        trim: true
      },

      normalizedAsset: {
        type: String,
        required: true
      },

      type: {
        type: String,
        required: true
      },

      normalizedType: {
        type: String,
        required: true
      },

      quantity: {
        type: Number,
        required: true
      },

      timestamp: {
        type: Date,
        required: true
      },

      rawData: {
        type: Object,
        required: true
      },

      rowNumber: {
        type: Number,
        required: true
      },

      isMatched: {
        type: Boolean,
        default: false
      },

      matchedWith: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Transaction",
        default: null
      },

      ingestionStatus: {
        type: String,
        enum: ["VALID", "INVALID"],
        default: "VALID"
      }
    },
    {
      timestamps: true
    }
  );

transactionSchema.index({
  source: 1
});

transactionSchema.index({
  normalizedAsset: 1
});

transactionSchema.index({
  normalizedType: 1
});

transactionSchema.index({
  timestamp: 1
});

const Transaction =
  mongoose.model(
    "Transaction",
    transactionSchema
  );

export default Transaction;