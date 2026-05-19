import express from "express";
import { getExternalCourses } from "../controllers/external.js";

const router = express.Router();

router.get("/external/courses", getExternalCourses);

export default router;


