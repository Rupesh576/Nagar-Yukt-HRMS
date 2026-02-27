import { useEffect, useState } from "react";
import CandidateLayout from "../../components/CandidateLayout"; // Assuming you use your new layout!

function CandidateJobs() {
  const [jobs, setJobs] = useState([]);
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");

  const fetchJobs = () => {
    const params = new URLSearchParams();
    if (department) params.append("department", department);
    if (location) params.append("location", location);

    fetch(`/api/candidate/jobs?${params.toString()}`, {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setJobs(data));
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // --- NEW: The function that talks to your backend to submit an application ---
  const handleApply = async (jobId) => {
    try {
      const response = await fetch("/api/candidate/apply", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ job_id: jobId }),
      });

      if (response.ok) {
        alert("Success! You applied for this job.");
      } else {
        const data = await response.json();
        alert(`Error: ${data.error || "Failed to apply"}`);
      }
    } catch (err) {
      alert("Server not reachable");
    }
  };

  return (
    <CandidateLayout>
      <h2>Available Jobs</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button onClick={fetchJobs}>Filter</button>
      </div>

      <div className="job-list">
        {jobs.map((job) => (
          <div key={job.id} className="job-card" style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px' }}>
            <h4>{job.title}</h4>
            <p>Department: {job.department}</p>
            <p>Location: {job.location}</p>
            <p>Vacancies: {job.vacancies}</p>
            
            {/* --- NEW: The Apply Button --- */}
            <button 
              onClick={() => handleApply(job.id)}
              style={{ backgroundColor: '#ea580c', color: 'white', padding: '8px 16px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </CandidateLayout>
  );
}

export default CandidateJobs;