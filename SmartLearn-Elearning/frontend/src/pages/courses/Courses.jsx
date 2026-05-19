import React, { useEffect, useState } from "react";
import "./courses.css";
import { CourseData } from "../../context/CourseContext";
import CourseCard from "../../components/coursecard/CourseCard";

const Courses = () => {
  const {
    courses,
    externalCourses,
    externalNextPageToken,
    fetchExternalCourses,
  } = CourseData();

  const [tab, setTab] = useState("local");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (tab === "external") {
      fetchExternalCourses(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  return (
    <div className="courses">
      <h2>Available Courses</h2>

      <div style={{ marginBottom: 12 }}>
        <button className="common-btn" onClick={() => setTab("local")}>
          Local
        </button>
        <button className="common-btn" onClick={() => setTab("external")} style={{ marginLeft: 8 }}>
          External
        </button>
      </div>

      {tab === "external" && (
        <div style={{ marginBottom: 12 }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search external catalog (e.g., React, Python)"
            style={{ padding: 8, width: "60%" }}
          />
          <button
            className="common-btn"
            style={{ marginLeft: 8 }}
            onClick={() => fetchExternalCourses(query)}
          >
            Search
          </button>
        </div>
      )}

      <div className="course-container">
        {tab === "local" ? (
          courses && courses.length > 0 ? (
            courses.map((course) => <CourseCard key={course._id} course={course} />)
          ) : (
            <p>No Courses Yet!</p>
          )
        ) : externalCourses && externalCourses.length > 0 ? (
          externalCourses.map((e) => (
            <div key={`${e.provider}-${e.id}`} className="course-card">
              {e.image && <img src={e.image} alt={e.title} className="course-image" />}
              <h3>{e.title}</h3>
              <p>{e.provider}</p>
              <button className="common-btn" onClick={() => window.open(e.url, "_blank")}>Visit</button>
            </div>
          ))
        ) : (
          <p>No external results</p>
        )}
      </div>

      {tab === "external" && externalNextPageToken && (
        <div style={{ marginTop: 16 }}>
          <button
            className="common-btn"
            onClick={() => fetchExternalCourses(query, externalNextPageToken)}
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
};

export default Courses;

