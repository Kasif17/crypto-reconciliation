const assetAliases = {
  BTC: "BITCOIN",
  BITCOIN: "BITCOIN",

  ETH: "ETHEREUM",
  ETHEREUM: "ETHEREUM",

  USDT: "TETHER",
  TETHER: "TETHER",

  SOL: "SOLANA",
  SOLANA: "SOLANA",

  XRP: "RIPPLE",
  RIPPLE: "RIPPLE",

  ADA: "CARDANO",
  CARDANO: "CARDANO"
};

export const normalizeAsset = (
  asset
) => {
  if (!asset) return null;

  const upperAsset =
    asset.toString().trim().toUpperCase();

  return (
    assetAliases[upperAsset] ||
    upperAsset
  );
};

export default assetAliases;