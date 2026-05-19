import TryCatch from "../middlewares/tryCatch.js";
import Courses from "../models/Courses.js"; 
import { Lecture } from "../models/Lecture.js";
import { rm } from 'fs';
import { promisify } from "util";
import fs from 'fs';
import { fileURLToPath } from "url";
import path from "path";
import { User } from "../models/User.js";


export const createCourse = async (req, res) => {
  try {
    const { title, description, category, duration, price } = req.body;
    const image = req.file;

    if (!image) return res.status(400).json({ message: "Image upload failed" });

    await Courses.create({
      title,
      description,
      category,
      createdBy: req.user._id,
      image: image.path,
      duration,
      price,
    });

    res.json({ message: "Course created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error Creating Course", error: err.message });
  }
};

export const addLectures=TryCatch(async(req,res)=>{
  const course=await Courses.findById(req.params.id)

  if(!course) return res.status(404).json({
    message:"No Course with this Id",
  });

  const{title,description}=req.body

  const file=req.file

    const lecture = await Lecture.create({
    title,
    description,
    video: file?.path,
    course: course._id,
  });

  res.status(201).json({
    message: "Lecture Added",
    lecture,
  });
});

export const deleteLecture = TryCatch(async (req, res) => {
  const lecture = await Lecture.findById(req.params.id);

  rm(lecture.video, () => {
    console.log("Video Deleted");
  });

  await lecture.deleteOne();

  res.json({ message: "Lecture Deleted" });
});

const unlinkAsync = promisify(fs.unlink);

export const deleteCourse = TryCatch(async (req, res) => {
  const course = await Courses.findById(req.params.id);
  if (!course) return res.status(404).json({ message: "Course not found" });

  const lectures = await Lecture.find({ course: course._id });

  await Promise.all(
    lectures.map(async (lecture) => {
      try {
        await unlinkAsync(lecture.video);
        console.log("Video Deleted");
      } catch (err) {
        console.error("Error deleting video:", err.message);
      }
    })
  );

  try {
    await unlinkAsync(course.image);
    console.log("Image Deleted");
  } catch (err) {
    console.error("Error deleting image:", err.message);
  }

  await Lecture.deleteMany({ course: req.params.id });
  await course.deleteOne();
  await User.updateMany({}, { $pull: { subscription: req.params.id } });

  return res.json({ message: "Course Deleted" });
});

export const getAllStats = TryCatch(async (req, res) => {
  const totalCoures = (await Courses.find()).length;
  const totalLectures = (await Lecture.find()).length;
  const totalUsers = (await User.find()).length;

  const stats = {
    totalCoures,
    totalLectures,
    totalUsers,
  };

  res.json({
    stats,
  });
});

export const getAllUser = TryCatch(async (req, res) => {
  const users = await User.find({ _id: { $ne: req.user._id } }).select(
    "-password"
  );

  res.json({ users });
});
