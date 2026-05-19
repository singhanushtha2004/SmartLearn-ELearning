import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { server } from "../main";
import toast, { Toaster } from "react-hot-toast";

const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState({});
  const [isAuth, setIsAuth] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  //  Login User
  async function loginUser(email, password, navigate, fetchMyCourses) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/user/login`, {
        email,
        password,
      });

      toast.success(data.message || "Login successful!");
      localStorage.setItem("token", data.token);

      setUser(data.user);
      setIsAuth(true);
      navigate("/");

      if (fetchMyCourses) fetchMyCourses();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed!");
      setIsAuth(false);
    } finally {
      setBtnLoading(false);
    }
  }

  //  Register User
  async function registerUser(name, email, password, navigate) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/user/register`, {
        name,
        email,
        password,
      });

      toast.success(data.message || "Registered successfully!");
      localStorage.setItem("activationToken", data.activationToken);
      navigate("/verify");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Registration failed!");
    } finally {
      setBtnLoading(false);
    }
  }

  //  Verify OTP
  async function verifyOtp(otp, navigate) {
    setBtnLoading(true);
    const activationToken = localStorage.getItem("activationToken");
    try {
      const { data } = await axios.post(`${server}/api/user/verify`, {
        otp,
        activationToken,
      });

      toast.success(data.message || "Account verified!");
      localStorage.removeItem("activationToken");
      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Verification failed!");
    } finally {
      setBtnLoading(false);
    }
  }

  //  Fetch User
  async function fetchUser() {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }

      const { data } = await axios.get(`${server}/api/user/me`, {
        headers: { token },
      });

      setIsAuth(true);
      setUser(data.user);
    } catch (error) {
      console.log("Fetch user failed:", error?.response?.data?.message);
      setIsAuth(false);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        isAuth,
        setIsAuth,
        btnLoading,
        loading,
        loginUser,
        registerUser,
        verifyOtp,
        fetchUser,
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);

