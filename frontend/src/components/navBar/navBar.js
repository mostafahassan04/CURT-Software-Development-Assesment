import "./navBar.css";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import { useEffect, useState } from "react";

function NavBar() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true"
  );
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (window.scrollY > 100) {
        nav.classList.replace("p-3", "p-1");
      } else {
        nav.classList.replace("p-1", "p-3");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.setItem("loggedIn", "false");
    setIsLoggedIn(false); 
    navigate("/login");
  };

  return (
    <nav className="navbar bg-body-tertiary p-3 fixed-top">
      <div className="container-fluid d-flex align-items-center">
        <Link className="nav-logo" to="/">
          <img
            src={logo}
            alt="App Logo"
            width="80"
            className="logo d-inline-block align-top"
          />
        </Link>

        {isLoggedIn && (
          <ul className="navbar-nav d-flex flex-row gap-4">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link p-2 active" : "nav-link p-2"
                }
                style={{ color: "var(--primary-color)" }}
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  isActive ? "nav-link p-2 active" : "nav-link p-2"
                }
                style={{ color: "var(--primary-color)" }}
                to="/projects/"
              >
                Projects
              </NavLink>
            </li>
          </ul>
        )}

        <div className="d-flex align-items-center">
          {isLoggedIn ? (
            <button
              className="racing-btn me-2 login-btn"
              style={{
                backgroundColor: "var(--primary-color)",
                color: "white",
              }}
              onClick={handleLogout}
            >
              <i className="fa-solid fa-right-from-bracket"></i> Logout
            </button>
          ) : (
            <>
              <NavLink className="racing-btn me-2" to="/login">
                <i className="fa-solid fa-right-to-bracket"></i> Login
              </NavLink>
              <NavLink className="racing-btn" to="/signup">
                <i className="fa-solid fa-user-plus"></i> Sign Up
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
