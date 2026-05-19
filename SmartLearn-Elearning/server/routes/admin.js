import express from "express";
import { isAuth, isAdmin } from "../middlewares/isAuth.js";
import { addLectures, createCourse, deleteCourse, deleteLecture, getAllStats } from "../controllers/admin.js";
import { uploadFiles } from "../middlewares/multer.js";

const router = express.Router();

// Correct order: auth -> admin -> file upload -> controller
router.post("/course/new", isAuth, isAdmin, uploadFiles, createCourse);
router.post("/course/:id",isAuth,isAdmin,uploadFiles,addLectures);
router.delete("/course/:id",isAuth,isAdmin,deleteCourse);
router.delete("/lecture/:id",isAuth,isAdmin,deleteLecture);
router.get('/stats',isAuth,isAdmin,getAllStats);


export default router;
