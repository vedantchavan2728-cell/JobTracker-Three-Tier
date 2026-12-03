import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = `${import.meta.env.VITE_API_URL}/api/applications`;

const initialForm = {
    company: "",
    job_role: "",
    location: "",
    status: "Applied",
    applied_date: ""
};

function App() {
    const [jobs, setJobs] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");

    const fetchJobs = async () => {
        try {
            const response = await axios.get(API);
            setJobs(response.data);
            setError("");
        } catch {
            setError("Unable to connect to backend");
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const addJob = async (e) => {
        e.preventDefault();

        try {
            await axios.post(API, form);
            setForm(initialForm);
            fetchJobs();
        } catch {
            setError("Unable to add application");
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(`${API}/${id}`, { status });
            fetchJobs();
        } catch {
            setError("Unable to update status");
        }
    };

    const deleteJob = async (id) => {
        if (!window.confirm("Delete this application?")) return;

        try {
            await axios.delete(`${API}/${id}`);
            fetchJobs();
        } catch {
            setError("Unable to delete application");
        }
    };

    return (
        <div className="container">

            <h1>JobTracker</h1>
            <p>Track your job applications</p>

            <div className="dashboard">
                {["Total", "Applied", "Interview", "Selected", "Rejected"]
                    .map(status => (
                        <div className="card" key={status}>
                            <h3>{status}</h3>
                            <h2>
                                {status === "Total"
                                    ? jobs.length
                                    : jobs.filter(job => job.status === status).length}
                            </h2>
                        </div>
                    ))}
            </div>

            {error && <p className="error">{error}</p>}

            <form onSubmit={addJob}>

                <input
                    name="company"
                    placeholder="Company Name"
                    value={form.company}
                    onChange={handleChange}
                    required
                />

                <input
                    name="job_role"
                    placeholder="Job Role"
                    value={form.job_role}
                    onChange={handleChange}
                    required
                />

                <input
                    name="location"
                    placeholder="Location"
                    value={form.location}
                    onChange={handleChange}
                    required
                />

                <input
                    type="date"
                    name="applied_date"
                    value={form.applied_date}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Add Application
                </button>

            </form>

            <h2>All Applications</h2>

            <table>
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Role</th>
                        <th>Location</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {jobs.map(job => (
                        <tr key={job.id}>
                            <td>{job.company}</td>
                            <td>{job.job_role}</td>
                            <td>{job.location}</td>
                            <td>{job.applied_date}</td>

                            <td>
                                <select
                                    value={job.status}
                                    onChange={e =>
                                        updateStatus(job.id, e.target.value)
                                    }
                                >
                                    <option>Applied</option>
                                    <option>Interview</option>
                                    <option>Selected</option>
                                    <option>Rejected</option>
                                </select>
                            </td>

                            <td>
                                <button
                                    className="delete"
                                    onClick={() => deleteJob(job.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default App;