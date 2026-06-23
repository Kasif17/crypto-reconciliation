import ReconciliationReport from "../models/ReconciliationReport.js";

const saveReports =
  async (
    runId,
    reportRows
  ) => {
    const docs =
      reportRows.map(
        (item) => ({
          runId,

          category:
            item.category,

          reason:
            item.reason,

          userTransaction:
            item.userTransaction?._id ||
            null,

          exchangeTransaction:
            item
              .exchangeTransaction
              ?._id || null,

          userRow:
            item
              .userTransaction
              ?.rawData ||
            null,

          exchangeRow:
            item
              .exchangeTransaction
              ?.rawData ||
            null
        })
      );

    return await ReconciliationReport.insertMany(
      docs
    );
  };

export default saveReports;