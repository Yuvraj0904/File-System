
import axios from "axios";
const FileList = ({ files, fetchFiles }) => {
 
  const handleDownload = (id) => {
    window.open(`http://localhost:3000/api/files/download/${id}`);
  };
const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/api/files/delete/${id}`);
    await fetchFiles();
  } catch (error) {
    console.log(error);
  }
};
  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-semibold mb-4 text-gray-800">
        Uploaded Files
      </h1>
      {files.map((file) => (
        <div
          key={file._id}
          className="bg-white shadow-md rounded-lg p-4 mb-3 flex justify-between items-center"
        >
          <p className="font-medium text-gray-700">{file.originalName}</p>
          <div>
            <button
              onClick={() => handleDownload(file._id)}
              className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
            >
              Download
            </button>
            <button
              onClick={() => handleDelete(file._id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FileList
