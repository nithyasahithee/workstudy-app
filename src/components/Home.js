import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container mt-5 text-center">

      <h1 className="mb-3">🎓 Student Work-Study Management System</h1>
      <p className="lead">
        A web platform to manage campus jobs, track work hours,
        and improve student productivity.
      </p>

      <div className="mt-4">
        <Link to="/login" className="btn btn-primary btn-lg m-2">
          Login
        </Link>
        <Link to="/register" className="btn btn-success btn-lg m-2">
          Register
        </Link>
      </div>

      <hr className="my-5" />

      <div className="row">
        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>👩‍💼 Admin Features</h4>
            <ul className="list-unstyled mt-3">
              <li>✔ Post Jobs</li>
              <li>✔ View Applications</li>
              <li>✔ Track Work Hours</li>
              <li>✔ Give Feedback</li>
            </ul>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>👩‍🎓 Student Features</h4>
            <ul className="list-unstyled mt-3">
              <li>✔ View Available Jobs</li>
              <li>✔ Apply for Jobs</li>
              <li>✔ Submit Work Hours</li>
              <li>✔ View Feedback</li>
            </ul>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow">
            <h4>💡 Benefits</h4>
            <ul className="list-unstyled mt-3">
              <li>✔ Easy Job Management</li>
              <li>✔ Transparent Tracking</li>
              <li>✔ Role-Based Access</li>
              <li>✔ User Friendly UI</li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;
