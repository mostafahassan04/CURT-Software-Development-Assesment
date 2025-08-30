import express from "express";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasksByProjectId,
  updateTask,
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", createTask);
router.get("/project/:projectId", getTasksByProjectId);
router.get("/:id", getTaskById);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
