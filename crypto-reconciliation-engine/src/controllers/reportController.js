import ReconciliationRun from "../models/ReconciliationRun.js";

import ReconciliationReport from "../models/ReconciliationReport.js";

const getFullReport =
  async (
    req,
    res,
    next
  ) => {
    try {
      const { runId } =
        req.params;

      const report =
        await ReconciliationReport.find(
          {
            runId
          }
        );

      return res.json({
        success: true,
        count:
          report.length,
        data: report
      });
    } catch (error) {
      next(error);
    }
  };

const getSummary =
  async (
    req,
    res,
    next
  ) => {
    try {
      const { runId } =
        req.params;

      const run =
        await ReconciliationRun.findById(
          runId
        );

      if (!run) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Run not found"
          });
      }

      return res.json({
        success: true,

        runId,

        matched:
          run.matchedCount,

        conflicting:
          run.conflictingCount,

        unmatchedUser:
          run.unmatchedUserCount,

        unmatchedExchange:
          run.unmatchedExchangeCount
      });
    } catch (error) {
      next(error);
    }
  };

const getUnmatched =
  async (
    req,
    res,
    next
  ) => {
    try {
      const { runId } =
        req.params;

      const unmatched =
        await ReconciliationReport.find(
          {
            runId,

            category: {
              $in: [
                "UNMATCHED_USER",
                "UNMATCHED_EXCHANGE"
              ]
            }
          }
        );

      return res.json({
        success: true,
        count:
          unmatched.length,
        data: unmatched
      });
    } catch (error) {
      next(error);
    }
  };

export {
  getFullReport,
  getSummary,
  getUnmatched
};