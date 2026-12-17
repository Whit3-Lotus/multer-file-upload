
const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;

// storage config.

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },

    filename: function (req, file, cb) {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1E9);

        cb(null, uniqueName + path.extname(file.originalname));
    }
});

// Multer config.

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024
    }
});

// Serve frontend files
app.use(express.static("public"));

// 1 file upload route

app.post("/upload-single", upload.single("singleFile"), (req, res) => {
    if (!req.file) {
        return res.status(400).send("Please select a file.");
    }

    res.send(`Single file uploaded successfully: ${req.file.originalname}`);
});

// Multiple file upload route

app.post("/upload-multiple", upload.array("multipleFiles", 10), (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(400).send("Please select at least one file.");
    }

    res.send(`${req.files.length} files uploaded successfully!`);
});

// Error handling

app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).send("Upload error: " + err.message);
    }

    console.error(err);
    res.status(500).send("Something went wrong!");
});

// server calling

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
