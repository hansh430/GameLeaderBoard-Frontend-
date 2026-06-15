import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🎮 Game Leaderboard
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">
                <i className="bi bi-house-door me-1"></i>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/leaderboard" className="nav-link">
                <i className="bi bi-trophy me-1"></i>
                Leaderboard
              </NavLink>
            </li>

            {!user && (
              <>
                <li className="nav-item">
                  <NavLink to="/login" className="nav-link">
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Login
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/register" className="nav-link">
                    <i className="bi bi-person-plus me-1"></i>
                    Register
                  </NavLink>
                </li>
              </>
            )}

            {user && (
              <>
                <li className="nav-item">
                  <NavLink to="/dashboard" className="nav-link">
                    <i className="bi bi-speedometer2 me-1"></i>
                    Dashboard
                  </NavLink>
                </li>

                <li className="nav-item dropdown ms-lg-3">
                  <button
                    className="btn btn-outline-light dropdown-toggle d-flex align-items-center"
                    data-bs-toggle="dropdown"
                  >
                    <span
                      className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center me-2"
                      style={{
                        width: "35px",
                        height: "35px",
                        fontWeight: "bold",
                      }}
                    >
                      {user.username.charAt(0).toUpperCase()}
                    </span>

                    {user.username}
                  </button>

                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <span className="dropdown-item-text">
                        <strong>{user.username}</strong>
                      </span>
                    </li>

                    <li>
                      <span className="dropdown-item-text">
                        Role :{" "}
                        <span className="badge bg-success">{user.role}</span>
                      </span>
                    </li>

                    <li>
                      <hr className="dropdown-divider" />
                    </li>

                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
