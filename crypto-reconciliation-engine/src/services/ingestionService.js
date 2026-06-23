import Transaction from "../models/Transaction.js";
import DataQualityIssue from "../models/DataQualityIssue.js";

import parseCSV from "./csvParserService.js";

import { normalizeAsset } from "../utils/assetAlias.js";

import { normalizeType } from "../utils/typeMapper.js";

import { validateTransactionRow } from "../utils/validation.js";

const ingestTransactions =
  async ({
    filePath,
    source,
    runId
  }) => {
    const rows =
      await parseCSV(filePath);

    const validTransactions = [];

    let rowNumber = 1;

    for (const row of rows) {
      const normalizedRow = {
        transactionId:
          row.transactionId ||
          row.txId ||
          null,

        asset:
          row.asset ||
          row.coin ||
          row.currency,

        type: row.type,

        quantity:
          row.quantity ||
          row.amount,

        timestamp:
          row.timestamp ||
          row.date
      };

      const validation =
        validateTransactionRow(
          normalizedRow
        );

      if (!validation.isValid) {
        await DataQualityIssue.create({
          runId,
          source,
          rowNumber,

          reason:
            validation.errors.join(", "),

          rawRow: row
        });

        rowNumber++;

        continue;
      }

      const transaction =
        await Transaction.create({
          runId,

          source,

          transactionId:
            normalizedRow.transactionId,

          asset:
            normalizedRow.asset,

          normalizedAsset:
            normalizeAsset(
              normalizedRow.asset
            ),

          type:
            normalizedRow.type,

          normalizedType:
            normalizeType(
              normalizedRow.type
            ),

          quantity: Number(
            normalizedRow.quantity
          ),

          timestamp: new Date(
            normalizedRow.timestamp
          ),

          rawData: row,

          rowNumber,

          ingestionStatus:
            "VALID"
        });

      validTransactions.push(
        transaction
      );

      rowNumber++;
    }

    return validTransactions;
  };

export default ingestTransactions;