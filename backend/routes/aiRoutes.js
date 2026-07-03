import express from "express";

import { generateAI } from "../controllers/aiController.js";

const router = express.Router();

router.post("/", generateAI);

export default router;