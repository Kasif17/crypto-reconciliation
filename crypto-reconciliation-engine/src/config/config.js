import dotenv from "dotenv";

dotenv.config();

const config = {
  port: process.env.PORT || 5000,

  mongoURI: process.env.MONGO_URI,

  timestampToleranceSeconds:
    Number(process.env.TIMESTAMP_TOLERANCE_SECONDS) || 300,

  quantityTolerancePct:
    Number(process.env.QUANTITY_TOLERANCE_PCT) || 0.01
};

export default config;