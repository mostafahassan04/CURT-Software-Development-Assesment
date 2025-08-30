import './App.css';
// import { useEffect, useState } from 'react';
// import axios from 'axios';
import NavBar from './components/navBar/navBar';
import Footer from './components/footer/footer';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Projects from './pages/projects/projects';
import ProjectDetails from './pages/projectDetails/projectDetails';
import TaskDetails from './pages/taskDetails/taskDetails';
import PageNotFound from './pages/pageNotFound/pageNotFound';
import Login from './pages/logIn/logIn';
import SignUp from './pages/signUp/signUp';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from './components/protectedRoute';

function App() {

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <ToastContainer position="top-right" autoClose={3000} />
        <NavBar />
        <div className="flex-grow-1" style={{ marginTop: "80px" }}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route
              path="/projects/"
              element={
                <ProtectedRoute>
                  <Projects />
                </ProtectedRoute>
              }
            />
            <Route
              path="/projects/:projectId"
              element={
                <ProtectedRoute>
                  <ProjectDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tasks/:taskId"
              element={
                <ProtectedRoute>
                  <TaskDetails />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
