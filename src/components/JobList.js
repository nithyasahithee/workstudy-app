function JobList() {
  const jobs = ["Library Assistant", "Lab Helper"];

  return (
    <div className="container mt-4">
      <h3>Available Jobs</h3>
      <ul className="list-group">
        {jobs.map((job,index)=>(
          <li key={index} className="list-group-item">
            {job}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default JobList;
