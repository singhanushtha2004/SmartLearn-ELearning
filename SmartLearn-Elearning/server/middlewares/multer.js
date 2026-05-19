import multer from "multer";
import { v4 as uuid } from "uuid";
import fs from "fs";
import path from "path";

const uploadPath = path.resolve("uploads");
if (!fs.existsSync(uploadPath)) fs.mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, uploadPath);
  },
  filename(req, file, cb) {
    const id = uuid();
    const extName = path.extname(file.originalname);
    cb(null, `${id}${extName}`);
  },
});

export const uploadFiles = multer({ storage }).single("file");
