import reconcileTransactions from "../services/reconciliationService.js";

const reconcileController =
  async (req, res, next) => {
    try {
      const userFile =
        req.files?.userFile?.[0];

      const exchangeFile =
        req.files?.exchangeFile?.[0];

      if (
        !userFile ||
        !exchangeFile
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Both userFile and exchangeFile are required"
          });
      }

      const overrideConfig =
        {
          timestampToleranceSeconds:
            req.body
              .timestampToleranceSeconds
              ? Number(
                  req.body
                    .timestampToleranceSeconds
                )
              : undefined,

          quantityTolerancePct:
            req.body
              .quantityTolerancePct
              ? Number(
                  req.body
                    .quantityTolerancePct
                )
              : undefined
        };

      const run =
        await reconcileTransactions(
          {
            userFilePath:
              userFile.path,

            exchangeFilePath:
              exchangeFile.path,

            overrideConfig
          }
        );

      return res
        .status(201)
        .json({
          success: true,

          message:
            "Reconciliation completed successfully",

          runId:
            run._id,

          summary: {
            matched:
              run.matchedCount,

            conflicting:
              run.conflictingCount,

            unmatchedUser:
              run.unmatchedUserCount,

            unmatchedExchange:
              run.unmatchedExchangeCount
          },

          reportPath:
            run.reportPath
        });
    } catch (error) {
      next(error);
    }
  };

export default reconcileController;