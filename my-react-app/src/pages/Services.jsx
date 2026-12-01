import React, { useEffect, useState } from 'react';
import "../css/services.css";

const Services = () => {

    const [data, setData] = useState([]);

    useEffect(() => {

        const employeeData = [
            { id: 1, name: "Rahul", department: "IT", salary: 25000, performance: "Good", experience: "2 Years", active: true, skills: ["HTML", "CSS", "JavaScript"] },
            { id: 2, name: "Arun", department: "HR", salary: 30000, performance: "Excellent", experience: "3 Years", active: false, skills: ["Communication", "Excel"] },
            { id: 3, name: "Kumar", department: "Developer", salary: 35000, performance: "Good", experience: "1 Year", active: true, skills: ["React", "JavaScript"] },
            { id: 4, name: "Vijay", department: "Testing", salary: 28000, performance: "Average", experience: "2 Years", active: true, skills: ["Manual Testing", "SQL"] },
            { id: 5, name: "Ajith", department: "Frontend", salary: 40000, performance: "Excellent", experience: "4 Years", active: false, skills: ["HTML", "CSS", "React"] }
        ];

        setData(employeeData);

    }, []);

    return (
        <div className="employee-container">

            <h2 className="employee-title">
                Employee Details
            </h2>

            <div className="employee-table-box">

                <table className="employee-table">

                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Performance</th>
                            <th>Experience</th>
                            <th>Active</th>
                            <th>Skills</th>
                        </tr>
                    </thead>

                    <tbody>

                        {data.map((val) => (

                            <tr key={val.id}>
                                <td>{val.id}</td>
                                <td className="employee-name">{val.name}</td>
                                <td>{val.department}</td>
                                <td className="salary">
                                    ₹{val.salary.toLocaleString("en-IN")}
                                </td>
                                <td>{val.performance}</td>
                                <td>{val.experience}</td>

                                <td>
                                    <span className={`status-badge ${val.active ? "active-status" : "inactive-status"}`}>
                                        {val.active ? "Active" : "Inactive"}
                                    </span>
                                </td>

                                <td className="skill-text">
                                    {val.skills.join(" | ")}
                                </td>
                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default Services;