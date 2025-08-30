import { useState } from "react";
import { toast } from "react-toastify";
import "./signUp.css";

function SignUp() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  // touched state
  const [touched, setTouched] = useState({
    username: false,
    email: false,
    password: false,
    repeatPassword: false,
  });

  // validation functions
  function validateUsername(value) {
    const regex = /^[a-zA-Z0-9]{3,}$/;
    return regex.test(value);
  }

  function validateEmail(value) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  }

  function validatePassword(value) {
    const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    return regex.test(value);
  }

  function signUp(e) {
    e.preventDefault();

    if (password !== repeatPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (
      !validateUsername(username) ||
      !validateEmail(email) ||
      !validatePassword(password)
    ) {
      toast.error("Please fix validation errors before submitting");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((user) => user.username === username)) {
      toast.error("Username already exists");
      return;
    }
    users.push({ username, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    setTimeout(() => {
      toast.success("Registration successful");
    }, 1000);
    window.location.href = "/login";
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="auth-container mt-4 p-4">
            <h2
              className="text-center mb-2"
              style={{ color: "var(--primary-color)" }}
            >
              Sign Up
            </h2>
            <form onSubmit={signUp}>
              {/* Username */}
              <div className="mb-1">
                <label htmlFor="signupUsername" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  className={`form-control ${
                    touched.username
                      ? validateUsername(username)
                        ? "is-valid"
                        : "is-invalid"
                      : ""
                  }`}
                  id="signupUsername"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onBlur={() => setTouched({ ...touched, username: true })}
                  required
                />
                {touched.username && !validateUsername(username) && (
                  <span className="invalid-feedback d-block">
                    Username must be at least 3 characters and contain only
                    letters/numbers.
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="mb-1">
                <label htmlFor="signupEmail" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  className={`form-control ${
                    touched.email
                      ? validateEmail(email)
                        ? "is-valid"
                        : "is-invalid"
                      : ""
                  }`}
                  id="signupEmail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setTouched({ ...touched, email: true })}
                  required
                />
                {touched.email && !validateEmail(email) && (
                  <span className="invalid-feedback d-block">
                    Please enter a valid email address.
                  </span>
                )}
              </div>

              {/* Password */}
              <div className="mb-1 position-relative">
                <label htmlFor="signupPassword" className="form-label">
                  Password
                </label>
                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className={`form-control ${
                      touched.password
                        ? validatePassword(password)
                          ? "is-valid"
                          : "is-invalid"
                        : ""
                    }`}
                    id="signupPassword"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onBlur={() => setTouched({ ...touched, password: true })}
                    required
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <i className="fa fa-eye-slash"></i>
                    ) : (
                      <i className="fa fa-eye"></i>
                    )}
                  </button>
                </div>
                {touched.password && !validatePassword(password) && (
                  <span className="invalid-feedback d-block">
                    Password must be at least 6 characters and contain at least
                    one uppercase letter, one lowercase letter, and one number.
                  </span>
                )}
              </div>

              {/* Repeat Password */}
              <div className="mb-1 position-relative">
                <label htmlFor="signupRepeatPassword" className="form-label">
                  Repeat Password
                </label>
                <div className="input-group">
                  <input
                    type={showRepeatPassword ? "text" : "password"}
                    className={`form-control ${
                      touched.repeatPassword
                        ? password === repeatPassword && repeatPassword !== ""
                          ? "is-valid"
                          : "is-invalid"
                        : ""
                    }`}
                    id="signupRepeatPassword"
                    value={repeatPassword}
                    onChange={(e) => setRepeatPassword(e.target.value)}
                    onBlur={() =>
                      setTouched({ ...touched, repeatPassword: true })
                    }
                    required
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setShowRepeatPassword(!showRepeatPassword)}
                  >
                    {showRepeatPassword ? (
                      <i className="fa fa-eye-slash"></i>
                    ) : (
                      <i className="fa fa-eye"></i>
                    )}
                  </button>
                </div>
                {touched.repeatPassword && password !== repeatPassword && (
                  <span className="invalid-feedback d-block">
                    Passwords do not match.
                  </span>
                )}
              </div>

              {/* Submit */}
              <button className="racing-btn w-100 mt-3" type="submit">
                Sign Up
              </button>
            </form>

            <div className="text-center mt-3">
              <p>
                Do you already have an account?{" "}
                <a className="text-primary" href="/login">
                  Log In
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
