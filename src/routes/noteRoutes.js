import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    createNote,
    getNotes,
    getNote,
    updateNote,
    deleteNote
} from "../controllers/noteController.js";

const router = express.Router();

router.use(protect);

router.post("/", createNote);
router.get("/", getNotes);
router.get("/:id", getNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;