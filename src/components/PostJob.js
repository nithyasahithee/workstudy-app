import { useState } from "react";

function PostJob() {
  const [title, setTitle] = useState("");

  const submitJob = () => {
    alert("Job Posted: " + title);
  };

  return (
    <div className="container mt-4">
      <h3>Post Job</h3>
      <input 
        type="text" 
        className="form-control"
        placeholder="Job Title"
        onChange={(e)=>setTitle(e.target.value)}
      />
      <button className="btn btn-primary mt-2" onClick={submitJob}>
        Post
      </button>
    </div>
  );
}

export default PostJob;
