import express from "express";
import multer from "multer";
import dotenv from "dotenv";
import ollama from "ollama";

import { generateTagsFromImage } from "./generateTagsFromImage.js";
dotenv.config();

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.post("/generate-tags", upload.single("image"), async (req, res) => {
    try {
        if (!req.file?.buffer) {
            return res.status(400).json({ error: "No image provided" });
        }
        const imageBuffer = req.file.buffer;
        const tags = await generateTagsFromImage(imageBuffer);
        res.json({ tags });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to generate tags" });
    }
});

app.listen(3000, () => console.log("🚀 Server running on port 3000"));
