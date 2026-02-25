import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import PostJob from "./components/PostJob";
import JobList from "./components/JobList";
import ApplyJob from "./components/ApplyJob";
import TrackHours from "./components/TrackHours";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />

        <Route path="/post-job" element={<PostJob />} />
        <Route path="/view-jobs" element={<JobList />} />
        <Route path="/apply-job" element={<ApplyJob />} />
        <Route path="/track-hours" element={<TrackHours />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
