import { useState } from 'react';
import { toast } from "react-toastify";
import './logIn.css'

function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const [touched, setTouched] = useState({
        username: false,
        password: false,
    });

    function validateUsername(value) {
        const regex = /^[a-zA-Z0-9]{3,}$/;
        return regex.test(value);
    }

    function validatePassword(value) {
        const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
        return regex.test(value);
    }

    function login(e) {
    e.preventDefault();

      const users = JSON.parse(localStorage.getItem("users")) || [];
      if (
        users.find(
          (user) => user.username === username && user.password === password
        )
      ) {
          toast.success("Login successful");
        localStorage.setItem("loggedIn", true);
            window.location.href = "/projects/";
      } else {
        toast.error("Invalid username or password");
      }
    }

    return (
      <>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-6 col-lg-4">
              <div className="auth-container mt-5 p-4">
                <div>
                  <h2
                    className="text-center mb-2"
                    style={{ color: "var(--primary-color)" }}
                  >
                    Login
                  </h2>
                  <form onSubmit={login}>
                    <div className="mb-1">
                      <label htmlFor="loginUsername" className="form-label">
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
                        id="loginUsername"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        onBlur={() =>
                          setTouched({ ...touched, username: true })
                        }
                        required
                      ></input>
                      {touched.username && !validateUsername(username) && (
                        <span className="invalid-feedback d-block">
                          Username must be at least 3 characters and contain
                          only letters/numbers.
                        </span>
                      )}
                    </div>
                    <div className="mb-1 position-relative">
                      <label htmlFor="loginPassword" className="form-label">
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
                          id="loginPassword"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          onBlur={() =>
                            setTouched({ ...touched, password: true })
                          }
                          required
                        ></input>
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
                          Password must be at least 6 characters and contain at
                          least one uppercase letter, one lowercase letter, and
                          one number.
                        </span>
                      )}
                    </div>
                    <button className="racing-btn w-100 mt-3" type="submit">
                      Login
                    </button>
                  </form>
                  <div className="text-center mt-3">
                    <p>
                      Don’t have an account?{" "}
                      <a className="text-primary" href="/signup">
                        Sign Up
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
}
export default Login;