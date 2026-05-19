import TryCatch from "../middlewares/TryCatch.js";
import { Courses } from "../models/Courses.js"; 
import { Lecture } from "../models/Lecture.js";
import { User } from "../models/User.js";


export const getAllCourses = TryCatch(async (req, res) => {
  const courses = await Courses.find();
  res.json({
    courses,
  });
});

export const getSingleCourse = TryCatch(async (req, res) => {
  const course = await Courses.findById(req.params.id);

  res.json({
    course,
  });
});

export const fetchLectures = TryCatch(async (req, res) => {
  const lectures = await Lecture.find({ course: req.params.id });

  const user = await User.findById(req.user._id);

  if (user.role === "admin") {
    return res.json({ lectures });
  }

  if (!user.subscription.includes(req.params.id) && !user.subscription.includes("all-access"))
    return res.status(400).json({ message: "You have not subscribed to this course" });

  res.json({ lectures });
});

export const fetchLecture = TryCatch(async (req, res) => {
  const lecture = await Lecture.findById(req.params.id);

  const user = await User.findById(req.user._id);

  if (!lecture) {
    return res.status(404).json({ message: "Lecture not found" });
  }


  if (user.role === "admin") {
    return res.json({ lecture });
  }

  if (!user.subscription.includes(lecture.course) && !user.subscription.includes("all-access"))
    return res.status(400).json({ message: "You have not subscribed to this course" });

  res.json({ lecture });
});

export const getMyCourses = TryCatch(async (req, res) => {
  const userSubs = (req.user.subscription || []).map((s) => String(s));

  let courses;
  if (userSubs.includes("all-access")) {
    // User has all-access, return all courses
    courses = await Courses.find();
  } else {
    // Return only the courses the user has subscribed to
    courses = await Courses.find({ _id: { $in: req.user.subscription || [] } });
  }

  res.json({ courses });
});

export const checkout = TryCatch(async (req, res) => {
  const user = await User.findById(req.user._id);
  const course = await Courses.findById(req.params.id);

  const userSubs = (user.subscription || []).map((s) => String(s));
  const hasCourse = userSubs.includes(String(course._id));
  const hasAllAccess = userSubs.includes("all-access");

  if (hasCourse || hasAllAccess) {
    return res.status(400).json({ message: "You already have this course" });
  }

  // Dummy: give all-access subscription
  if (!user.subscription) user.subscription = [];
  user.subscription.push("all-access");
  await user.save();

  res.status(200).json({
    message: "Dummy checkout completed, access granted",
    course,
  });
});
