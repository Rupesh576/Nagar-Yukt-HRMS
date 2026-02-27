import { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";

function AdminDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch("/api/admin/dashboard", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setJobs(Array.isArray(data) ? data : [])); // Added safety check
  }, []);

  return (
    <AdminLayout>
      <h2>Admin Dashboard</h2>

      <div className="job-list" style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', marginTop: '20px' }}>
        {jobs.map((job) => (
          <div key={job.id} className="job-card" style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h4 style={{ marginTop: '0', color: '#1d4ed8' }}>{job.title}</h4>
            <p><strong>Department:</strong> {job.department}</p>
            <p><strong>Status:</strong> {job.status}</p>
            <p><strong>Vacancies:</strong> {job.vacancies}</p>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}

export default AdminDashboard;