import express from "express";
import protect from "../middleware/authMiddleware.js";
import allowRoles from "../middleware/roleMiddleware.js";
import { getUsers } from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", protect, allowRoles("admin"), getUsers);

export default router;