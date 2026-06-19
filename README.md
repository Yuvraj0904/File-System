File Upload System

A full-stack MERN application that allows users to upload, download, view, and delete files.

Features
Upload files using Multer
Store file metadata in MongoDB
View all uploaded files
Download files
Delete files from server and database
React frontend with Tailwind CSS
RESTful API architecture
Tech Stack
Frontend
React
Axios
Tailwind CSS
Backend
Node.js
Express.js
Multer
MongoDB
Mongoose
API Endpoints
Upload File

POST /api/files/upload

Get All Files

GET /api/files

Download File

GET /api/files/download/:id

Delete File

DELETE /api/files/delete/:id

Installation
Backend
npm install
npm run dev
Frontend
npm install
npm run dev