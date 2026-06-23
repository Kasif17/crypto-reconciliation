# Crypto Transaction Reconciliation Engine

Production-grade crypto transaction reconciliation engine built using Node.js, Express.js, MongoDB, and Mongoose.

---

# Features

- CSV ingestion
- MongoDB persistence
- Data quality logging
- Transaction reconciliation engine
- Configurable tolerances
- Asset alias normalization
- Transaction type mapping
- Reconciliation reporting
- CSV report generation
- REST APIs

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- CSV Parser
- json2csv

---

# Folder Structure

```txt
src/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── reports/
├── routes/
├── services/
├── uploads/
├── utils/
├── app.js
└── server.js
```

# Setup

Clone repository

```bash
git clone <repo-url>
```

Install dependencies

```bash
npm install
```

Create .env

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/reconciliation_engine
TIMESTAMP_TOLERANCE_SECONDS=300
QUANTITY_TOLERANCE_PCT=0.01
```

Run server

```bash
npm run dev
```

---

# API Endpoints

## Reconcile

POST `/api/reconcile`

Form-data:

| Key | Type |
|------|------|
| userFile | File |
| exchangeFile | File |
| timestampToleranceSeconds | Text |
| quantityTolerancePct | Text |

---

## Get Full Report

GET `/api/report/:runId`

---

## Get Summary

GET `/api/report/:runId/summary`

---

## Get Unmatched

GET `/api/report/:runId/unmatched`

---

# Matching Logic

Transactions are matched using:

- Timestamp tolerance
- Quantity tolerance
- Asset matching
- Transaction type matching
- Alias normalization

Example:

BTC = Bitcoin

TRANSFER_IN = TRANSFER_OUT

---

# Data Quality Handling

Invalid rows are never silently dropped.

Logged issues include:

- Missing timestamp
- Missing asset
- Invalid quantity
- Missing type

Stored in:

`DataQualityIssue` collection

---

# Assumptions

Because the assignment requirements were intentionally ambiguous, the following assumptions were made:

1. Asset aliases are normalized.
2. Timestamp comparison uses configurable tolerance.
3. Quantity difference is percentage-based.
4. Transfer directions are normalized to a common type.
5. CSV formats may differ and are dynamically mapped.

---

# Report Categories

- MATCHED
- CONFLICTING
- UNMATCHED_USER
- UNMATCHED_EXCHANGE

---

# Future Improvements

- Queue-based reconciliation
- Retry mechanism
- Redis caching
- Batch processing
- Swagger documentation
- Authentication
- Docker deployment