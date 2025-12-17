import express from "express";
import { getAllSubjects, getSubjectBySlug } from "../controllers/subjectController.js";

const router = express.Router();

router.get("/", getAllSubjects);
router.get("/:slug", getSubjectBySlug);

export default router;
