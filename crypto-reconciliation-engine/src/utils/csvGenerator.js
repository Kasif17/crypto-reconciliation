import fs from "fs";
import path from "path";
import { Parser } from "json2csv";

const generateCSVReport =
  async (
    runId,
    reportData
  ) => {
    const rows = [];

    for (const row of reportData) {
      rows.push({
        category:
          row.category,

        reason:
          row.reason,

        userTransaction:
          JSON.stringify(
            row.userRow
          ),

        exchangeTransaction:
          JSON.stringify(
            row.exchangeRow
          )
      });
    }

    const parser =
      new Parser();

    const csv =
      parser.parse(rows);

    const reportDir =
      "src/reports";

    if (
      !fs.existsSync(
        reportDir
      )
    ) {
      fs.mkdirSync(
        reportDir,
        {
          recursive: true
        }
      );
    }

    const filePath =
      path.join(
        reportDir,
        `${runId}.csv`
      );

    fs.writeFileSync(
      filePath,
      csv
    );

    return filePath;
  };

export default generateCSVReport;