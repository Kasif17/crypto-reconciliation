import fs from "fs";
import csv from "csv-parser";

const parseCSV = async (
  filePath
) => {
  return new Promise(
    (resolve, reject) => {
      const rows = [];

      fs.createReadStream(filePath)
        .pipe(csv())
        .on("data", (data) => {
          rows.push(data);
        })
        .on("end", () => {
          resolve(rows);
        })
        .on("error", (error) => {
          reject(error);
        });
    }
  );
};

export default parseCSV;