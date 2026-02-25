import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h2>👩‍🎓 Student Dashboard</h2>

      <div className="mt-4">
        <button
          className="btn btn-primary m-2"
          onClick={() => navigate("/view-jobs")}
        >
          View Jobs
        </button>

        <button
          className="btn btn-success m-2"
          onClick={() => navigate("/apply-job")}
        >
          Apply for Job
        </button>

        <button
          className="btn btn-warning m-2"
          onClick={() => navigate("/track-hours")}
        >
          Track Hours
        </button>
      </div>
    </div>
  );
}

export default StudentDashboard;

