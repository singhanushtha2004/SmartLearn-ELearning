import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CourseData } from "../../context/CourseContext";
import { UserData } from "../../context/UserContext";
import Loading from "../../components/loading/Loading";
import { server } from "../../main";
import "./coursedescription.css";

const CourseDescription = ({ user }) => {
  const params = useParams();
  const { fetchCourse, course, fetchCourses, fetchMyCourse } = CourseData();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCourse(params.id);
  }, []);

  // Dummy subscription checker
  const userHasSubscription = (id) => {
    if (!user || !user.subscription) return false;
    if (user.subscription.includes("all-access")) return true;
    try {
      return user.subscription.map((s) => String(s)).includes(String(id));
    } catch (e) {
      return false;
    }
  };

  const handleGetAccess = () => {
    alert("Dummy subscription activated! You now have access.");
  };

  if (!course) return <Loading />;

  return (
    <div className="course-description">
      <div className="course-header">
        <img src={`${server}/${course.image}`} alt="" className="course-image" />
        <div className="course-info">
          <h2>{course.title}</h2>
          <p>Instructor: {course.createdBy}</p>
          <p>Duration: {course.duration} weeks</p>
        </div>
      </div>

      <p>{course.description}</p>
      <p>Get started with this course at ₹{course.price}</p>

      {userHasSubscription(course._id) ? (
        <button className="common-btn">Watch now</button>
      ) : (
        <button className="common-btn" onClick={handleGetAccess}>
          Get Access
        </button>
      )}
    </div>
  );
};

export default CourseDescription;

