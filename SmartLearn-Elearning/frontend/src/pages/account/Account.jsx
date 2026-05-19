import React from "react";
import { useNavigate } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { IoMdLogOut } from "react-icons/io";
import { UserData } from "../../context/UserContext";
import toast from "react-hot-toast";

const Account = () => {
  const navigate = useNavigate();
  const { user, setIsAuth, setUser } = UserData();

  const logoutHandler = () => {
    localStorage.removeItem("token");
    setIsAuth(false);
    setUser({});
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  return (
    <div className="account-page">
      {user ? (
        <div className="profile">
          <h2>My Profile</h2>

          <div className="profile-info">
            <p>
              <strong>Name:</strong> {user.name}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <div className="profile-buttons">
              <button
                onClick={() => navigate(`/${user._id}/dashboard`)}
                className="common-btn"
              >
                <MdDashboard style={{ marginRight: "5px" }} />
                Dashboard
              </button>

              {user.role === "admin" && (
                <button
                  onClick={() => navigate(`/admin/dashboard`)}
                  className="common-btn"
                >
                  <MdDashboard style={{ marginRight: "5px" }} />
                  Admin Dashboard
                </button>
              )}

              <button
                onClick={logoutHandler}
                className="common-btn"
                style={{ background: "red" }}
              >
                <IoMdLogOut style={{ marginRight: "5px" }} />
                Logout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          Please log in to view your account.
        </p>
      )}
    </div>
  );
};

export default Account;

