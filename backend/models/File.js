import mongoose from "mongoose";
//defining schema for db...
const fileSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
//create a model with above schema
const File = mongoose.models.File || mongoose.model("File", fileSchema);

export default File;
