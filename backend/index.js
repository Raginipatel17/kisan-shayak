
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const documentRoutes = require("./routes/document.js");

app.use("/api/documents", documentRoutes);


const { spawn } = require("child_process");
const path = require("path");

app.post("/api/chat", (req, res) => {
    const question = req.body?.chat;

    if (!question) {
        return res.status(400).json({
            success: false,
            message: "Please enter a question."
        });
    }

    const pythonFile = path.join(__dirname, "chat.py");

    const python = spawn("py", [pythonFile, question]);

    let output = "";
    let errorOutput = "";

    python.stdout.on("data", (data) => {
        output += data.toString();
    });

    python.stderr.on("data", (data) => {
        errorOutput += data.toString();
    });

    python.on("close", (code) => {
        if (code !== 0) {
            console.error(errorOutput);

            return res.status(500).json({
                success: false,
                message: "Could not generate an answer."
            });
        }

        try {
            const result = JSON.parse(output);
            console.log("Question received:", question);
            console.log("Python response:", output);

            res.json({
                success: true,
                ...result
            });
        } catch (error) {
            console.error("Python output:", output);

            res.status(500).json({
                success: false,
                message: "Invalid response from Python."
            });
        }
    });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
