import multer from "multer";
import fs from "fs";
import path from "path";

const uploadDir = "src/uploads";

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, {
    recursive: true
  });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },

  filename: function (req, file, cb) {
    const uniqueName =
      Date.now() + "-" + file.originalname;

    cb(null, uniqueName);
  }
});

const fileFilter = (
  req,
  file,
  cb
) => {
  if (file.mimetype === "text/csv") {
    cb(null, true);
  } else {
    cb(
      new Error("Only CSV files allowed"),
      false
    );
  }
};

const upload = multer({
  storage,
  fileFilter
});

export default upload;