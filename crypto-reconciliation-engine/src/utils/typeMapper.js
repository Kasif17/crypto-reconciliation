const typeMappings = {
  BUY: "BUY",
  SELL: "SELL",

  DEPOSIT: "DEPOSIT",
  WITHDRAWAL: "WITHDRAWAL",

  TRANSFER_IN: "TRANSFER",
  TRANSFER_OUT: "TRANSFER",

  TRANSFER: "TRANSFER"
};

export const normalizeType = (
  type
) => {
  if (!type) return null;

  const upperType =
    type.toString().trim().toUpperCase();

  return (
    typeMappings[upperType] ||
    upperType
  );
};

export default typeMappings;