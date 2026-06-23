import {
  getTimeDifferenceSeconds
} from "../utils/dateHelper.js";

const calculateQuantityDifference =
  (
    userQty,
    exchangeQty
  ) => {
    const diff =
      Math.abs(
        userQty - exchangeQty
      );

    const percentage =
      (diff / exchangeQty) *
      100;

    return percentage;
  };

const findBestMatch = (
  userTransaction,
  exchangeTransactions,
  config
) => {
  const {
    timestampToleranceSeconds,
    quantityTolerancePct
  } = config;

  let bestCandidate = null;

  let smallestTimeDiff =
    Infinity;

  for (const exchangeTx of exchangeTransactions) {
    if (exchangeTx.isMatched)
      continue;

    const assetMatch =
      userTransaction.normalizedAsset ===
      exchangeTx.normalizedAsset;

    const typeMatch =
      userTransaction.normalizedType ===
      exchangeTx.normalizedType;

    if (
      !assetMatch ||
      !typeMatch
    ) {
      continue;
    }

    const timeDiff =
      getTimeDifferenceSeconds(
        userTransaction.timestamp,
        exchangeTx.timestamp
      );

    const quantityDiff =
      calculateQuantityDifference(
        userTransaction.quantity,
        exchangeTx.quantity
      );

    const withinTolerance =
      timeDiff <=
        timestampToleranceSeconds &&
      quantityDiff <=
        quantityTolerancePct;

    if (
      withinTolerance &&
      timeDiff <
        smallestTimeDiff
    ) {
      smallestTimeDiff =
        timeDiff;

      bestCandidate =
        exchangeTx;
    }
  }

  return bestCandidate;
};

export const matchTransactions =
  (
    userTransactions,
    exchangeTransactions,
    config
  ) => {
    const matched = [];

    const conflicting =
      [];

    const unmatchedUser =
      [];

    for (const userTx of userTransactions) {
      const match =
        findBestMatch(
          userTx,
          exchangeTransactions,
          config
        );

      if (match) {
        userTx.isMatched =
          true;

        match.isMatched =
          true;

        matched.push({
          userTransaction:
            userTx,

          exchangeTransaction:
            match,

          category:
            "MATCHED",

          reason:
            "Matched within tolerance"
        });

        continue;
      }

      // check conflict
      const proximityMatch =
        exchangeTransactions.find(
          (
            exchangeTx
          ) => {
            if (
              exchangeTx.isMatched
            )
              return false;

            const assetMatch =
              userTx.normalizedAsset ===
              exchangeTx.normalizedAsset;

            const typeMatch =
              userTx.normalizedType ===
              exchangeTx.normalizedType;

            return (
              assetMatch &&
              typeMatch
            );
          }
        );

      if (proximityMatch) {
        conflicting.push({
          userTransaction:
            userTx,

          exchangeTransaction:
            proximityMatch,

          category:
            "CONFLICTING",

          reason:
            "Transaction found but exceeded tolerance"
        });

        proximityMatch.isMatched =
          true;

        continue;
      }

      unmatchedUser.push({
        userTransaction:
          userTx,

        exchangeTransaction:
          null,

        category:
          "UNMATCHED_USER",

        reason:
          "No exchange transaction found"
      });
    }

    const unmatchedExchange =
      exchangeTransactions
        .filter(
          (tx) =>
            !tx.isMatched
        )
        .map((tx) => ({
          userTransaction:
            null,

          exchangeTransaction:
            tx,

          category:
            "UNMATCHED_EXCHANGE",

          reason:
            "No user transaction found"
        }));

    return {
      matched,
      conflicting,
      unmatchedUser,
      unmatchedExchange
    };
  };