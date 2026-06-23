export const validateTransactionRow = (
  row
) => {
  const errors = [];

  if (
    !row.asset ||
    row.asset.toString().trim() === ""
  ) {
    errors.push("Missing asset");
  }

  if (
    !row.type ||
    row.type.toString().trim() === ""
  ) {
    errors.push("Missing type");
  }

  if (
    row.quantity === undefined ||
    row.quantity === null ||
    row.quantity === ""
  ) {
    errors.push("Missing quantity");
  }

  if (
    isNaN(Number(row.quantity))
  ) {
    errors.push("Invalid quantity");
  }

  if (
    !row.timestamp ||
    isNaN(
      new Date(row.timestamp).getTime()
    )
  ) {
    errors.push("Invalid timestamp");
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};