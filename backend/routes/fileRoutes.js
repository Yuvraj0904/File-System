import express from "express";
import upload from "../config/multer.js";
import {
  uploadFile,
  getFiles,
  downloadFile,
  deleteFile,
} from "../controllers/fileController.js";
const fileRoute = express.Router();

fileRoute.post("/upload", upload.single("file"), uploadFile);

fileRoute.get("/", getFiles);

fileRoute.get("/download/:id", downloadFile);

fileRoute.delete("/delete/:id",deleteFile)
export default fileRoute;
