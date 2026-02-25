import { useState } from "react";

function TrackHours(){
  const [hours,setHours]=useState("");

  return(
    <div className="container mt-4">
      <h3>Track Work Hours</h3>
      <input type="number"
        className="form-control"
        placeholder="Enter Hours"
        onChange={(e)=>setHours(e.target.value)}
      />
      <button className="btn btn-success mt-2">
        Submit
      </button>
    </div>
  );
}
export default TrackHours;
