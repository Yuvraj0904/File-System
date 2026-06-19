import File from "../models/File.js";
import fs from "fs";
export const uploadFile = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.json({
        success: false,
        message: "No file uploaded",
      });
    }
    const fileData = new File({
      originalName: file.originalname,
      filePath: file.path,
      fileSize: file.size,
    });
    await fileData.save();
    return res.json({
      success: true,
      file: fileData,
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};

export const getFiles=async(req,res)=>{
  try {
    const files= await File.find();
     return res.json({
       success: true,
       files,
     });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
}
export const downloadFile=async(req,res)=>{
  const {id}= req.params;
  try {
    const file=await File.findById(id)
    if(!file){
      return res.json({
        success: false,
        message: "File not found",
      });
    }
    const filePath = file.filePath;
    res.download(filePath);
  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
}

export const deleteFile=async(req,res)=>{
  const {id}=req.params;
  try {
     const file = await File.findById(id);
     if (!file) {
       return res.json({
         success: false,
         message: "File not found",
       });
     }
     const filePath = file.filePath;
     fs.unlinkSync(file.filePath);
      await File.findByIdAndDelete(id);

      return res.json({
        success: true,
        message: "File deleted successfully",
      });
  } catch (error) {
     return res.json({
       success: false,
       message: error.message,
     });
  }
}