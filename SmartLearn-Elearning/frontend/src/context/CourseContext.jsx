import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { server } from "../main";

const CourseContext = createContext();

export const CourseContextProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [course, setCourse] = useState([]);
  const [myCourses, setMyCourses] = useState([]);
  const [externalCourses, setExternalCourses] = useState([]);
  const [externalNextPageToken, setExternalNextPageToken] = useState("");

  async function fetchCourses() {
    try {
      const { data } = await axios.get(`${server}/api/course/all`);
      setCourses(data.courses);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchCourse(id) {
    try {
      const { data } = await axios.get(`${server}/api/course/${id}`);
      setCourse(data.course);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchMyCourses() {
    try {
      const { data } = await axios.get(`${server}/api/mycourse`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setMyCourses(data.courses);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchExternalCourses(query = "", pageToken = "") {
    try {
      const { data } = await axios.get(`${server}/api/external/courses`, {
        params: { q: query, pageToken },
      });
      setExternalCourses(pageToken ? [...externalCourses, ...data.items] : data.items);
      setExternalNextPageToken(data.nextPageToken || "");
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchCourses();
    fetchMyCourses();
  }, []);

  return (
    <CourseContext.Provider
      value={{
        courses,
        fetchCourses,
        course,
        fetchCourse,
        myCourses,
        fetchMyCourses,
        externalCourses,
        externalNextPageToken,
        fetchExternalCourses,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const CourseData = () => useContext(CourseContext);

