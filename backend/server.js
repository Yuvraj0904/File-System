import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import fileRoute from "./routes/fileRoutes.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.use("/api/files", fileRoute);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});