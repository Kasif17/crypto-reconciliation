import config from "../config/config.js";

import ReconciliationRun from "../models/ReconciliationRun.js";

import ingestTransactions from "./ingestionService.js";

import {
  matchTransactions
} from "./matchingService.js";

import saveReports from "./reportService.js";

import generateCSVReport from "../utils/csvGenerator.js";

const reconcileTransactions =
  async ({
    userFilePath,
    exchangeFilePath,
    overrideConfig = {}
  }) => {
    const finalConfig = {
      timestampToleranceSeconds:
        overrideConfig.timestampToleranceSeconds ??
        config.timestampToleranceSeconds,

      quantityTolerancePct:
        overrideConfig.quantityTolerancePct ??
        config.quantityTolerancePct
    };

    const run =
      await ReconciliationRun.create(
        {
          status:
            "PROCESSING",

          timestampToleranceSeconds:
            finalConfig.timestampToleranceSeconds,

          quantityTolerancePct:
            finalConfig.quantityTolerancePct
        }
      );

    try {
      const userTransactions =
        await ingestTransactions(
          {
            filePath:
              userFilePath,

            source:
              "USER",

            runId:
              run._id
          }
        );

      const exchangeTransactions =
        await ingestTransactions(
          {
            filePath:
              exchangeFilePath,

            source:
              "EXCHANGE",

            runId:
              run._id
          }
        );

      const result =
        matchTransactions(
          userTransactions,
          exchangeTransactions,
          finalConfig
        );

      const combinedReports =
        [
          ...result.matched,
          ...result.conflicting,
          ...result.unmatchedUser,
          ...result.unmatchedExchange
        ];

      const savedReports =
        await saveReports(
          run._id,
          combinedReports
        );

      const reportPath =
        await generateCSVReport(
          run._id,
          savedReports
        );

      run.status =
        "COMPLETED";

      run.totalUserTransactions =
        userTransactions.length;

      run.totalExchangeTransactions =
        exchangeTransactions.length;

      run.matchedCount =
        result.matched.length;

      run.conflictingCount =
        result.conflicting.length;

      run.unmatchedUserCount =
        result.unmatchedUser.length;

      run.unmatchedExchangeCount =
        result.unmatchedExchange.length;

      run.reportPath =
        reportPath;

      run.completedAt =
        new Date();

      await run.save();

      return run;
    } catch (error) {
      run.status =
        "FAILED";

      await run.save();

      throw error;
    }
  };

export default reconcileTransactions;