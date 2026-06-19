import { useState,useEffect } from 'react'
import FileUpload from "./components/FileUpload";
import FileList from './components/FileList';
import axios from "axios";
function App() {
  const [files, setFiles] = useState([]);

  const fetchFiles = async () => {
    const response = await axios.get("http://localhost:3000/api/files");

    setFiles(response.data.files);
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <>
      <FileUpload fetchFiles={fetchFiles} />
      <FileList files={files} fetchFiles={fetchFiles} />
    </>
  );
}
export default App
