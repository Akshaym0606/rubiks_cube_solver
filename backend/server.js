// backend/server.js
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { exec } from "child_process";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/solve", (req, res) => {
  const { cubeState } = req.body;
  exec(`python3 solver.py "${cubeState}"`, (error, stdout, stderr) => {
    if (error) {
      console.error(stderr);
      return res.status(500).json({ error: "Solver error" });
    }
    res.json({ solution: stdout.trim() });
  });
});

app.listen(5000, () => console.log("✅ Backend running on port 5000"));
