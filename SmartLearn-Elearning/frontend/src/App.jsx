import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Courses from "./pages/courses/Courses";
import CourseDescription from "./pages/coursedescription/CourseDescription";
import CourseStudy from "./pages/coursestudy/CourseStudy";
import Lecture from "./pages/lecture/Lecture";
import Account from "./pages/account/Account";
import Dashbord from "./pages/dashbord/Dashbord";

import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Loading from "./components/loading/Loading";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Verify from "./pages/auth/Verify";

import AdminDashboard from "./admin/Dashboard/AdminDashboard";
import AdminCourses from "./admin/Courses/AdminCourses";
import AdminUsers from "./admin/Users/AdminUsers";

import { UserData } from "./context/UserContext";

const App = () => {
  const { isAuth, user, loading } = UserData();

  if (loading) return <Loading />;

  return (
    <BrowserRouter>
      <Header isAuth={isAuth} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />

        {/* Authentication Routes */}
        <Route path="/login" element={isAuth ? <Home /> : <Login />} />
        <Route path="/register" element={isAuth ? <Home /> : <Register />} />
        <Route path="/verify" element={isAuth ? <Home /> : <Verify />} />

        {/* Account */}
        <Route path="/account" element={isAuth ? <Account user={user} /> : <Login />} />

        {/* Courses */}
        <Route path="/course/:id" element={isAuth ? <CourseDescription user={user} /> : <Login />} />
        <Route path="/:id/dashboard" element={isAuth ? <Dashbord user={user} /> : <Login />} />
        <Route path="/course/study/:id" element={isAuth ? <CourseStudy user={user} /> : <Login />} />
        <Route path="/lectures/:id" element={isAuth ? <Lecture user={user} /> : <Login />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={isAuth ? <AdminDashboard user={user} /> : <Login />} />
        <Route path="/admin/course" element={isAuth ? <AdminCourses user={user} /> : <Login />} />
        <Route path="/admin/users" element={isAuth ? <AdminUsers user={user} /> : <Login />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;

