import { useState } from "react";

import axios from "axios";
const FileUpload = ({ fetchFiles }) => {
  const handleUpload = async () => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await axios.post(
        "http://localhost:3000/api/files/upload",
        formData,
      );
      await fetchFiles();
    } catch (error) {
      console.log(error);
    }
  };
  const [file, setFile] = useState(null);
  return (
    <div className="max-w-3xl mx-auto p-8">
      <form className="bg-white shadow-md rounded-lg p-6 flex gap-4 items-center">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 rounded w-full"
        />
        <button
          type="button"
          onClick={handleUpload}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded"
        >
          Upload
        </button>
      </form>
    </div>
  );
};
export default FileUpload;
