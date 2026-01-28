import express from "express";
import {
  createPoll,
  updatePoll,
  deletePoll,
  getAllPolls,
  getPollById
} from "./src/controllers/pollController.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.post("/create", authMiddleware, adminMiddleware, createPoll);
router.put("/update/:id", authMiddleware, adminMiddleware, updatePoll);
router.delete("/delete/:id", authMiddleware, adminMiddleware, deletePoll);

router.get("/all", getAllPolls);
router.get("/:id", getPollById);

export default router;
