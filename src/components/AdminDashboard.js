import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <h2>👨‍💼 Admin Dashboard</h2>

      <div className="mt-4">
        <button
          className="btn btn-primary m-2"
          onClick={() => navigate("/post-job")}
        >
          Post Job
        </button>

        <button
          className="btn btn-success m-2"
          onClick={() => navigate("/view-jobs")}
        >
          View Jobs
        </button>

        <button
          className="btn btn-warning m-2"
          onClick={() => navigate("/track-hours")}
        >
          Track Work Hours
        </button>
      </div>
    </div>
  );
}

export default AdminDashboard;
